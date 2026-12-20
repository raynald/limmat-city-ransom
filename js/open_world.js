// Seamless 2D Open-World Walkable Real-Geography Switzerland Map & Multi-Modal Live Traffic Engine
// One continuous 19x12 geographically accurate Switzerland map (24,320 x 12,480 world units) with ALL 91 outdoor Swiss cities,
// stations, universities (ETH, UZH Irchel), all 26 canton capitals, all 3 Swiss airports (ZRH, BSL, GVA), forests, lakes & Alps!
// Dedicated Multi-Lane Swiss Boulevards & Intercity Corridors:
//   - Terracotta-Red E-Bike / Veloweg Lanes (PubliBike & Swiss E-Scooter)
//   - Golden-Yellow Swiss BUS Lanes (PostAuto, VBZ, BVB, VBL, ZVB, VBSG, TPL)
//   - Embedded Twin-Steel TRAM Trackbeds (ONLY in real Swiss tram cities: ZH, BS, BE, GE)
//   - Segregated Off-Street SBB Heavy-Rail Corridor (Double-Decker SBB IC / IR Trains)
//   - Dual CAR / MOBILITY Lanes (Crimson Swiss Mobility Cars & Swiss Taxis)
(function () {
  "use strict";

  const TILE_W = 1280;
  const TILE_H = 1040;
  const VIADUCT_DECK_H = 44;     // True 3D Elevated High Bridge (高架桥) deck height above ground & railway tracks!
  const SH_METRO_VIADUCT_H = 56; // Authentic Shanghai Elevated Rail / Maglev Concrete Viaduct (轨交高架桥 / 磁浮高架梁) deck height!
  const VIADUCT_RAMP_LEN = 220;  // Smooth 3D concrete on/off ramp length transitioning between ground (0) & viaduct deck (44)!
  const SWISS_GRID_COLS = 19;
  const SWISS_GRID_ROWS = 12;
  const SWISS_WORLD_W = TILE_W * SWISS_GRID_COLS; // 24,320 continuous world X units (West CERN/Geneva -> East Engadin/St. Moritz)
  const SWISS_WORLD_H = TILE_H * SWISS_GRID_ROWS; // 12,480 continuous world Z units (North Basel/Schaffhausen -> South Lugano/Zermatt)

  const BAY_GRID_COLS = 9;
  const BAY_GRID_ROWS = 8;
  const BAY_WORLD_W = TILE_W * BAY_GRID_COLS;     // 11,520 continuous world X units (Pacific Ocean -> SF Peninsula / Bay -> East Bay)
  const BAY_WORLD_H = TILE_H * BAY_GRID_ROWS;     // 8,320 continuous world Z units (Golden Gate / Marin -> SFO -> Silicon Valley -> San Jose)

  // Active Open-World Region Dimensions (atomically switched by setOpenWorldRegion("switzerland" | "bay_area")!)
  let ACTIVE_REGION_ID = "switzerland";
  let GRID_COLS = SWISS_GRID_COLS;
  let GRID_ROWS = SWISS_GRID_ROWS;
  let WORLD_W = SWISS_WORLD_W;
  let WORLD_H = SWISS_WORLD_H;

  // Multi-Lane Boulevard + Segregated SBB Heavy-Rail Corridor Inside Every 1280 x 1040 District Tile:
  // Segregated Fenced SBB Heavy-Rail Corridor (OUTSIDE the street, behind the city blocks!):
  //   [6..62]    E-W SBB Heavy-Rail Corridor (centerZ = 34, crushed ballast + twin heavy rails)
  //   [6..62]    N-S SBB Heavy-Rail Corridor (centerX = 34, crushed ballast + twin heavy rails)
  //
  // East-West City Boulevard (Bottom-Left -> Top-Right, building facades at localZ = 270 and 736):
  //   [270..304] North Sidewalk (Shop doorway at x=245, z=270; SBB/Tram Station entrance at x=976, z=270)
  //   [304..352] North E-Bike / Veloweg Lane (centerZ = 328)
  //   [352..418] Yellow Swiss BUS Lane       (centerZ = 385)
  //   [418..518] Embedded Street TRAM Track  (centerZ = 468, twin steel rails at 454 & 482)
  //   [518..654] Dual CAR / MOBILITY Lanes   (westZ = 552, centerZ = 586, eastZ = 620)
  //   [654..702] South E-Bike / Veloweg Lane (centerZ = 678)
  //   [702..736] South Sidewalk (or Lake Zürich Promenade on lakefront districts!)
  //
  // North-South Cross-Street (Top-Left -> Bottom-Right, building facades at localX = 424 and 856):
  //   [424..456] West Sidewalk
  //   [456..502] West E-Bike / Veloweg Lane  (centerX = 479)
  //   [502..566] Yellow Swiss BUS Lane       (centerX = 534)
  //   [566..654] Embedded Street TRAM Track  (centerX = 610, twin steel rails at 596 & 624)
  //   [654..778] Dual CAR / MOBILITY Lanes   (centerX = 716)
  //   [778..824] East E-Bike / Veloweg Lane  (centerX = 801)
  //   [824..856] East Sidewalk
  const LANE_EW = {
    trainW: 19,    // Westbound SBB Heavy-Rail Track (dir < 0, Parallel Doppelspur!)
    train: 34,     // Segregated SBB Heavy-Rail Corridor Centerline
    trainE: 49,    // Eastbound SBB Heavy-Rail Track (dir > 0, Parallel Doppelspur!)
    ebikeN: 328,
    busW: 372,     // Westbound Swiss BUS Sub-Lane (dir < 0)
    bus: 385,
    busE: 398,     // Eastbound Swiss BUS Sub-Lane (dir > 0)
    tramW: 442,    // Westbound Street TRAM Track (dir < 0, Parallel Doppelgleis!)
    tram: 468,
    tramE: 494,    // Eastbound Street TRAM Track (dir > 0, Parallel Doppelgleis!)
    carW: 552,
    car: 586,
    carE: 620,
    ebikeS: 678
  };
  const LANE_NS = {
    trainN: 19,    // Northbound SBB Heavy-Rail Track (dir < 0, Parallel Doppelspur!)
    train: 34,     // Segregated N-S SBB Heavy-Rail Corridor Centerline
    trainS: 49,    // Southbound SBB Heavy-Rail Track (dir > 0, Parallel Doppelspur!)
    ebikeW: 479,
    busN: 521,     // Northbound Swiss BUS Sub-Lane (dir < 0)
    bus: 534,
    busS: 547,     // Southbound Swiss BUS Sub-Lane (dir > 0)
    tramN: 588,    // Northbound Street TRAM Track (dir < 0, Parallel Doppelgleis!)
    tram: 610,
    tramS: 632,    // Southbound Street TRAM Track (dir > 0, Parallel Doppelgleis!)
    carS: 684,     // Southbound Swiss Right-Hand Car Lane (dir > 0, West side = RIGHT!)
    car: 716,
    carN: 746,     // Northbound Swiss Right-Hand Car Lane (dir < 0, East side = RIGHT!)
    ebikeE: 801
  };

  // Exact Shop Doorway, Station Shelter & Self-Rental Dock/Bay Offsets inside every district tile:
  const SHOP_DOOR_OX = 245;
  const SHOP_DOOR_OZ = 270;
  const BUS_STATION_OX = 108;
  const BUS_STATION_OZ = 292;
  const STATION_DOOR_OX = 976;
  const STATION_DOOR_OZ = 270;
  const METRO_TRANSFER_OX = 1188;
  const METRO_TRANSFER_OZ = 270;
  const PUBLIBIKE_DOCK_OX = 372;
  const PUBLIBIKE_DOCK_OZ = 290;
  const MOBILITY_BAY_OX = 1142;
  const MOBILITY_BAY_OZ = 294;

  // Authentic Regional Road Width Profiles:
  //   - narrow_eu   (Europe & Switzerland): Narrower intimate carriageways (308px E-W, 280px N-S), wide European sidewalks (74-80px), raised Radweg/Fietspad cycle paths & compact 4-lane Autobahns!
  //   - medium_intl (Japan, Korea, HK, Singapore, Canada, AU, NZ): Balanced 4-lane metro streets (380px E-W, 352px N-S)!
  //   - wide_us_cn  (USA, China, UAE/Dubai): Massive 6-to-8-lane boulevards & 8-lane elevated freeways/ring viaducts (436px E-W, 388px N-S, +42% wider than EU)!
  const ROAD_WIDTH_TIERS = {
    narrow_eu: {
      tier: "narrow_eu",
      label: "Narrow European Road",
      ewZ0: 348, ewZ1: 656, ewWidth: 308,
      nsX0: 498, nsX1: 778, nsWidth: 280,
      gndEwZ0: 348, gndEwZ1: 658,
      gndNsX0: 498, gndNsX1: 778,
      viaEwZ0: 334, viaEwZ1: 672, viaEwWidth: 338,
      viaNsX0: 484, viaNsX1: 792, viaNsWidth: 308,
      gantryHalfEW: 158, gantryHalfNS: 144,
      bikeOutsideRoad: true,
      extraCarLanes: false,
      narrowCenterDivider: true
    },
    medium_intl: {
      tier: "medium_intl",
      label: "Medium Metro Avenue",
      ewZ0: 312, ewZ1: 692, ewWidth: 380,
      nsX0: 464, nsX1: 816, nsWidth: 352,
      gndEwZ0: 312, gndEwZ1: 692,
      gndNsX0: 464, gndNsX1: 816,
      viaEwZ0: 312, viaEwZ1: 692, viaEwWidth: 380,
      viaNsX0: 464, viaNsX1: 816, viaNsWidth: 352,
      gantryHalfEW: 176, gantryHalfNS: 158,
      bikeOutsideRoad: false,
      extraCarLanes: false,
      narrowCenterDivider: false
    },
    wide_us_cn: {
      tier: "wide_us_cn",
      label: "Wide US / Chinese Boulevard",
      ewZ0: 282, ewZ1: 718, ewWidth: 436,
      nsX0: 436, nsX1: 824, nsWidth: 388,
      gndEwZ0: 282, gndEwZ1: 718,
      gndNsX0: 436, gndNsX1: 824,
      viaEwZ0: 282, viaEwZ1: 718, viaEwWidth: 436,
      viaNsX0: 436, viaNsX1: 824, viaNsWidth: 388,
      gantryHalfEW: 204, gantryHalfNS: 184,
      bikeOutsideRoad: false,
      extraCarLanes: true,
      narrowCenterDivider: false
    }
  };

  function getLocalRoadWidthSpec(regionId = ACTIVE_REGION_ID, zone = null) {
    if (zone) {
      const ctry = String(zone.country || "CH").toUpperCase();
      if (ctry === "US" || ctry === "CN" || ctry === "AE" || BAY_AREA_ZONE_IDS.has(zone.id)) {
        return ROAD_WIDTH_TIERS.wide_us_cn;
      }
      if (["JP", "KR", "HK", "SG", "CA", "AU", "NZ"].includes(ctry)) {
        return ROAD_WIDTH_TIERS.medium_intl;
      }
      return ROAD_WIDTH_TIERS.narrow_eu;
    }
    const rid = regionId || ACTIVE_REGION_ID;
    if (rid === "bay_area") return ROAD_WIDTH_TIERS.wide_us_cn;
    if (rid === "switzerland") return ROAD_WIDTH_TIERS.narrow_eu;
    if (typeof rid === "string" && rid.startsWith("city_")) {
      const zid = parseInt(rid.slice(5), 10);
      const wc = WORLD_CITY_CONFIGS[zid];
      if (wc) {
        const th = wc.regionTheme;
        if (th === "us" || th === "cn" || th === "ae") return ROAD_WIDTH_TIERS.wide_us_cn;
        if (["jp", "kr", "hk", "sg", "ca", "au", "nz"].includes(th)) return ROAD_WIDTH_TIERS.medium_intl;
        return ROAD_WIDTH_TIERS.narrow_eu;
      }
    }
    return ROAD_WIDTH_TIERS.narrow_eu;
  }

  function getLaneOffsetForKind(vehicleKind, axis, dir = 1) {
    if (axis === "z") {
      if (vehicleKind === "train") return dir < 0 ? LANE_NS.trainN : LANE_NS.trainS;
      if (vehicleKind === "ebike" || vehicleKind === "escooter") return dir < 0 ? LANE_NS.ebikeW : LANE_NS.ebikeE;
      if (vehicleKind === "bus") return dir < 0 ? LANE_NS.busN : LANE_NS.busS;
      if (vehicleKind === "car" || vehicleKind === "mobility" || vehicleKind === "taxi") return dir < 0 ? LANE_NS.carN : LANE_NS.carS;
      return dir < 0 ? LANE_NS.tramN : LANE_NS.tramS;
    }
    if (vehicleKind === "train") return dir < 0 ? LANE_EW.trainW : LANE_EW.trainE;
    if (vehicleKind === "ebike" || vehicleKind === "escooter") return dir < 0 ? LANE_EW.ebikeN : LANE_EW.ebikeS;
    if (vehicleKind === "bus") return dir < 0 ? LANE_EW.busW : LANE_EW.busE;
    if (vehicleKind === "car" || vehicleKind === "mobility" || vehicleKind === "taxi") return dir < 0 ? LANE_EW.carW : LANE_EW.carE;
    return dir < 0 ? LANE_EW.tramW : LANE_EW.tramE;
  }

  // ALL 91 Outdoor Swiss Stations, Universities (ETH, UZH Irchel), Landmarks, Forests, All 26 Canton Capitals & All 3 Swiss Airports (ZRH, BSL, GVA)
  // Placed at their TRUE REAL-WORLD SWISS GEOGRAPHIC COORDINATES (Longitude 5.95°E..10.45°E -> col 0..18, Latitude 47.8°N..45.8°N -> row 0..11)!
  // Every Zone ID verified against data.js — ZERO outdoor Swiss stations exiled to separate corridor maps!
  const OPEN_WORLD_GRID = [
    // Row 0: Far North Rhine Bend & Bodensee (Basel Metro NW -> Schaffhausen -> Stein am Rhein -> Bodensee)
    { col: 5,  row: 0,  zoneId: 12,  code: "BSL",  isAirport: true }, // EuroAirport Basel (BSL)
    { col: 6,  row: 0,  zoneId: 98,  code: "BS-M" },                  // Basel Münster (BS)
    { col: 7,  row: 0,  zoneId: 10,  code: "BS",   major: true },     // Basel SBB (BS)
    { col: 8,  row: 0,  zoneId: 11,  code: "ROCH" },                  // Roche Basel (BS)
    { col: 11, row: 0,  zoneId: 59,  code: "SH",   major: true },     // Schaffhausen (SH)
    { col: 13, row: 0,  zoneId: 103, code: "BOD" },                   // Bodensee Port / Kreuzlingen (TG)
    { col: 14, row: 0,  zoneId: 100, code: "STR" },                   // Stein am Rhein (SH — beside Lake Constance!)

    // Row 1: Northern Jura, Baselbiet, Rheinfall, GIANT 4-Tile Open-Air Flughafen Zürich (ZRH), Thurgau & Rorschach
    { col: 4,  row: 1,  zoneId: 108, code: "STU" },                   // St-Ursanne (JU)
    { col: 5,  row: 1,  zoneId: 50,  code: "JU" },                    // Delémont (JU)
    { col: 7,  row: 1,  zoneId: 49,  code: "BL" },                    // Liestal (BL)
    { col: 8,  row: 1,  zoneId: 99,  code: "AUG" },                   // Augusta Raurica / Augst (BL)
    { col: 10, row: 1,  zoneId: 82,  code: "RHF" },                   // Rheinfall Falls (SH)
    { col: 12, row: 1,  zoneId: 4,   code: "ZRH",  isAirport: true, major: true }, // Flughafen Zürich (ZRH) — 4-Tile Open-Air Mega-Airport (11,1 + 12,1 + 13,1 + 12,0)!
    { col: 14, row: 1,  zoneId: 60,  code: "TG" },                    // Frauenfeld (TG — directly north of St. Gallen!)
    { col: 15, row: 1,  zoneId: 88,  code: "ROR" },                   // Rorschach Bodensee (SG)

    // Row 2: Jura Forest, Olten/Aarau/Baden, North Zürich (ETH Hönggerberg & Oerlikon) & St. Gallen
    { col: 4,  row: 2,  zoneId: 67,  code: "JFOR" },                  // Jura Mist Forest (JU)
    { col: 7,  row: 2,  zoneId: 97,  code: "OL" },                    // Olten SBB Rail Crossroad (SO)
    { col: 8,  row: 2,  zoneId: 46,  code: "AG" },                    // Aarau SBB (AG)
    { col: 10, row: 2,  zoneId: 104, code: "BAD" },                   // Baden Thermen (AG)
    { col: 11, row: 2,  zoneId: 43,  code: "HÖNG" },                  // ETH Hönggerberg (ZH) — Zürich NW!
    { col: 12, row: 2,  zoneId: 31,  code: "OER" },                   // Bhf. Oerlikon (ZH) — Between ZRH & Irchel!
    { col: 14, row: 2,  zoneId: 61,  code: "SG",   major: true },     // St. Gallen HB (SG)
    { col: 15, row: 2,  zoneId: 87,  code: "SGA" },                   // St. Gallen Abbey / Stiftsbezirk (SG)

    // Row 3: La Chaux-de-Fonds, Solothurn, Zürich Upper Belt (Altstetten / Google / UZH Irchel / ETH / Zoo) & Appenzell
    { col: 3,  row: 3,  zoneId: 90,  code: "CDF" },                   // La Chaux-de-Fonds (NE)
    { col: 6,  row: 3,  zoneId: 47,  code: "SO" },                    // Solothurn HB (SO)
    { col: 10, row: 3,  zoneId: 32,  code: "ALT" },                   // Bhf. Altstetten (ZH) — Zürich West S-Bahn Hub!
    { col: 11, row: 3,  zoneId: 2,   code: "GOOG" },                  // Google Zürich (ZH)
    { col: 12, row: 3,  zoneId: 44,  code: "IRCH" },                  // USZ / UZH Irchel (ZH) — Directly between Zürich HB & Bhf. Oerlikon on VBZ Tram 10!
    { col: 13, row: 3,  zoneId: 5,   code: "ETH" },                   // ETH Polyterrasse (ZH)
    { col: 14, row: 3,  zoneId: 29,  code: "ZOO" },                   // Zoo Zürich (ZH)
    { col: 15, row: 3,  zoneId: 62,  code: "AR" },                    // Herisau (AR)
    { col: 16, row: 3,  zoneId: 63,  code: "AI" },                    // Appenzell (AI)

    // Row 4: Swiss A1/IC1 Mittelland Spine (Neuchâtel -> Murten -> Bern -> Prime/Hardbrücke -> Landesmuseum -> Zürich HB -> Grossmünster -> Stadelhofen -> Säntis)
    { col: 3,  row: 4,  zoneId: 51,  code: "NE",   major: true },     // Neuchâtel CFF (NE)
    { col: 4,  row: 4,  zoneId: 89,  code: "P-NE" },                  // Port Neuchâtel (NE)
    { col: 5,  row: 4,  zoneId: 96,  code: "MUR" },                   // Murten / Morat (FR)
    { col: 6,  row: 4,  zoneId: 45,  code: "BE",   major: true },     // Bern HB (BE)
    { col: 7,  row: 4,  zoneId: 76,  code: "BÄR" },                   // Bern Bärenpark (BE)
    { col: 10, row: 4,  zoneId: 18,  code: "ZH-W" },                  // Prime Tower / Bhf. Hardbrücke (ZH)
    { col: 11, row: 4,  zoneId: 42,  code: "LMUS" },                  // Landesmuseum / Bahnhofquai (ZH)
    { col: 12, row: 4,  zoneId: 0,   code: "ZH",   major: true },     // Zürich HB (ZH) — Heart of the Swiss SBB & ZVV Network!
    { col: 13, row: 4,  zoneId: 40,  code: "LIM" },                   // Grossmünster / Limmatquai (ZH)
    { col: 14, row: 4,  zoneId: 28,  code: "STH" },                   // Bhf. Stadelhofen (ZH)
    { col: 15, row: 4,  zoneId: 101, code: "SÄN" },                   // Säntis / Schwägalp (AR)
    { col: 16, row: 4,  zoneId: 102, code: "EBN" },                   // Ebenalp / Aescher (AI)

    // Row 5: Fribourg, Thun, South Zürich Lakefront (Uetliberg / Bahnhofstrasse / Bürkliplatz / Opernhaus / Rapperswil)
    { col: 5,  row: 5,  zoneId: 48,  code: "FR" },                    // Fribourg CFF (FR)
    { col: 6,  row: 5,  zoneId: 77,  code: "TH" },                    // Thun / Schloss Thun (BE)
    { col: 10, row: 5,  zoneId: 30,  code: "UET" },                   // Uetliberg 871m (ZH)
    { col: 12, row: 5,  zoneId: 1,   code: "BHF" },                   // Bahnhofstrasse (ZH) — CAR-FREE Pedestrian + VBZ Tram 6/11 directly South of HB!
    { col: 13, row: 5,  zoneId: 3,   code: "SEE" },                   // Bürkliplatz / Lake Zürich (ZH)
    { col: 14, row: 5,  zoneId: 41,  code: "OPER" },                  // Zürich Opernhaus (ZH) — South of Stadelhofen on Lake Zürich!
    { col: 15, row: 5,  zoneId: 83,  code: "RAP" },                   // Rapperswil Castle / Zürichsee (SG)

    // Row 6: Gruyères, Central Swiss Lakes (Luzern / Verkehrshaus / Zug / Sihlwald / Baar / Einsiedeln / Glarus / Heididorf)
    { col: 5,  row: 6,  zoneId: 84,  code: "GRU" },                   // Gruyères Castle (FR)
    { col: 8,  row: 6,  zoneId: 6,   code: "LU",   major: true },     // Luzern HB — Calatrava Station & Vierwaldstättersee (LU)
    { col: 9,  row: 6,  zoneId: 91,  code: "VHS" },                   // Luzern Verkehrshaus (LU)
    { col: 10, row: 6,  zoneId: 54,  code: "ZG",   major: true },     // Zug Bahnhof — Light-Art Station & Zugersee (ZG)
    { col: 11, row: 6,  zoneId: 66,  code: "SIHL" },                  // Sihlwald Forest (ZH)
    { col: 12, row: 6,  zoneId: 86,  code: "BAAR" },                  // Zugersee / Baar (ZG)
    { col: 14, row: 6,  zoneId: 74,  code: "EIN" },                   // Einsiedeln Abbey (SZ)
    { col: 15, row: 6,  zoneId: 64,  code: "GL" },                    // Glarus SBB (GL)
    { col: 16, row: 6,  zoneId: 70,  code: "HEI" },                   // Heididorf / Maienfeld (GR)

    // Row 7: Lausanne, Interlaken, Pilatus/Kriens, Ur-Schweiz (Sarnen / Stans / Beckenried / Arth-Goldau / Schwyz), Klöntal, Chur & Davos
    { col: 3,  row: 7,  zoneId: 52,  code: "VD",   major: true },     // Lausanne CFF (VD)
    { col: 7,  row: 7,  zoneId: 34,  code: "INT" },                   // Interlaken Ost (BE)
    { col: 8,  row: 7,  zoneId: 7,   code: "KRI" },                   // Kriens Base / Pilatus (LU)
    { col: 9,  row: 7,  zoneId: 58,  code: "OW" },                    // Sarnen (OW)
    { col: 10, row: 7,  zoneId: 57,  code: "NW" },                    // Stans (NW)
    { col: 11, row: 7,  zoneId: 94,  code: "BEC" },                   // Beckenried Ferry (NW)
    { col: 12, row: 7,  zoneId: 73,  code: "ARTH" },                  // Arth-Goldau SBB / Gotthard Junction (SZ)
    { col: 13, row: 7,  zoneId: 55,  code: "SZ" },                    // Schwyz SBB (SZ)
    { col: 15, row: 7,  zoneId: 95,  code: "KLÖ" },                   // Klöntal / Braunwald (GL)
    { col: 16, row: 7,  zoneId: 65,  code: "GR",   major: true },     // Chur HB (GR)
    { col: 17, row: 7,  zoneId: 109, code: "DAV" },                   // Davos Alpine Viaduct (GR)

    // Row 8: Lac Léman Riviera (Ouchy / Montreux), Engelberg, Brunnen/Stoos, Flüelen & Engadin (St. Moritz)
    { col: 3,  row: 8,  zoneId: 106, code: "OUC" },                   // Ouchy Olympique (VD)
    { col: 4,  row: 8,  zoneId: 79,  code: "MTX" },                   // Montreux / Chillon (VD)
    { col: 9,  row: 8,  zoneId: 93,  code: "ENG" },                   // Engelberg Abbey / Titlis (OW)
    { col: 12, row: 8,  zoneId: 75,  code: "BRU" },                   // Brunnen / Stoos (SZ)
    { col: 13, row: 8,  zoneId: 92,  code: "FLÜ" },                   // Flüelen Pier / Urnersee (UR)
    { col: 18, row: 8,  zoneId: 80,  code: "STM" },                   // St. Moritz Engadin (GR)

    // Row 9: Genève SW Horn (CERN / GVA / Cornavin / Jet d'Eau), Valais Rhône Valley (Sion / Pfynwald / Brig) & Gotthard (Andermatt / Altdorf)
    { col: 0,  row: 9,  zoneId: 14,  code: "CERN" },                  // CERN Meyrin (GE)
    { col: 1,  row: 9,  zoneId: 15,  code: "GVA",  isAirport: true }, // Aéroport Genève (GVA)
    { col: 2,  row: 9,  zoneId: 13,  code: "GE",   major: true },     // Genève Cornavin (GE)
    { col: 3,  row: 9,  zoneId: 107, code: "JET" },                   // Genève Jet d'Eau (GE)
    { col: 6,  row: 9,  zoneId: 53,  code: "VS",   major: true },     // Sion / Valais (VS)
    { col: 7,  row: 9,  zoneId: 68,  code: "PFY" },                   // Pfynwald Forest (VS)
    { col: 8,  row: 9,  zoneId: 110, code: "BRI" },                   // Brig Schloss / Simplon (VS)
    { col: 12, row: 9,  zoneId: 85,  code: "AND" },                   // Andermatt Gotthard Pass (UR)
    { col: 13, row: 9,  zoneId: 56,  code: "UR" },                    // Altdorf / Uri (UR)

    // Row 10: Northern Ticino (Locarno & Bellinzona)
    { col: 12, row: 10, zoneId: 105, code: "LOC" },                   // Locarno / Lago Maggiore (TI)
    { col: 13, row: 10, zoneId: 81,  code: "BEL" },                   // Bellinzona Castles (TI)

    // Row 11: Southern High Alps (Zermatt Matterhorn) & Southern Ticino (Lugano & Lago di Lugano)
    { col: 8,  row: 11, zoneId: 78,  code: "ZMT" },                   // Zermatt Matterhorn (VS)
    { col: 13, row: 11, zoneId: 16,  code: "TI",   major: true },     // Lugano Stazione (TI)
    { col: 14, row: 11, zoneId: 17,  code: "LUG" }                    // Lago di Lugano (TI)
  ];

  // Real Geographic Swiss Intercity Highway, SBB Rail & ZVV Zürich Corridors (100% Connected Across ALL 91 Swiss Hubs!)
  const SWISS_CORRIDOR_LINKS = [
    // Zürich SBB Airport / S-Bahn North-South Axis (Schaffhausen <-> Rheinfall <-> ZRH <-> Oerlikon <-> Irchel <-> Zürich HB <-> Bahnhofstrasse <-> Baar <-> Arth-Goldau)
    [59, 82], [59, 100], [100, 103], [82, 4], [4, 31], [31, 44], [44, 0], [0, 1], [1, 3], [3, 41], [41, 28],
    [1, 86], [86, 54], [86, 73], [0, 54],
    // Real Zürich ZVV Tram, S-Bahn Tunnel & Bus Web (Altstetten, Prime/Hardbrücke, Landesmuseum, HB, Grossmünster, Stadelhofen, Google, Hönggerberg, Irchel, ETH, Zoo, Uetliberg, Sihlwald!)
    [0, 31], [0, 18], [0, 28], [0, 30], [0, 66], [6, 54], [12, 10], [13, 52], [45, 51], [55, 92],
    [104, 32], [32, 18], [32, 2], [43, 31], [43, 2], [2, 42], [18, 42], [42, 0], [0, 40], [40, 28],
    [44, 5], [5, 29], [5, 40], [29, 28], [40, 3], [18, 30], [30, 66], [66, 54], [66, 86],
    [28, 83], [41, 83], [4, 60], [60, 103], [103, 88], [88, 61], [60, 61], [61, 87],
    // NW Basel, Jura & Aargau Spine (BSL <-> Basel Münster <-> Basel SBB <-> Roche <-> Augusta Raurica <-> Liestal <-> Olten <-> Aarau <-> Baden)
    [12, 98], [98, 10], [10, 11], [11, 99], [10, 49], [49, 99], [49, 50], [50, 108], [50, 67], [67, 90],
    [49, 97], [97, 46], [46, 104], [104, 4], [50, 47], [47, 97],
    // Romandie Lakes & A1/IC1 Backbone (CERN <-> GVA <-> Genève <-> Jet d'Eau <-> Lausanne <-> Ouchy <-> Montreux & Neuchâtel <-> Murten <-> Bern <-> Solothurn)
    [14, 15], [15, 13], [13, 107], [107, 52], [52, 106], [106, 79], [52, 79],
    [90, 51], [51, 89], [89, 96], [96, 45], [45, 76], [45, 47], [45, 48], [96, 48], [51, 52], [48, 84], [84, 79],
    // Bernese Oberland & Valais Rhône Valley (Bern <-> Thun <-> Interlaken <-> Sion <-> Pfynwald <-> Brig <-> Zermatt <-> Andermatt)
    [45, 77], [77, 34], [34, 7], [34, 58], [79, 53], [34, 53], [53, 68], [68, 110], [110, 78], [110, 85], [78, 85],
    // Central Swiss Lakes & A2 Gotthard Backbone (Olten/Aarau <-> Luzern <-> Kriens / Verkehrshaus <-> Zug <-> Sarnen / Stans / Beckenried / Engelberg <-> Arth-Goldau <-> Schwyz <-> Brunnen <-> Flüelen <-> Altdorf <-> Bellinzona <-> Locarno / Lugano!)
    [97, 6], [46, 6], [6, 7], [6, 91], [91, 54], [6, 58], [58, 57], [58, 93], [57, 93], [57, 94], [94, 75],
    [54, 73], [73, 55], [73, 75], [55, 75], [75, 92], [92, 56], [85, 56], [56, 81], [81, 105], [81, 16], [16, 17],
    // Eastern Switzerland, Einsiedeln, Appenzell, Glarus & Graubünden (St. Gallen <-> Herisau <-> Appenzell <-> Säntis / Ebenalp <-> Rapperswil <-> Einsiedeln <-> Glarus <-> Klöntal <-> Heididorf <-> Chur <-> Davos <-> St. Moritz)
    [61, 62], [87, 62], [62, 63], [62, 101], [63, 102], [101, 102], [83, 74], [74, 55], [83, 64], [64, 95],
    [64, 70], [102, 70], [70, 65], [65, 109], [109, 80], [65, 80], [65, 85], [65, 81]
  ];

  // Authentic Street Tram / Light Rail Districts:
  // - Switzerland: Zürich Tram Stops (NOT Google/Hönggerberg/Uetliberg/Sihlwald), Basel, Bern City, Genève
  // - SF Bay Area: SF Cable Car / Muni Metro (132, 133, 134) & Silicon Valley VTA Light Rail (137, 138, 139) — NOT SFO, Sand Hill Rd, Palo Alto, or Cupertino!
  const BAY_TRAM_ZONES = new Set([132, 133, 134, 137, 138, 139]);
  const BAY_AREA_ZONE_IDS = new Set([22, 23, 132, 133, 134, 135, 136, 137, 138, 139]);

  // =========================================================================
  // REAL METROPOLITAN CONFIGURATIONS FOR ALL 31 GLOBAL WORLD CITIES!
  // Each city gets a real 3x3 Open-World Map (3,840 x 3,120) with its iconic 3D landmark,
  // local architecture, local multi-lane road markings, elevated city high bridges (高架桥),
  // river/harbor waterfront, live local transit fleet, local plates/vans & City Minimap!
  // =========================================================================
  const WORLD_CITY_CONFIGS = {
    24: {
      zoneId: 24, code: "SHA", flag: "🇨🇳", cityName: "SHANGHAI", mapSub: "THE BUND • PUDONG", regionTheme: "cn", roadStyle: "cn",
      hasTram: false, speedLimit: 60, isImperial: false, landTint: "#4a7846",
      streets: { ew: "南京东路 Nanjing E. Rd", ns: "中山东一路 The Bund", stop: "陆家嘴 • 外滩站" },
      stationLabel: "SHANGHAI • PVG / MAGLEV",
      water: { name: "HUANGPU RIVER 黄浦江", color: "#0369a1", bridgeName: "🌉 NANPU BRIDGE 南浦大桥" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "延安高架", shortCode: "延安", shieldType: "cn", usStyle: false, name: "YAN'AN ELEVATED EXPY 延安高架", destEW: "虹桥 ◄ 延安高架 ► 浦东陆家嘴", destNS: "南北高架 • 内环", speedKmh: 80 },
      transit: { agency: "SH-METRO", network: "SH", trainName: "SHANGHAI MAGLEV 磁浮", trainCol: "#f8fafc", trainDark: "#0369a1", trainUpper: "#38bdf8", busName: "SHANGHAI BUS 71路", busCol: "#0284c7", busDark: "#0c4a6e", busUpper: "#f8fafc", busStripe: "#dc2626", taxiName: "SHANGHAI TAXI 大众", taxiCol: "#06b6d4", taxiDark: "#0e7490" },
      plate: "沪A", plateBg: "#1d4ed8", plateFg: "#ffffff", evPlate: "沪AD", vans: ["van_sf", "van_jd"],
      bikeShare: { brand: "HELLOBIKE 哈啰", kioskCol: "#0284c7", topCol: "#38bdf8", bikeCols: ["#0ea5e9", "#facc15", "#0ea5e9"] },
      carShare: { brand: "BYD / NIO EV", topCol: "#e2e8f0", wallCol: "#0284c7", darkCol: "#0c4a6e" }
    },
    124: {
      zoneId: 124, code: "BJS", flag: "🇨🇳", cityName: "BEIJING", mapSub: "CHANG'AN • CBD", regionTheme: "cn", roadStyle: "cn",
      hasTram: false, speedLimit: 60, isImperial: false, landTint: "#5a7a48",
      streets: { ew: "长安街 Chang'an Ave", ns: "王府井 Wangfujing", stop: "天安门东 • 地铁1号线" },
      stationLabel: "BEIJING • PEK / HSR",
      water: null, waterCells: [],
      highway: { code: "二环高架", shortCode: "二环", shieldType: "cn", usStyle: false, name: "BEIJING 2ND RING EXPY 二环", destEW: "西直门 ◄ 二环高架 ► 国贸 CBD", destNS: "长安街 • 首都机场高速", speedKmh: 80 },
      transit: { agency: "BJ-METRO", network: "BJ", trainName: "CRH FUXING 复兴号", trainCol: "#dc2626", trainDark: "#7f1d1d", trainUpper: "#f8fafc", busName: "BEIJING BUS 1路", busCol: "#b91c1c", busDark: "#7f1d1d", busUpper: "#f8fafc", busStripe: "#facc15", taxiName: "BEIJING TAXI", taxiCol: "#eab308", taxiDark: "#15803d" },
      plate: "京A", plateBg: "#1d4ed8", plateFg: "#ffffff", evPlate: "京AD", vans: ["van_jd", "van_sf"],
      bikeShare: { brand: "MEITUAN BIKE 美团", kioskCol: "#ca8a04", topCol: "#facc15", bikeCols: ["#facc15", "#0ea5e9", "#facc15"] },
      carShare: { brand: "XIAOMI SU7 EV", topCol: "#38bdf8", wallCol: "#0284c7", darkCol: "#0f172a" }
    },
    125: {
      zoneId: 125, code: "HKG", flag: "🇭🇰", cityName: "HONG KONG", mapSub: "VICTORIA HARBOUR", regionTheme: "hk", roadStyle: "uk",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#35663e",
      streets: { ew: "Des Voeux Rd 德辅道", ns: "Queen's Rd 皇后大道", stop: "Central 中环站" },
      stationLabel: "HONG KONG • MTR / HKG",
      water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 CROSS-HARBOUR BRIDGE" },
      waterCells: ["2_1", "2_2"],
      mountain: { style: "bay_hills", label: "⛰️ VICTORIA PEAK 太平山", h: 245 },
      highway: { code: "RT 4", shortCode: "4", shieldType: "cn", usStyle: false, name: "CONNAUGHT RD FLYOVER 干诺道高架", destEW: "SHEUNG WAN ◄ RT 4 ► CAUSEWAY BAY", destNS: "CENTRAL ◄ RT 4 ► KOWLOON", speedKmh: 70 },
      transit: { agency: "MTR", network: "HK", trainName: "MTR AIRPORT EXPRESS", trainCol: "#0f766e", trainDark: "#134e4a", trainUpper: "#e2e8f0", tramName: "HK TRAM DING DING 叮叮车", tramCol: "#15803d", tramDark: "#14532d", tramUpper: "#dcfce7", busName: "KMB DOUBLE-DECKER", busCol: "#dc2626", busDark: "#991b1b", busUpper: "#fef08a", busStripe: "#ffffff", taxiName: "HK RED TAXI", taxiCol: "#dc2626", taxiDark: "#e2e8f0" },
      plate: "HK", plateBg: "#f8fafc", plateFg: "#090d16", vans: ["van_sf", "van_dhl"],
      bikeShare: { brand: "LOCOBIKE", kioskCol: "#15803d", topCol: "#4ade80", bikeCols: ["#22c55e", "#facc15", "#0284c7"] },
      carShare: { brand: "HK EV SHARE", topCol: "#e2e8f0", wallCol: "#0f766e", darkCol: "#134e4a" }
    },
    26: {
      zoneId: 26, code: "TYO", flag: "🇯🇵", cityName: "TOKYO", mapSub: "SHIBUYA • MINATO", regionTheme: "jp", roadStyle: "asia_modern",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#4a7748",
      streets: { ew: "渋谷センター街 Shibuya", ns: "明治通り Meiji-dori", stop: "渋谷駅 Shibuya Sta." },
      stationLabel: "TOKYO • JR / HANEDA",
      water: { name: "TOKYO BAY 東京湾", color: "#0369a1", bridgeName: "🌉 RAINBOW BRIDGE" },
      waterCells: ["2_2"],
      mountain: { style: "alpine", label: "🗻 MOUNT FUJI 3,776m", h: 325 },
      highway: { code: "首都高 C1", shortCode: "C1", shieldType: "jp", usStyle: false, name: "SHUTO EXPRESSWAY 首都高速", destEW: "SHINJUKU ◄ C1 ► GINZA", destNS: "SHIBUYA ◄ C1 ► HANEDA", speedKmh: 80 },
      transit: { agency: "JR-EAST", network: "TYO", trainName: "SHINKANSEN / YAMANOTE", trainCol: "#f8fafc", trainDark: "#15803d", trainUpper: "#e2e8f0", busName: "TOEI TOKYO BUS", busCol: "#16a34a", busDark: "#14532d", busUpper: "#f8fafc", busStripe: "#f97316", taxiName: "TOKYO TAXI", taxiCol: "#1e293b", taxiDark: "#0f172a" },
      plate: "品川", plateBg: "#ffffff", plateFg: "#14532d", vans: ["van_yamato", "van_amazon"],
      bikeShare: { brand: "DOCOMO BIKE", kioskCol: "#dc2626", topCol: "#ef4444", bikeCols: ["#dc2626", "#f8fafc", "#dc2626"] },
      carShare: { brand: "TIMES CAR", topCol: "#facc15", wallCol: "#0f172a", darkCol: "#1e293b" }
    },
    39: {
      zoneId: 39, code: "SEL", flag: "🇰🇷", cityName: "SEOUL", mapSub: "MYEONGDONG • GANGNAM", regionTheme: "kr", roadStyle: "asia_modern",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#4c7849",
      streets: { ew: "세종대로 Sejong-daero", ns: "테헤란로 Teheran-ro", stop: "서울역 Seoul Sta." },
      stationLabel: "SEOUL • KTX / ICN",
      water: { name: "HAN RIVER 한강", color: "#0284c7", bridgeName: "🌉 BANPO BRIDGE" },
      waterCells: ["2_2"],
      mountain: { style: "bay_hills", label: "⛰️ NAMSAN • BUKHANSAN", h: 235 },
      highway: { code: "강변북로", shortCode: "70", shieldType: "cn", usStyle: false, name: "GANGBYEON EXPY 강변북로", destEW: "YEOUIDO ◄ 70 ► GANGNAM", destNS: "SEOUL ◄ 70 ► INCHEON", speedKmh: 80 },
      transit: { agency: "KORAIL", network: "SEL", trainName: "KTX / AREX EXPRESS", trainCol: "#1d4ed8", trainDark: "#1e3a8a", trainUpper: "#f8fafc", busName: "SEOUL BLUE BUS 402", busCol: "#1d4ed8", busDark: "#1e3a8a", busUpper: "#e0f2fe", busStripe: "#ffffff", taxiName: "SEOUL HAETAE TAXI", taxiCol: "#f97316", taxiDark: "#c2410c" },
      plate: "서울", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_sf"],
      bikeShare: { brand: "TTAREUNGI 따릉이", kioskCol: "#15803d", topCol: "#4ade80", bikeCols: ["#22c55e", "#ffffff", "#22c55e"] },
      carShare: { brand: "SOCAR EV", topCol: "#e0f2fe", wallCol: "#0ea5e9", darkCol: "#0369a1" }
    },
    25: {
      zoneId: 25, code: "SIN", flag: "🇸🇬", cityName: "SINGAPORE", mapSub: "MARINA BAY", regionTheme: "sg", roadStyle: "asia_modern",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#2d6a3c",
      streets: { ew: "Bayfront Ave", ns: "Orchard Road", stop: "Bayfront MRT" },
      stationLabel: "SINGAPORE • CHANGI / MRT",
      water: { name: "MARINA BAY", color: "#0891b2", bridgeName: "🌉 HELIX & ECP BRIDGE" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "ECP", shortCode: "ECP", shieldType: "cn", usStyle: false, name: "EAST COAST PKWY (ECP)", destEW: "MARINA BAY ◄ ECP ► CHANGI", destNS: "CITY ◄ MCE ► SENTOSA", speedKmh: 90 },
      transit: { agency: "SMRT", network: "SG", trainName: "SMRT MRT EXPRESS", trainCol: "#dc2626", trainDark: "#991b1b", trainUpper: "#f8fafc", busName: "SBS TRANSIT 36", busCol: "#16a34a", busDark: "#14532d", busUpper: "#f8fafc", busStripe: "#facc15", taxiName: "COMFORT BLUE TAXI", taxiCol: "#1d4ed8", taxiDark: "#1e3a8a" },
      plate: "SG", plateBg: "#0f172a", plateFg: "#ffffff", vans: ["van_dhl", "van_sf"],
      bikeShare: { brand: "ANYWHEEL SG", kioskCol: "#16a34a", topCol: "#4ade80", bikeCols: ["#22c55e", "#facc15", "#22c55e"] },
      carShare: { brand: "BLUESG EV", topCol: "#e0f2fe", wallCol: "#0284c7", darkCol: "#0369a1" }
    },
    27: {
      zoneId: 27, code: "SYD", flag: "🇦🇺", cityName: "SYDNEY", mapSub: "CIRCULAR QUAY", regionTheme: "au", roadStyle: "uk",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#5a8248",
      streets: { ew: "George Street", ns: "Macquarie Street", stop: "Circular Quay" },
      stationLabel: "SYDNEY • QUAY / SYD",
      water: { name: "SYDNEY HARBOUR", color: "#0284c7", bridgeName: "🌉 SYDNEY HARBOUR BRIDGE" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "M1", shortCode: "M1", shieldType: "cn", usStyle: false, name: "CAHILL EXPRESSWAY (M1)", destEW: "DARLING HBR ◄ M1 ► BONDI", destNS: "NORTH SYDNEY ◄ M1 ► SYD", speedKmh: 80 },
      transit: { agency: "TfNSW", network: "SYD", trainName: "SYDNEY TRAINS T8", trainCol: "#ea580c", trainDark: "#9a3412", trainUpper: "#e2e8f0", tramName: "SYDNEY LIGHT RAIL L2", tramCol: "#dc2626", tramDark: "#991b1b", tramUpper: "#f8fafc", busName: "SYDNEY BUS 333", busCol: "#0284c7", busDark: "#0369a1", busUpper: "#f8fafc", busStripe: "#ffffff", taxiName: "SYDNEY TAXI", taxiCol: "#facc15", taxiDark: "#ca8a04" },
      plate: "NSW", plateBg: "#facc15", plateFg: "#090d16", vans: ["van_dhl", "van_fedex"],
      bikeShare: { brand: "LIME SYDNEY", kioskCol: "#16a34a", topCol: "#84cc16", bikeCols: ["#22c55e", "#f8fafc", "#22c55e"] },
      carShare: { brand: "GOGET EV", topCol: "#f8fafc", wallCol: "#ea580c", darkCol: "#9a3412" }
    },
    126: {
      zoneId: 126, code: "AKL", flag: "🇳🇿", cityName: "AUCKLAND", mapSub: "VIADUCT HARBOUR", regionTheme: "nz", roadStyle: "uk",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#3c7a48",
      streets: { ew: "Quay Street", ns: "Queen Street", stop: "Britomart Station" },
      stationLabel: "AUCKLAND • BRITOMART / AKL",
      water: { name: "WAITEMATĀ HARBOUR", color: "#0284c7", bridgeName: "🌉 AUCKLAND HARBOUR BRIDGE" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "SH 1", shortCode: "SH1", shieldType: "cn", usStyle: false, name: "STATE HIGHWAY 1 (SH1)", destEW: "VIADUCT ◄ SH1 ► PARNELL", destNS: "NORTH SHORE ◄ SH1 ► AKL", speedKmh: 100 },
      transit: { agency: "AT", network: "AKL", trainName: "AT METRO RAIL", trainCol: "#0284c7", trainDark: "#0c4a6e", trainUpper: "#f8fafc", busName: "AT SKYDRIVE BUS", busCol: "#0369a1", busDark: "#0c4a6e", busUpper: "#f8fafc", busStripe: "#facc15", taxiName: "AUCKLAND CO-OP TAXI", taxiCol: "#f8fafc", taxiDark: "#0284c7" },
      plate: "NZ", plateBg: "#f8fafc", plateFg: "#090d16", vans: ["van_dhl", "van_fedex"],
      bikeShare: { brand: "BEAM NZ", kioskCol: "#7c3aed", topCol: "#a855f7", bikeCols: ["#9333ea", "#f8fafc", "#9333ea"] },
      carShare: { brand: "MEVO EV", topCol: "#e2e8f0", wallCol: "#0f766e", darkCol: "#134e4a" }
    },
    130: {
      zoneId: 130, code: "DXB", flag: "🇦🇪", cityName: "DUBAI", mapSub: "DOWNTOWN • MARINA", regionTheme: "ae", roadStyle: "asia_modern",
      hasTram: false, speedLimit: 80, isImperial: false, landTint: "#c2a56c",
      streets: { ew: "Sheikh Zayed Rd", ns: "Blvd Mohammed Bin R.", stop: "Burj Khalifa Metro" },
      stationLabel: "DUBAI • METRO / DXB",
      water: { name: "DUBAI CREEK & MARINA", color: "#0891b2", bridgeName: "🌉 BUSINESS BAY BRIDGE" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "E 11", shortCode: "E11", shieldType: "cn", usStyle: false, name: "SHEIKH ZAYED RD (E11)", destEW: "MARINA ◄ E11 ► DOWNTOWN", destNS: "PALM ◄ E11 ► DXB AIRPORT", speedKmh: 120 },
      transit: { agency: "RTA", network: "DXB", trainName: "DUBAI METRO RED LINE", trainCol: "#0284c7", trainDark: "#0c4a6e", trainUpper: "#f8fafc", busName: "RTA DUBAI BUS", busCol: "#dc2626", busDark: "#991b1b", busUpper: "#f8fafc", busStripe: "#facc15", taxiName: "DUBAI RTA TAXI", taxiCol: "#fef3c7", taxiDark: "#dc2626" },
      plate: "DXB", plateBg: "#ffffff", plateFg: "#090d16", vans: ["van_dhl", "van_amazon"],
      bikeShare: { brand: "CAREEM BIKE", kioskCol: "#15803d", topCol: "#22c55e", bikeCols: ["#22c55e", "#f8fafc", "#22c55e"] },
      carShare: { brand: "EKAR DUBAI EV", topCol: "#fef08a", wallCol: "#ca8a04", darkCol: "#854d0e" }
    },
    131: {
      zoneId: 131, code: "NYC", flag: "🇺🇸", cityName: "NEW YORK", mapSub: "MIDTOWN MANHATTAN", regionTheme: "us", roadStyle: "us",
      hasTram: false, speedLimit: 25, isImperial: true, landTint: "#4a7344",
      streets: { ew: "W 42nd Street", ns: "5th Ave / Broadway", stop: "Grand Central 42 St" },
      stationLabel: "GRAND CENTRAL • JFK",
      water: { name: "HUDSON & EAST RIVER", color: "#0369a1", bridgeName: "🌉 BROOKLYN BRIDGE" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "I-95", shortCode: "95", shieldType: "interstate", usStyle: true, name: "FDR DRIVE / I-95", destEW: "HUDSON ◄ I-95 ► BROOKLYN", destNS: "MIDTOWN ◄ FDR DR ► JFK", speedKmh: 88, speedMph: 55 },
      transit: { agency: "MTA", network: "NYC", trainName: "NYC SUBWAY / LIRR", trainCol: "#94a3b8", trainDark: "#334155", trainUpper: "#e2e8f0", busName: "MTA EXPRESS M15", busCol: "#1d4ed8", busDark: "#1e3a8a", busUpper: "#f8fafc", busStripe: "#facc15", taxiName: "NYC YELLOW CAB", taxiCol: "#facc15", taxiDark: "#ca8a04" },
      plate: "NY", plateBg: "#fef08a", plateFg: "#1e3a8a", vans: ["van_usps", "van_amazon", "van_fedex"],
      bikeShare: { brand: "CITI BIKE NYC", kioskCol: "#0284c7", topCol: "#38bdf8", bikeCols: ["#0284c7", "#38bdf8", "#0284c7"] },
      carShare: { brand: "ZIPCAR NYC", topCol: "#e2e8f0", wallCol: "#16a34a", darkCol: "#14532d" }
    },
    37: {
      zoneId: 37, code: "YYZ", flag: "🇨🇦", cityName: "TORONTO", mapSub: "DOWNTOWN • WATERFRONT", regionTheme: "ca", roadStyle: "us",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#4b7844",
      streets: { ew: "Front Street W", ns: "Yonge Street", stop: "Union Station TTC" },
      stationLabel: "TORONTO • UNION / YYZ",
      water: { name: "LAKE ONTARIO", color: "#0284c7", bridgeName: "🌉 GARDINER VIADUCT" },
      waterCells: ["2_2"],
      highway: { code: "HWY 401", shortCode: "401", shieldType: "ca", usStyle: true, name: "GARDINER EXPY / HWY 401", destEW: "ETOBICOKE ◄ GARDINER ► DVP", destNS: "UNION ◄ HWY 401 ► YYZ", speedKmh: 100, speedMph: 60 },
      transit: { agency: "TTC", network: "TO", trainName: "VIA RAIL 'THE CANADIAN'", trainCol: "#facc15", trainDark: "#1e3a8a", trainUpper: "#cbd5e1", tramName: "TTC 504 STREETCAR", tramCol: "#dc2626", tramDark: "#991b1b", tramUpper: "#f8fafc", busName: "TTC EXPRESS BUS", busCol: "#dc2626", busDark: "#991b1b", busUpper: "#f8fafc", busStripe: "#ffffff", taxiName: "TORONTO BECK TAXI", taxiCol: "#f97316", taxiDark: "#15803d" },
      plate: "ON", plateBg: "#ffffff", plateFg: "#1d4ed8", vans: ["van_amazon", "van_fedex"],
      bikeShare: { brand: "BIKE SHARE TO", kioskCol: "#15803d", topCol: "#4ade80", bikeCols: ["#16a34a", "#f8fafc", "#16a34a"] },
      carShare: { brand: "COMMUNAUTO", topCol: "#f8fafc", wallCol: "#0284c7", darkCol: "#0369a1" }
    },
    38: {
      zoneId: 38, code: "YVR", flag: "🇨🇦", cityName: "VANCOUVER", mapSub: "WATERFRONT • GASTOWN", regionTheme: "ca", roadStyle: "us",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#35663e",
      streets: { ew: "W Georgia Street", ns: "Granville Street", stop: "Waterfront SkyTrain" },
      stationLabel: "VANCOUVER • SKYTRAIN / YVR",
      water: { name: "BURRARD INLET", color: "#0369a1", bridgeName: "🌉 LIONS GATE BRIDGE" },
      waterCells: ["2_1", "2_2"],
      mountain: { style: "alpine", label: "🏔️ GROUSE MTN • COAST MTNS", h: 270 },
      highway: { code: "HWY 99", shortCode: "99", shieldType: "ca", usStyle: true, name: "SEA-TO-SKY HWY 99", destEW: "STANLEY PK ◄ HWY 99 ► BURNABY", destNS: "WHISTLER ◄ HWY 99 ► YVR", speedKmh: 90, speedMph: 55 },
      transit: { agency: "SKYTRAIN", network: "YVR", trainName: "CANADA LINE SKYTRAIN", trainCol: "#0284c7", trainDark: "#1e3a8a", trainUpper: "#f8fafc", busName: "TRANSLINK R5 BUS", busCol: "#1d4ed8", busDark: "#1e3a8a", busUpper: "#facc15", busStripe: "#ffffff", taxiName: "VANCOUVER YELLOW CAB", taxiCol: "#facc15", taxiDark: "#15803d" },
      plate: "BC", plateBg: "#ffffff", plateFg: "#1d4ed8", vans: ["van_amazon", "van_fedex"],
      bikeShare: { brand: "MOBI VANCOUVER", kioskCol: "#0284c7", topCol: "#38bdf8", bikeCols: ["#0284c7", "#38bdf8", "#0284c7"] },
      carShare: { brand: "EVO CAR SHARE", topCol: "#0f172a", wallCol: "#0ea5e9", darkCol: "#0369a1" }
    },
    21: {
      zoneId: 21, code: "PAR", flag: "🇫🇷", cityName: "PARIS", mapSub: "CHAMPS-ÉLYSÉES • SEINE", regionTheme: "fr", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#4c7a46",
      streets: { ew: "Av. Champs-Élysées", ns: "Av. Montaigne", stop: "Châtelet • Gare Lyon" },
      stationLabel: "MÉTROPOLITAIN • PARIS CDG",
      water: { name: "LA SEINE", color: "#0369a1", bridgeName: "🌉 PONT ALEXANDRE III" },
      waterCells: ["2_2"],
      highway: { code: "PÉRIPH", shortCode: "BP", shieldType: "eu", usStyle: false, name: "BOULEVARD PÉRIPHÉRIQUE", destEW: "LA DÉFENSE ◄ PÉRIPH ► BERCY", destNS: "CDG ◄ A1 / PÉRIPH ► ORLY", speedKmh: 70 },
      transit: { agency: "RATP", network: "IDF", trainName: "TGV INOUI / RER A", trainCol: "#991b1b", trainDark: "#450a0a", trainUpper: "#e2e8f0", tramName: "RATP TRAM T3a", tramCol: "#10b981", tramDark: "#065f46", tramUpper: "#f8fafc", busName: "RATP BUS 72 SEINE", busCol: "#10b981", busDark: "#065f46", busUpper: "#f8fafc", busStripe: "#0284c7", taxiName: "TAXI PARISIEN G7", taxiCol: "#1e293b", taxiDark: "#0f172a" },
      plate: "FR", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_laposte", "van_dpd"],
      bikeShare: { brand: "VÉLIB' MÉTROPOLE", kioskCol: "#15803d", topCol: "#4ade80", bikeCols: ["#22c55e", "#0ea5e9", "#22c55e"] },
      carShare: { brand: "FREE2MOVE EV", topCol: "#e2e8f0", wallCol: "#1d4ed8", darkCol: "#1e3a8a" }
    },
    36: {
      zoneId: 36, code: "LON", flag: "🇬🇧", cityName: "LONDON", mapSub: "WESTMINSTER • THAMES", regionTheme: "gb", roadStyle: "uk",
      hasTram: false, speedLimit: 30, isImperial: true, landTint: "#447842",
      streets: { ew: "Whitehall / Strand", ns: "Parliament Street", stop: "Westminster / St Pancras" },
      stationLabel: "ST PANCRAS • LONDON LHR",
      water: { name: "RIVER THAMES", color: "#0369a1", bridgeName: "🌉 WESTMINSTER BRIDGE" },
      waterCells: ["2_2"],
      highway: { code: "M4", shortCode: "M4", shieldType: "eu", usStyle: false, name: "M4 WESTWAY ELEVATED", destEW: "HEATHROW ◄ M4 ► CITY", destNS: "CAMDEN ◄ A40 ► THAMES", speedKmh: 80, speedMph: 50 },
      transit: { agency: "TfL", network: "LON", trainName: "EUROSTAR / ELIZABETH LINE", trainCol: "#7c3aed", trainDark: "#4c1d95", trainUpper: "#e2e8f0", busName: "LONDON ROUTEMASTER 11", busCol: "#dc2626", busDark: "#991b1b", busUpper: "#dc2626", busStripe: "#f8fafc", taxiName: "LONDON BLACK CAB", taxiCol: "#0f172a", taxiDark: "#090d16" },
      plate: "GB", plateBg: "#facc15", plateFg: "#090d16", vans: ["van_royalmail", "van_dpd"],
      bikeShare: { brand: "SANTANDER CYCLES", kioskCol: "#dc2626", topCol: "#ef4444", bikeCols: ["#dc2626", "#f8fafc", "#dc2626"] },
      carShare: { brand: "ZIPCAR LONDON", topCol: "#e2e8f0", wallCol: "#16a34a", darkCol: "#14532d" }
    },
    35: {
      zoneId: 35, code: "MUC", flag: "🇩🇪", cityName: "MUNICH", mapSub: "MARIENPLATZ • ISAR", regionTheme: "de", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#4a7d42",
      streets: { ew: "Kaufingerstraße", ns: "Ludwigstraße", stop: "Marienplatz / Hbf" },
      stationLabel: "MÜNCHEN HBF • MUC",
      water: null, waterCells: [],
      highway: { code: "A9", shortCode: "A9", shieldType: "eu", usStyle: false, name: "AUTOBAHN A9 / MITTLERER RING", destEW: "STUTTGART ◄ A8 ► SALZBURG", destNS: "NÜRNBERG ◄ A9 ► MÜNCHEN", speedKmh: 130 },
      transit: { agency: "MVG", network: "MVV", trainName: "DB ICE 4 MÜNCHEN", trainCol: "#f8fafc", trainDark: "#dc2626", trainUpper: "#f8fafc", tramName: "MVG TRAM 19", tramCol: "#1d4ed8", tramDark: "#1e3a8a", tramUpper: "#f8fafc", busName: "MVG METROBUS 52", busCol: "#1d4ed8", busDark: "#1e3a8a", busUpper: "#e2e8f0", busStripe: "#f8fafc", taxiName: "MÜNCHEN TAXI", taxiCol: "#fef3c7", taxiDark: "#d6c8a8" },
      plate: "M", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "MVG RAD", kioskCol: "#1d4ed8", topCol: "#3b82f6", bikeCols: ["#1d4ed8", "#e2e8f0", "#1d4ed8"] },
      carShare: { brand: "SHARE NOW BMW", topCol: "#f8fafc", wallCol: "#0284c7", darkCol: "#1e3a8a" }
    },
    113: {
      zoneId: 113, code: "BER", flag: "🇩🇪", cityName: "BERLIN", mapSub: "MITTE • UNTER DEN LINDEN", regionTheme: "de", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#4d7845",
      streets: { ew: "Unter den Linden", ns: "Friedrichstraße", stop: "Brandenburger Tor" },
      stationLabel: "BERLIN HBF • BER",
      water: { name: "SPREE", color: "#0d9488", bridgeName: "🌉 OBERBAUMBRÜCKE" },
      waterCells: ["2_2"],
      highway: { code: "A100", shortCode: "A100", shieldType: "eu", usStyle: false, name: "STADTAUTOBAHN A100", destEW: "CHARLOTTENBURG ◄ A100 ► MITTE", destNS: "TEGEL ◄ A100 ► BER", speedKmh: 100 },
      transit: { agency: "BVG", network: "VBB", trainName: "DB ICE BERLIN", trainCol: "#f8fafc", trainDark: "#dc2626", trainUpper: "#f8fafc", tramName: "BVG METROTRAM M1", tramCol: "#facc15", tramDark: "#a16207", tramUpper: "#fef08a", busName: "BVG BUS 100", busCol: "#facc15", busDark: "#a16207", busUpper: "#fef08a", busStripe: "#0f172a", taxiName: "BERLIN TAXI", taxiCol: "#fef3c7", taxiDark: "#d6c8a8" },
      plate: "B", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "NEXTBIKE BERLIN", kioskCol: "#1d4ed8", topCol: "#facc15", bikeCols: ["#facc15", "#1d4ed8", "#facc15"] },
      carShare: { brand: "MILES EV BERLIN", topCol: "#e2e8f0", wallCol: "#0f172a", darkCol: "#334155" }
    },
    123: {
      zoneId: 123, code: "VIE", flag: "🇦🇹", cityName: "VIENNA", mapSub: "RINGSTRASSE • STEPHANSPLATZ", regionTheme: "at", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#4f7c46",
      streets: { ew: "Ringstraße", ns: "Kärntner Straße", stop: "Stephansplatz / Hbf" },
      stationLabel: "WIEN HBF • ÖBB / VIE",
      water: { name: "DONAUKANAL", color: "#0284c7", bridgeName: "🌉 SCHWEDENBRÜCKE" },
      waterCells: ["2_2"],
      highway: { code: "A23", shortCode: "A23", shieldType: "eu", usStyle: false, name: "SÜDOSTTANGENTE A23", destEW: "WEST ◄ A23 ► FLUGHAFEN VIE", destNS: "DONAU ◄ A23 ► GRAZ", speedKmh: 100 },
      transit: { agency: "WL", network: "VOR", trainName: "ÖBB RAILJET EXPRESS", trainCol: "#991b1b", trainDark: "#450a0a", trainUpper: "#e2e8f0", tramName: "WIENER LINIEN RING TRAM 1", tramCol: "#dc2626", tramDark: "#991b1b", tramUpper: "#f8fafc", busName: "WIENER LINIEN 13A", busCol: "#dc2626", busDark: "#991b1b", busUpper: "#f8fafc", busStripe: "#ffffff", taxiName: "WIEN TAXI 40100", taxiCol: "#1e293b", taxiDark: "#0f172a" },
      plate: "W", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_post"],
      bikeShare: { brand: "WIENMOBIL RAD", kioskCol: "#dc2626", topCol: "#f8fafc", bikeCols: ["#dc2626", "#f8fafc", "#dc2626"] },
      carShare: { brand: "WIENMOBIL EV", topCol: "#f8fafc", wallCol: "#dc2626", darkCol: "#991b1b" }
    },
    111: {
      zoneId: 111, code: "ROM", flag: "🇮🇹", cityName: "ROME", mapSub: "COLOSSEO • FORI IMPERIALI", regionTheme: "it", roadStyle: "eu",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#74864b",
      streets: { ew: "Via Fori Imperiali", ns: "Via del Corso", stop: "Colosseo / Termini" },
      stationLabel: "ROMA TERMINI • FCO",
      water: { name: "FIUME TEVERE (TIBER)", color: "#0d9488", bridgeName: "🌉 PONTE SANT'ANGELO" },
      waterCells: ["2_2"],
      highway: { code: "GRA", shortCode: "GRA", shieldType: "eu", usStyle: false, name: "GRANDE RACCORDO ANULARE", destEW: "FCO ◄ GRA ► TIVOLI", destNS: "FIRENZE ◄ A1 ► NAPOLI", speedKmh: 110 },
      transit: { agency: "ATAC", network: "ROM", trainName: "FRECCIAROSSA 1000", trainCol: "#dc2626", trainDark: "#7f1d1d", trainUpper: "#f8fafc", busName: "ATAC BUS 64", busCol: "#991b1b", busDark: "#450a0a", busUpper: "#e2e8f0", busStripe: "#facc15", taxiName: "ROMA TAXI", taxiCol: "#f8fafc", taxiDark: "#cbd5e1" },
      plate: "IT", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "LIME ROMA", kioskCol: "#16a34a", topCol: "#84cc16", bikeCols: ["#22c55e", "#f8fafc", "#22c55e"] },
      carShare: { brand: "ENJOY FIAT 500", topCol: "#ef4444", wallCol: "#dc2626", darkCol: "#991b1b" }
    },
    112: {
      zoneId: 112, code: "MIL", flag: "🇮🇹", cityName: "MILAN", mapSub: "DUOMO • GALLERIA", regionTheme: "it", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#5a8048",
      streets: { ew: "Corso Vittorio Em.", ns: "Via Torino", stop: "Duomo / Centrale" },
      stationLabel: "MILANO CENTRALE • MXP",
      water: null, waterCells: [],
      highway: { code: "A51", shortCode: "A51", shieldType: "eu", usStyle: false, name: "TANGENZIALE EST A51", destEW: "TORINO ◄ A4 ► VENEZIA", destNS: "COMO ◄ A51 ► LINATE", speedKmh: 110 },
      transit: { agency: "ATM", network: "MIL", trainName: "FRECCIAROSSA MILANO", trainCol: "#dc2626", trainDark: "#7f1d1d", trainUpper: "#f8fafc", tramName: "ATM VINTAGE TRAM 1", tramCol: "#eab308", tramDark: "#a16207", tramUpper: "#fef9c3", busName: "ATM MILANO BUS 54", busCol: "#15803d", busDark: "#14532d", busUpper: "#f8fafc", busStripe: "#facc15", taxiName: "MILANO TAXI", taxiCol: "#f8fafc", taxiDark: "#cbd5e1" },
      plate: "MI", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "BIKEMI MILANO", kioskCol: "#eab308", topCol: "#facc15", bikeCols: ["#eab308", "#dc2626", "#eab308"] },
      carShare: { brand: "SHARE NOW MI", topCol: "#f8fafc", wallCol: "#0284c7", darkCol: "#0369a1" }
    },
    114: {
      zoneId: 114, code: "MAD", flag: "🇪🇸", cityName: "MADRID", mapSub: "GRAN VÍA • ALCALÁ", regionTheme: "es", roadStyle: "eu",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#8a864c",
      streets: { ew: "Gran Vía", ns: "Paseo del Prado", stop: "Sol / Atocha AVE" },
      stationLabel: "MADRID ATOCHA • MAD",
      water: null, waterCells: [],
      highway: { code: "M-30", shortCode: "M30", shieldType: "eu", usStyle: false, name: "AUTOVÍA M-30 RING", destEW: "MONCLOA ◄ M-30 ► BARAJAS", destNS: "CHAMARTÍN ◄ M-30 ► ATOCHA", speedKmh: 90 },
      transit: { agency: "EMT", network: "MAD", trainName: "RENFE AVE EXPRESS", trainCol: "#7c3aed", trainDark: "#4c1d95", trainUpper: "#f8fafc", busName: "EMT MADRID BLUE BUS", busCol: "#0284c7", busDark: "#0369a1", busUpper: "#e0f2fe", busStripe: "#ffffff", taxiName: "MADRID TAXI", taxiCol: "#f8fafc", taxiDark: "#dc2626" },
      plate: "ES", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "BICIMAD EV", kioskCol: "#0284c7", topCol: "#38bdf8", bikeCols: ["#0ea5e9", "#f8fafc", "#0ea5e9"] },
      carShare: { brand: "ZITY MADRID EV", topCol: "#e2e8f0", wallCol: "#16a34a", darkCol: "#14532d" }
    },
    115: {
      zoneId: 115, code: "BCN", flag: "🇪🇸", cityName: "BARCELONA", mapSub: "EIXAMPLE • BARCELONETA", regionTheme: "es", roadStyle: "eu",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#74864b",
      streets: { ew: "Av. Diagonal", ns: "Passeig de Gràcia", stop: "Sagrada Família / Sants" },
      stationLabel: "BARCELONA SANTS • BCN",
      water: { name: "MEDITERRANEAN SEA", color: "#0284c7", bridgeName: "🌉 PORT VELL BRIDGE" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "B-10", shortCode: "B10", shieldType: "eu", usStyle: false, name: "RONDA LITORAL B-10", destEW: "BCN AIRPORT ◄ B-10 ► FÒRUM", destNS: "EIXAMPLE ◄ B-10 ► PORT", speedKmh: 80 },
      transit: { agency: "TMB", network: "BCN", trainName: "AVE / RENFE SANTS", trainCol: "#7c3aed", trainDark: "#4c1d95", trainUpper: "#f8fafc", busName: "TMB RED BUS V19", busCol: "#dc2626", busDark: "#991b1b", busUpper: "#f8fafc", busStripe: "#ffffff", taxiName: "BCN BLACK-YELLOW TAXI", taxiCol: "#0f172a", taxiDark: "#facc15" },
      plate: "ES", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "BICING BCN", kioskCol: "#dc2626", topCol: "#ef4444", bikeCols: ["#dc2626", "#f8fafc", "#dc2626"] },
      carShare: { brand: "COOLTRA EV", topCol: "#f8fafc", wallCol: "#0284c7", darkCol: "#0369a1" }
    },
    116: {
      zoneId: 116, code: "LIS", flag: "🇵🇹", cityName: "LISBON", mapSub: "BAIXA • BELÉM", regionTheme: "pt", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#70854b",
      streets: { ew: "Av. da Liberdade", ns: "Rua Augusta", stop: "Rossio / Oriente" },
      stationLabel: "LISBOA ORIENTE • LIS",
      water: { name: "RIO TEJO (TAGUS)", color: "#0284c7", bridgeName: "🌉 PONTE 25 DE ABRIL" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "IP7", shortCode: "IP7", shieldType: "eu", usStyle: false, name: "EIXO NORTE-SUL IP7", destEW: "BELÉM ◄ IP7 ► ORIENTE", destNS: "LIS ◄ IP7 ► ALMADA", speedKmh: 90 },
      transit: { agency: "CARRIS", network: "LIS", trainName: "CP ALFA PENDULAR", trainCol: "#0284c7", trainDark: "#1e3a8a", trainUpper: "#f8fafc", tramName: "LISBON YELLOW TRAM 28", tramCol: "#facc15", tramDark: "#a16207", tramUpper: "#fef9c3", busName: "CARRIS BUS 728", busCol: "#eab308", busDark: "#a16207", busUpper: "#f8fafc", busStripe: "#0f172a", taxiName: "LISBOA TAXI", taxiCol: "#0f172a", taxiDark: "#15803d" },
      plate: "PT", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "GIRA LISBOA", kioskCol: "#15803d", topCol: "#22c55e", bikeCols: ["#22c55e", "#facc15", "#22c55e"] },
      carShare: { brand: "EMOV LISBOA EV", topCol: "#e0f2fe", wallCol: "#0284c7", darkCol: "#0369a1" }
    },
    127: {
      zoneId: 127, code: "AMS", flag: "🇳🇱", cityName: "AMSTERDAM", mapSub: "GRACHTENGORDEL • CENTRAAL", regionTheme: "nl", roadStyle: "nl",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#467d46",
      streets: { ew: "Herengracht", ns: "Damrak / Rokin", stop: "Amsterdam Centraal" },
      stationLabel: "AMSTERDAM CENTRAAL • AMS",
      water: { name: "AMSTEL & GRACHTEN", color: "#0369a1", bridgeName: "🌉 MAGERE BRUG" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "A10", shortCode: "A10", shieldType: "eu", usStyle: false, name: "RING AMSTERDAM A10", destEW: "SCHIPHOL ◄ A10 ► UTRECHT", destNS: "NOORD ◄ A10 ► ZUIDAS", speedKmh: 100 },
      transit: { agency: "GVB", network: "AMS", trainName: "NS INTERCITY / EUROSTAR", trainCol: "#facc15", trainDark: "#1d4ed8", trainUpper: "#facc15", tramName: "GVB TRAM 2", tramCol: "#f8fafc", tramDark: "#1d4ed8", tramUpper: "#1d4ed8", busName: "GVB ELECTRIC BUS", busCol: "#1d4ed8", busDark: "#1e3a8a", busUpper: "#f8fafc", busStripe: "#ffffff", taxiName: "AMSTERDAM EV TAXI", taxiCol: "#1e293b", taxiDark: "#0284c7" },
      plate: "NL", plateBg: "#facc15", plateFg: "#090d16", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "OV-FIETS AMS", kioskCol: "#1d4ed8", topCol: "#facc15", bikeCols: ["#facc15", "#1d4ed8", "#ea580c"] },
      carShare: { brand: "MYWHEELS EV", topCol: "#f8fafc", wallCol: "#ea580c", darkCol: "#9a3412" }
    },
    129: {
      zoneId: 129, code: "BRU", flag: "🇧🇪", cityName: "BRUSSELS", mapSub: "GRAND-PLACE • EU QUARTER", regionTheme: "be", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#4a7846",
      streets: { ew: "Rue de la Loi", ns: "Blvd Anspach", stop: "Bruxelles-Midi / Central" },
      stationLabel: "BRUXELLES-MIDI • BRU",
      water: null, waterCells: [],
      highway: { code: "R0", shortCode: "R0", shieldType: "eu", usStyle: false, name: "RING DE BRUXELLES R0", destEW: "GENT ◄ R0 ► LEUVEN", destNS: "ANTWERP ◄ R0 ► WATERLOO", speedKmh: 100 },
      transit: { agency: "STIB", network: "BRU", trainName: "EUROSTAR / SNCB", trainCol: "#f8fafc", trainDark: "#1d4ed8", trainUpper: "#e2e8f0", tramName: "STIB TRAM 92", tramCol: "#eab308", tramDark: "#475569", tramUpper: "#e2e8f0", busName: "STIB BUS 71", busCol: "#eab308", busDark: "#334155", busUpper: "#f8fafc", busStripe: "#0284c7", taxiName: "BRUSSELS TAXI", taxiCol: "#0f172a", taxiDark: "#facc15" },
      plate: "BE", plateBg: "#ffffff", plateFg: "#991b1b", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "VILLIO! BRU", kioskCol: "#ca8a04", topCol: "#facc15", bikeCols: ["#facc15", "#0f172a", "#facc15"] },
      carShare: { brand: "POPPY EV", topCol: "#f8fafc", wallCol: "#dc2626", darkCol: "#991b1b" }
    },
    128: {
      zoneId: 128, code: "LUX", flag: "🇱🇺", cityName: "LUXEMBOURG", mapSub: "VILLE HAUTE • KIRCHBERG", regionTheme: "lu", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#467a45",
      streets: { ew: "Avenue de la Liberté", ns: "Av. John F. Kennedy", stop: "Gare de Luxembourg" },
      stationLabel: "GARE DE LUXEMBOURG • LUX",
      water: null, waterCells: [],
      highway: { code: "A1", shortCode: "A1", shieldType: "eu", usStyle: false, name: "AUTOROUTE A1 LUXEMBOURG", destEW: "ARLON ◄ A6 ► TRIER A1", destNS: "KIRCHBERG ◄ A1 ► FINDEL", speedKmh: 130 },
      transit: { agency: "LUXTRAM", network: "LUX", trainName: "CFL / TGV LUXEMBOURG", trainCol: "#dc2626", trainDark: "#7f1d1d", trainUpper: "#f8fafc", tramName: "LUXTRAM T1 (FREE!)", tramCol: "#0284c7", tramDark: "#0369a1", tramUpper: "#f8fafc", busName: "AVL CITY BUS (FREE!)", busCol: "#0284c7", busDark: "#0369a1", busUpper: "#f8fafc", busStripe: "#dc2626", taxiName: "LUX TAXI", taxiCol: "#f8fafc", taxiDark: "#0284c7" },
      plate: "LU", plateBg: "#facc15", plateFg: "#090d16", vans: ["van_dhl", "van_post"],
      bikeShare: { brand: "VEL'OH! LUX", kioskCol: "#0284c7", topCol: "#38bdf8", bikeCols: ["#0284c7", "#dc2626", "#f8fafc"] },
      carShare: { brand: "CARLOH EV", topCol: "#f8fafc", wallCol: "#0284c7", darkCol: "#0369a1" }
    },
    121: {
      zoneId: 121, code: "DUB", flag: "🇮🇪", cityName: "DUBLIN", mapSub: "TEMPLE BAR • LIFFEY", regionTheme: "ie", roadStyle: "uk",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#3c7a42",
      streets: { ew: "Bachelors Walk", ns: "O'Connell Street", stop: "Connolly / Abbey St" },
      stationLabel: "DUBLIN CONNOLLY • DUB",
      water: { name: "RIVER LIFFEY", color: "#0d9488", bridgeName: "🌉 HA'PENNY BRIDGE" },
      waterCells: ["2_2"],
      highway: { code: "M50", shortCode: "M50", shieldType: "eu", usStyle: false, name: "M50 DUBLIN ORBITAL", destEW: "PHOENIX PK ◄ M50 ► DOCKS", destNS: "DUB AIRPORT ◄ M50 ► BRAY", speedKmh: 100 },
      transit: { agency: "LUAS", network: "TFI", trainName: "DART COASTAL RAIL", trainCol: "#15803d", trainDark: "#14532d", trainUpper: "#facc15", tramName: "LUAS GREEN LINE", tramCol: "#7c3aed", tramDark: "#4c1d95", tramUpper: "#f8fafc", busName: "DUBLIN BUS 16", busCol: "#facc15", busDark: "#15803d", busUpper: "#1d4ed8", busStripe: "#f8fafc", taxiName: "DUBLIN TAXI", taxiCol: "#f8fafc", taxiDark: "#15803d" },
      plate: "IRL", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_dpd"],
      bikeShare: { brand: "DUBLINBIKES", kioskCol: "#15803d", topCol: "#22c55e", bikeCols: ["#16a34a", "#f8fafc", "#16a34a"] },
      carShare: { brand: "GOCAR DUBLIN", topCol: "#f8fafc", wallCol: "#15803d", darkCol: "#14532d" }
    },
    117: {
      zoneId: 117, code: "OSL", flag: "🇳🇴", cityName: "OSLO", mapSub: "BJØRVIKA • OSLOFJORD", regionTheme: "no", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#386b42",
      streets: { ew: "Karl Johans gate", ns: "Dronning Eufemias", stop: "Oslo S • Jernbanetorget" },
      stationLabel: "OSLO SENTRAL • OSL",
      water: { name: "OSLOFJORD", color: "#0369a1", bridgeName: "🌉 AKER BRYGGE BRIDGE" },
      waterCells: ["2_1", "2_2"],
      mountain: { style: "jura", label: "🌲 HOLMENKOLLEN", h: 215 },
      highway: { code: "E18", shortCode: "E18", shieldType: "eu", usStyle: false, name: "E18 OSLOFJORD CORRIDOR", destEW: "DRAMMEN ◄ E18 ► STOCKHOLM", destNS: "OSL ◄ E6 ► OSLO S", speedKmh: 100 },
      transit: { agency: "RUTER", network: "OSL", trainName: "FLYTOGET AIRPORT EXP", trainCol: "#f8fafc", trainDark: "#ea580c", trainUpper: "#e2e8f0", tramName: "OSLO TRIKK 12", tramCol: "#0284c7", tramDark: "#0c4a6e", tramUpper: "#38bdf8", busName: "RUTER RED EV BUS", busCol: "#dc2626", busDark: "#991b1b", busUpper: "#f8fafc", busStripe: "#ffffff", taxiName: "OSLO EV TAXI", taxiCol: "#0f172a", taxiDark: "#334155" },
      plate: "NO", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_post"],
      bikeShare: { brand: "OSLO BYSYKKEL", kioskCol: "#0284c7", topCol: "#38bdf8", bikeCols: ["#0284c7", "#f8fafc", "#0284c7"] },
      carShare: { brand: "HYRE EV OSLO", topCol: "#e2e8f0", wallCol: "#0284c7", darkCol: "#0c4a6e" }
    },
    118: {
      zoneId: 118, code: "STO", flag: "🇸🇪", cityName: "STOCKHOLM", mapSub: "GAMLA STAN • RIDDARFJÄRDEN", regionTheme: "se", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#3c7046",
      streets: { ew: "Strandvägen", ns: "Drottninggatan", stop: "T-Centralen / Gamla Stan" },
      stationLabel: "STOCKHOLM C • ARN",
      water: { name: "RIDDARFJÄRDEN", color: "#0369a1", bridgeName: "🌉 CENTRALBRON" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "E4", shortCode: "E4", shieldType: "eu", usStyle: false, name: "ESSINGELEDEN E4", destEW: "BROMMA ◄ E4 ► NACKA", destNS: "ARLANDA ◄ E4 ► SÖDERMALM", speedKmh: 90 },
      transit: { agency: "SL", network: "STO", trainName: "ARLANDA EXPRESS / X2000", trainCol: "#facc15", trainDark: "#0f172a", trainUpper: "#f8fafc", tramName: "SL SPÅRVÄG CITY 7", tramCol: "#0284c7", tramDark: "#0369a1", tramUpper: "#f8fafc", busName: "SL BLUE BUS 4", busCol: "#0284c7", busDark: "#1e3a8a", busUpper: "#e0f2fe", busStripe: "#ffffff", taxiName: "TAXI STOCKHOLM", taxiCol: "#0f172a", taxiDark: "#facc15" },
      plate: "SE", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_post"],
      bikeShare: { brand: "VOI STOCKHOLM", kioskCol: "#ea580c", topCol: "#fb923c", bikeCols: ["#f97316", "#f8fafc", "#f97316"] },
      carShare: { brand: "VOLVO ON DEMAND", topCol: "#f8fafc", wallCol: "#1e3a8a", darkCol: "#0f172a" }
    },
    119: {
      zoneId: 119, code: "CPH", flag: "🇩🇰", cityName: "COPENHAGEN", mapSub: "NYHAVN • INDRE BY", regionTheme: "dk", roadStyle: "nl",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#4a7c48",
      streets: { ew: "Nyhavn / Strøget", ns: "Bredgade", stop: "København H / Kongens N." },
      stationLabel: "KØBENHAVN H • CPH",
      water: { name: "NYHAVN & HARBOUR", color: "#0284c7", bridgeName: "🌉 INDERHAVNSBROEN" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "E20", shortCode: "E20", shieldType: "eu", usStyle: false, name: "ØRESUND MOTORWAY E20", destEW: "ROSKILDE ◄ E20 ► MALMÖ", destNS: "NORREBRO ◄ O2 ► CPH", speedKmh: 110 },
      transit: { agency: "DSB", network: "CPH", trainName: "DSB ØRESUNDSTÅG / METRO", trainCol: "#dc2626", trainDark: "#991b1b", trainUpper: "#f8fafc", busName: "MOVIA YELLOW BUS 5C", busCol: "#facc15", busDark: "#a16207", busUpper: "#fef08a", busStripe: "#0f766e", taxiName: "DAN TAXA CPH", taxiCol: "#1e293b", taxiDark: "#0f172a" },
      plate: "DK", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_post"],
      bikeShare: { brand: "DONKEY BIKE CPH", kioskCol: "#ea580c", topCol: "#fb923c", bikeCols: ["#f97316", "#0ea5e9", "#f97316"] },
      carShare: { brand: "GREENMOBILITY EV", topCol: "#e2e8f0", wallCol: "#16a34a", darkCol: "#14532d" }
    },
    120: {
      zoneId: 120, code: "REK", flag: "🇮🇸", cityName: "REYKJAVÍK", mapSub: "LAUGAVEGUR • OLD HARBOUR", regionTheme: "is", roadStyle: "eu",
      hasTram: false, speedLimit: 50, isImperial: false, landTint: "#4c6b58",
      streets: { ew: "Laugavegur", ns: "Skólavörðustígur", stop: "Hlemmur / KEF Express" },
      stationLabel: "REYKJAVÍK • KEF FLYBUS",
      water: { name: "FAXAFLÓI FJORD", color: "#0c4a6e", bridgeName: "🌉 HARPA HARBOUR BRIDGE" },
      waterCells: ["2_1", "2_2"],
      mountain: { style: "alpine", label: "🏔️ MOUNT ESJA 914m", h: 255 },
      highway: { code: "RTE 41", shortCode: "41", shieldType: "eu", usStyle: false, name: "REYKJANESBRAUT RTE 41", destEW: "KEFLAVÍK ◄ 41 ► RING RD 1", destNS: "HARBOUR ◄ 41 ► BLUE LAGOON", speedKmh: 90 },
      transit: { agency: "STRÆTÓ", network: "IS", trainName: "FLYBUS KEF EXPRESS", trainCol: "#0284c7", trainDark: "#1e3a8a", trainUpper: "#f8fafc", busName: "STRÆTÓ YELLOW BUS 1", busCol: "#facc15", busDark: "#a16207", busUpper: "#fef08a", busStripe: "#dc2626", taxiName: "HREYFILL TAXI", taxiCol: "#0f172a", taxiDark: "#38bdf8" },
      plate: "IS", plateBg: "#ffffff", plateFg: "#1d4ed8", vans: ["van_dhl", "van_post"],
      bikeShare: { brand: "HOPP REYKJAVÍK", kioskCol: "#0ea5e9", topCol: "#38bdf8", bikeCols: ["#0ea5e9", "#f8fafc", "#0ea5e9"] },
      carShare: { brand: "HOPP EV 4x4", topCol: "#e0f2fe", wallCol: "#0284c7", darkCol: "#0c4a6e" }
    },
    122: {
      zoneId: 122, code: "HEL", flag: "🇫🇮", cityName: "HELSINKI", mapSub: "SENATE SQ • SOUTH HARBOUR", regionTheme: "fi", roadStyle: "eu",
      hasTram: true, speedLimit: 50, isImperial: false, landTint: "#3f704a",
      streets: { ew: "Esplanadi", ns: "Mannerheimintie", stop: "Rautatientori / Kauppatori" },
      stationLabel: "HELSINKI CENTRAL • HEL",
      water: { name: "BALTIC SEA • HARBOUR", color: "#0369a1", bridgeName: "🌉 PITKÄSILTA BRIDGE" },
      waterCells: ["2_1", "2_2"],
      highway: { code: "E18", shortCode: "E18", shieldType: "eu", usStyle: false, name: "KEHÄ I / E18 RING", destEW: "ESPOO ◄ E18 ► VANTAA HEL", destNS: "CENTRE ◄ E75 ► TAMPERE", speedKmh: 100 },
      transit: { agency: "HSL", network: "HEL", trainName: "VR PENDOLINO / I-TRAIN", trainCol: "#16a34a", trainDark: "#14532d", trainUpper: "#f8fafc", tramName: "HSL GREEN TRAM 2", tramCol: "#15803d", tramDark: "#14532d", tramUpper: "#facc15", busName: "HSL BLUE EV BUS", busCol: "#0284c7", busDark: "#0369a1", busUpper: "#e0f2fe", busStripe: "#ffffff", taxiName: "TAKSI HELSINKI", taxiCol: "#0f172a", taxiDark: "#facc15" },
      plate: "FIN", plateBg: "#ffffff", plateFg: "#0f172a", vans: ["van_dhl", "van_post"],
      bikeShare: { brand: "HSL ALEPA BIKE", kioskCol: "#ca8a04", topCol: "#facc15", bikeCols: ["#facc15", "#15803d", "#facc15"] },
      carShare: { brand: "24RENT EV HEL", topCol: "#e2e8f0", wallCol: "#15803d", darkCol: "#14532d" }
    }
  };
  const WORLD_CITY_ZONE_IDS = new Set(Object.keys(WORLD_CITY_CONFIGS).map((k) => parseInt(k, 10)));

  function hasCityStreetTrams(zone) {
    if (!zone) return false;
    if (WORLD_CITY_CONFIGS[zone.id]) return Boolean(WORLD_CITY_CONFIGS[zone.id].hasTram);
    if (BAY_AREA_ZONE_IDS.has(zone.id)) return BAY_TRAM_ZONES.has(zone.id);
    if (zone.id === 2 || zone.id === 43 || zone.id === 30 || zone.id === 66) return false;
    const city = String(zone.city || "").toUpperCase();
    return zone.id === 4 || city.includes("ZÜRICH") || city.includes("ZURICH") || city.includes("KLOTEN") || city.includes("BASEL") || city.includes("GENÈVE") || zone.id === 45 || zone.id === 76;
  }

  // Authentic Heavy-Rail / S-Bahn / BART / Caltrain Stations ONLY!
  // Local urban tram/bus/ferry stops (Irchel, ETH, Hönggerberg, Bahnhofstrasse, Google, Bürkliplatz, Opernhaus, Landesmuseum, Grossmünster, Zoo, Roche, CERN, Bärenpark, Jet d'Eau, Ouchy, etc.) do NOT have surface SBB heavy-rail tracks!
  const NON_SBB_ZONES = new Set([
    1, 2, 3, 5, 7, 11, 14, 17, 29, 33, 40, 41, 42, 43, 44,
    76, 86, 87, 89, 91, 94, 98, 99, 101, 106, 107
  ]);
  function hasSbbHeavyRail(zone) {
    if (!zone) return false;
    if (BAY_AREA_ZONE_IDS.has(zone.id)) return Boolean(zone.hasCaltrain || zone.hasBart);
    if (NON_SBB_ZONES.has(zone.id)) return false;
    return true;
  }

  // Car-Free Pedestrian + VBZ Tram Boulevards (Real Zürich Bahnhofstrasse: Pedestrians & VBZ Trams 6/11 ONLY — NO cars, NO city buses, NO SBB tracks!)
  function isPedestrianTramBoulevard(zone) {
    return Boolean(zone && zone.id === 1);
  }

  // Real Swiss Lakes & Rivers Flanking Waterfront Cities (with N-S bridge crossing intact!)
  const WATERFRONT_BY_ZONE = {
    10:  { name: "RHEIN (RHINE)", color: "#0d9488" },
    98:  { name: "RHEIN (RHINE)", color: "#0d9488" },
    99:  { name: "RHEIN (RHINE)", color: "#0d9488" },
    59:  { name: "RHEIN", color: "#0d9488" },
    82:  { name: "RHEINFALL / RHEIN", color: "#0ea5e9" },
    100: { name: "HOCHRHEIN", color: "#0d9488" },
    103: { name: "BODENSEE", color: "#0284c7" },
    88:  { name: "BODENSEE", color: "#0284c7" },
    104: { name: "LIMMAT", color: "#0ea5e9" },
    108: { name: "DOUBS", color: "#0d9488" },
    51:  { name: "LAC DE NEUCHÂTEL", color: "#0369a1" },
    89:  { name: "LAC DE NEUCHÂTEL", color: "#0369a1" },
    96:  { name: "MURTENSEE", color: "#0369a1" },
    76:  { name: "AARE", color: "#0ea5e9" },
    6:   { name: "VIERWALDSTÄTTERSEE", color: "#0284c7" },
    91:  { name: "VIERWALDSTÄTTERSEE", color: "#0284c7" },
    57:  { name: "VIERWALDSTÄTTERSEE", color: "#0284c7" },
    94:  { name: "VIERWALDSTÄTTERSEE", color: "#0284c7" },
    75:  { name: "VIERWALDSTÄTTERSEE", color: "#0284c7" },
    92:  { name: "URNERSEE", color: "#0284c7" },
    58:  { name: "SARNERSEE", color: "#0369a1" },
    54:  { name: "ZUGERSEE", color: "#0369a1" },
    86:  { name: "ZUGERSEE", color: "#0369a1" },
    3:   { name: "ZÜRICHSEE", color: "#0284c7" },
    28:  { name: "ZÜRICHSEE", color: "#0284c7" },
    41:  { name: "ZÜRICHSEE", color: "#0284c7" },
    83:  { name: "ZÜRICHSEE", color: "#0284c7" },
    40:  { name: "LIMMAT", color: "#0ea5e9" },
    42:  { name: "LIMMAT / SIHL", color: "#0ea5e9" },
    95:  { name: "KLÖNTALERSEE", color: "#0369a1" },
    102: { name: "SEEALPSEE", color: "#0891b2" },
    93:  { name: "TRÜBSEE", color: "#0891b2" },
    13:  { name: "LAC LÉMAN", color: "#0284c7" },
    107: { name: "LAC LÉMAN", color: "#0284c7" },
    52:  { name: "LAC LÉMAN", color: "#0284c7" },
    106: { name: "LAC LÉMAN", color: "#0284c7" },
    79:  { name: "LAC LÉMAN", color: "#0284c7" },
    77:  { name: "THUNERSEE", color: "#0369a1" },
    34:  { name: "BRIENZERSEE & THUNERSEE", color: "#0891b2" },
    80:  { name: "ST. MORITZERSEE", color: "#0891b2" },
    109: { name: "DAVOSERSEE", color: "#0284c7" },
    105: { name: "LAGO MAGGIORE", color: "#0284c7" },
    16:  { name: "LAGO DI LUGANO", color: "#0284c7" },
    17:  { name: "LAGO DI LUGANO", color: "#0284c7" },
    // SF Bay Area Waterfront Hubs (San Francisco Bay, Golden Gate Strait, SFO Runway 28L/28R & Shoreline!)
    132: { name: "GOLDEN GATE & SF BAY", color: "#0369a1", bridgeName: "🌉 GOLDEN GATE APPROACH" },
    134: { name: "SF BAY • BAY BRIDGE", color: "#0284c7", bridgeName: "🌉 I-80 BAY BRIDGE" },
    22:  { name: "SF BAY • SFO RWY 28L/28R", color: "#0284c7", bridgeName: "✈️ SFO BAY CAUSEWAY", isAirportRunway: true },
    137: { name: "SF BAY • SHORELINE", color: "#0891b2", bridgeName: "🌉 SHORELINE BRIDGE" }
  };

  // Authentic Named 3D Snow-Capped Swiss Mountain Massifs Framing Alpine & Lakeside Swiss Towns!
  const MOUNTAIN_BACKDROP_BY_ZONE = {
    34:  { style: "jungfrau",   label: "🏔️ EIGER • MÖNCH • JUNGFRAU", h: 315 },
    77:  { style: "jungfrau",   label: "🏔️ EIGER • NIESEN", h: 255 },
    78:  { style: "matterhorn", label: "🏔️ MATTERHORN 4,478m", h: 345 },
    7:   { style: "pilatus",    label: "🏔️ PILATUS 2,128m", h: 270 },
    6:   { style: "pilatus",    label: "🏔️ PILATUS • RIGI", h: 245 },
    58:  { style: "pilatus",    label: "🏔️ PILATUS • SARNEN", h: 240 },
    57:  { style: "pilatus",    label: "🏔️ STANSERHORN", h: 245 },
    101: { style: "santis",     label: "🏔️ SÄNTIS 2,502m", h: 285 },
    102: { style: "santis",     label: "🏔️ ALPSTEIN • EBENALP", h: 265 },
    63:  { style: "santis",     label: "🏔️ ALPSTEIN", h: 235 },
    62:  { style: "santis",     label: "🏔️ SÄNTIS PANORAMA", h: 225 },
    80:  { style: "alpine",     label: "🏔️ PIZ BERNINA 4,049m", h: 310 },
    109: { style: "alpine",     label: "🏔️ JAKOBSHORN • DAVOS", h: 275 },
    85:  { style: "alpine",     label: "🏔️ GOTTHARD • GEMSPSTOCK", h: 295 },
    93:  { style: "alpine",     label: "🏔️ TITLIS 3,238m", h: 305 },
    30:  { style: "alpine",     label: "🏔️ UETLIBERG 871m", h: 210 },
    70:  { style: "alpine",     label: "🏔️ HEIDILAND ALPS", h: 255 },
    65:  { style: "alpine",     label: "🏔️ CALANDA • GRAUBÜNDEN", h: 260 },
    110: { style: "alpine",     label: "🏔️ SIMPLON • WALLIS", h: 285 },
    53:  { style: "alpine",     label: "🏔️ VALAIS ALPS", h: 275 },
    68:  { style: "alpine",     label: "🏔️ VALAIS ALPS", h: 265 },
    75:  { style: "alpine",     label: "🏔️ FRONALPSTOCK • STOOS", h: 260 },
    92:  { style: "alpine",     label: "🏔️ URI ALPS", h: 255 },
    56:  { style: "alpine",     label: "🏔️ URI ALPS", h: 250 },
    55:  { style: "alpine",     label: "🏔️ GROSSER MYTHEN", h: 260 },
    73:  { style: "alpine",     label: "🏔️ RIGI KULM 1,797m", h: 245 },
    74:  { style: "alpine",     label: "🏔️ EINSIEDELN ALPS", h: 230 },
    64:  { style: "alpine",     label: "🏔️ GLÄRNISCH 2,914m", h: 270 },
    95:  { style: "alpine",     label: "🏔️ GLÄRNISCH • KLÖNTAL", h: 275 },
    84:  { style: "alpine",     label: "🏔️ MOLÉSON 2,002m", h: 245 },
    79:  { style: "alpine",     label: "🏔️ DENTS DU MIDI", h: 250 },
    16:  { style: "alpine",     label: "🏔️ MONTE SAN SALVATORE", h: 235 },
    17:  { style: "alpine",     label: "🏔️ MONTE BRÈ • LUGANO", h: 240 },
    105: { style: "alpine",     label: "🏔️ CARDADA • TICINO", h: 240 },
    81:  { style: "alpine",     label: "🏔️ TICINO ALPS", h: 245 },
    50:  { style: "jura",       label: "🌲 JURA RIDGE", h: 175 },
    108: { style: "jura",       label: "🌲 JURA RIDGE", h: 170 },
    67:  { style: "jura",       label: "🌲 JURA CREST", h: 185 },
    90:  { style: "jura",       label: "🌲 JURA CREST", h: 180 },
    // SF Bay Area Coastal Foothills & Ridges (Marin Headlands, Twin Peaks, San Bruno Mtn, Santa Cruz Mountains, Mt. Hamilton!)
    132: { style: "bay_hills",  label: "⛰️ MARIN HEADLANDS", h: 210 },
    22:  { style: "bay_hills",  label: "⛰️ SAN BRUNO MTN", h: 185 },
    135: { style: "bay_redwood",label: "🌲 SANTA CRUZ MTNS", h: 225 },
    136: { style: "bay_hills",  label: "⛰️ STANFORD FOOTHILLS", h: 195 },
    23:  { style: "bay_redwood",label: "🌲 BLACK MTN • CUPERTINO", h: 220 },
    139: { style: "bay_hills",  label: "⛰️ MOUNT HAMILTON", h: 205 }
  };

  // Real Natural Swiss Lakes occupying scenic countryside cells between waterfront cities on the 19x12 grid!
  const SWISS_COUNTRYSIDE_LAKES = {
    "2_8":  { name: "LAC LÉMAN", color: "#0284c7" },
    "3_5":  { name: "LAC DE NEUCHÂTEL", color: "#0369a1" },
    "6_6":  { name: "THUNERSEE", color: "#0369a1" },
    "14_0": { name: "BODENSEE", color: "#0284c7" },
    "15_0": { name: "BODENSEE", color: "#0284c7" },
    "11_8": { name: "VIERWALDSTÄTTERSEE", color: "#0284c7" },
    "13_6": { name: "ZÜRICHSEE", color: "#0284c7" }
  };

  // Real Geographic Pacific Ocean & San Francisco Bay Water Cells on the 9x8 SF Bay Area Open-World Map!
  const BAY_AREA_WATER_CELLS = {
    "0_0": { name: "PACIFIC OCEAN", color: "#0c4a6e" },
    "0_1": { name: "PACIFIC OCEAN", color: "#0c4a6e" },
    "0_2": { name: "PACIFIC OCEAN", color: "#0c4a6e" },
    "0_3": { name: "PACIFIC OCEAN", color: "#0c4a6e" },
    "2_0": { name: "GOLDEN GATE STRAIT", color: "#0369a1" },
    "3_0": { name: "NORTH SAN FRANCISCO BAY", color: "#0284c7" },
    "4_0": { name: "NORTH SAN FRANCISCO BAY", color: "#0284c7" },
    "3_1": { name: "SF BAY • I-80 BAY BRIDGE", color: "#0284c7" },
    "4_1": { name: "SF BAY • TREASURE ISLAND", color: "#0284c7" },
    "3_2": { name: "SAN FRANCISCO BAY", color: "#0284c7" },
    "4_2": { name: "SAN FRANCISCO BAY", color: "#0284c7" },
    "5_2": { name: "SAN FRANCISCO BAY", color: "#0284c7" },
    "3_3": { name: "SF BAY • CA-92 SAN MATEO", color: "#0284c7" },
    "4_3": { name: "SF BAY • CA-92 SAN MATEO", color: "#0284c7" },
    "5_3": { name: "SAN FRANCISCO BAY", color: "#0284c7" },
    "3_4": { name: "SAN FRANCISCO BAY", color: "#0284c7" },
    "4_4": { name: "SF BAY • CA-84 DUMBARTON", color: "#0891b2" },
    "5_4": { name: "SF BAY • CA-84 DUMBARTON", color: "#0891b2" },
    "4_5": { name: "SOUTH SAN FRANCISCO BAY", color: "#0891b2" },
    "5_5": { name: "SOUTH SAN FRANCISCO BAY", color: "#0891b2" }
  };

  let COUNTRYSIDE_LAKES = SWISS_COUNTRYSIDE_LAKES;

  function getDistrictWaterInfo(zone, dist) {
    if (dist && dist.subDistrict && Object.prototype.hasOwnProperty.call(dist.subDistrict, "water")) {
      return dist.subDistrict.water;
    }
    if (!zone) return null;
    if (WORLD_CITY_CONFIGS[zone.id]) return WORLD_CITY_CONFIGS[zone.id].water || null;
    if (WATERFRONT_BY_ZONE[zone.id]) return WATERFRONT_BY_ZONE[zone.id];
    if (zone.hasSwimmableLake) return { name: "SWISS LAKE", color: "#0284c7" };
    return null;
  }

  // Authentic Local Transit Agency Livery, Company Logo & Tariff Network per City (Switzerland + SF Bay Area + All 31 Global World Cities!)
  function getCityTransitAgency(zone) {
    const city = String((zone && zone.city) || "").toUpperCase();
    const zid = zone ? zone.id : -1;
    if (WORLD_CITY_CONFIGS[zid]) {
      const t = WORLD_CITY_CONFIGS[zid].transit;
      return {
        agency: t.agency,
        network: t.network,
        tramName: t.tramName || t.busName,
        tramCol: t.tramCol || t.busCol,
        tramDark: t.tramDark || t.busDark,
        tramUpper: t.tramUpper || t.busUpper,
        busName: t.busName,
        busCol: t.busCol,
        busDark: t.busDark,
        busUpper: t.busUpper,
        busStripe: t.busStripe || "#facc15"
      };
    }
    if (BAY_AREA_ZONE_IDS.has(zid)) {
      if (zid === 132 || zid === 133 || zid === 134) {
        return { agency: "MUNI", network: "SFMTA", tramName: "SF CABLE CAR / MUNI", tramCol: "#b91c1c", tramDark: "#7f1d1d", tramUpper: "#fef2f2", busName: "MUNI RAPID 14R", busCol: "#b91c1c", busDark: "#7f1d1d", busUpper: "#f8fafc", busStripe: "#facc15" };
      }
      if (zid === 22) {
        return { agency: "BART", network: "SFO", tramName: "SFO AIRTRAIN", tramCol: "#0284c7", tramDark: "#0c4a6e", tramUpper: "#f8fafc", busName: "SAMTRANS ECR", busCol: "#1d4ed8", busDark: "#1e3a8a", busUpper: "#f8fafc", busStripe: "#dc2626" };
      }
      if (zid === 137 || zid === 138 || zid === 139) {
        return { agency: "VTA", network: "SV", tramName: "VTA LIGHT RAIL", tramCol: "#0284c7", tramDark: "#0c4a6e", tramUpper: "#f0f9ff", busName: "GBUS / VTA 522", busCol: "#0284c7", busDark: "#0369a1", busUpper: "#f8fafc", busStripe: "#22c55e" };
      }
      return { agency: "Caltrain", network: "BAY", tramName: "CALTRAIN KISS", tramCol: "#dc2626", tramDark: "#991b1b", tramUpper: "#f8fafc", busName: "SAMTRANS / GBUS", busCol: "#1d4ed8", busDark: "#1e3a8a", busUpper: "#f8fafc", busStripe: "#facc15" };
    }
    if (city.includes("BASEL")) {
      return { agency: "BVB", network: "TNW", tramName: "BVB TRAM 8", tramCol: "#15803d", tramDark: "#14532d", tramUpper: "#dcfce7", busName: "BVB BUS 30", busCol: "#15803d", busDark: "#14532d", busUpper: "#dcfce7", busStripe: "#facc15" };
    }
    if (city.includes("BERN")) {
      return { agency: "BERNMOBIL", network: "LIBERO", tramName: "BERNMOBIL TRAM 9", tramCol: "#b91c1c", tramDark: "#7f1d1d", tramUpper: "#fef2f2", busName: "BERNMOBIL BUS 12", busCol: "#b91c1c", busDark: "#7f1d1d", busUpper: "#fee2e2", busStripe: "#facc15" };
    }
    if (city.includes("GENÈVE")) {
      return { agency: "tpg", network: "UNIRESO", tramName: "TPG TRAM 15", tramCol: "#ea580c", tramDark: "#9a3412", tramUpper: "#fff7ed", busName: "TPG BUS 5", busCol: "#ea580c", busDark: "#9a3412", busUpper: "#ffedd5", busStripe: "#ffffff" };
    }
    if (city.includes("LUZERN")) {
      return { agency: "VBL", network: "PASSEPARTOUT", tramName: "VBL BUS 1", tramCol: "#0284c7", tramDark: "#0369a1", tramUpper: "#f0f9ff", busName: "VBL TROLLEYBUS 1", busCol: "#0284c7", busDark: "#0369a1", busUpper: "#f8fafc", busStripe: "#38bdf8" };
    }
    if (city.includes("ZUG")) {
      return { agency: "ZVB", network: "ZUG", tramName: "ZVB BUS 601", tramCol: "#0369a1", tramDark: "#0c4a6e", tramUpper: "#f8fafc", busName: "ZVB BUS 601", busCol: "#0369a1", busDark: "#0c4a6e", busUpper: "#f8fafc", busStripe: "#38bdf8" };
    }
    if (city.includes("ST. GALLEN")) {
      return { agency: "VBSG", network: "OSTWIND", tramName: "VBSG BUS 1", tramCol: "#15803d", tramDark: "#166534", tramUpper: "#f8fafc", busName: "VBSG TROLLEYBUS 1", busCol: "#15803d", busDark: "#166534", busUpper: "#f0fdf4", busStripe: "#4ade80" };
    }
    if (city.includes("LAUSANNE")) {
      return { agency: "tl", network: "MOBILIS", tramName: "tl BUS 21", tramCol: "#0369a1", tramDark: "#1e3a8a", tramUpper: "#f8fafc", busName: "tl BUS 21", busCol: "#0369a1", busDark: "#1e3a8a", busUpper: "#f8fafc", busStripe: "#22c55e" };
    }
    if (city.includes("LUGANO")) {
      return { agency: "TPL", network: "ARCOBALENO", tramName: "TPL BUS 2", tramCol: "#eab308", tramDark: "#a16207", tramUpper: "#fef9c3", busName: "TPL BUS 2", busCol: "#0284c7", busDark: "#1e3a8a", busUpper: "#fef08a", busStripe: "#eab308" };
    }
    if (zid === 4 || zid === 31) {
      return { agency: "VBG", network: "ZVV", tramName: "VBZ / VBG TRAM 10", tramCol: "#0284c7", tramDark: "#0369a1", tramUpper: "#f8fafc", busName: "VBG GLATTALBUS 768", busCol: "#0284c7", busDark: "#0369a1", busUpper: "#f8fafc", busStripe: "#facc15" };
    }
    if (city.includes("ZÜRICH") || city.includes("ZURICH")) {
      return { agency: "VBZ", network: "ZVV", tramName: "VBZ TRAM 11", tramCol: "#005bbb", tramDark: "#003d82", tramUpper: "#f8fafc", busName: "VBZ BUS 31", busCol: "#005bbb", busDark: "#003d82", busUpper: "#f8fafc", busStripe: "#facc15" };
    }
    return { agency: "PostAuto", network: "CH", tramName: "POSTAUTO 140", tramCol: "#eab308", tramDark: "#a16207", tramUpper: "#fef08a", busName: "POSTAUTO 140", busCol: "#eab308", busDark: "#a16207", busUpper: "#fef08a", busStripe: "#dc2626" };
  }

  // Authentic Real-Life Swiss Street Names & Haltestelle Stop Names across All 91 Outdoor Swiss Districts!
  const STREET_NAMES_BY_ZONE = {
    0:   { ew: "Bahnhofquai", ns: "Bahnhofstrasse", stop: "Bahnhofplatz / HB" },
    1:   { ew: "Uraniastrasse", ns: "Bahnhofstrasse", stop: "Paradeplatz" },
    2:   { ew: "Europaallee", ns: "Brandschenkestr.", stop: "Sihlpost / Europaallee" },
    3:   { ew: "General-Guisan-Quai", ns: "Quaibrücke", stop: "Bürkliplatz" },
    4:   { ew: "Flughafenstrasse (Kloten)", ns: "Butzenbüelring (Kloten)", stop: "Zürich Flughafen • Kloten" },
    5:   { ew: "Rämistrasse", ns: "Tannenstrasse", stop: "ETH / Universitätsspital" },
    6:   { ew: "Pilatusstrasse", ns: "Seebrücke", stop: "Luzern Bahnhof" },
    7:   { ew: "Luzernerstrasse", ns: "Schlossweg", stop: "Kriens Zentrum Pilatus" },
    10:  { ew: "Centralbahnplatz", ns: "Aeschenvorstadt", stop: "Basel Bahnhof SBB" },
    11:  { ew: "Grenzacherstrasse", ns: "Wettsteinallee", stop: "Wettsteinplatz / Roche" },
    12:  { ew: "Flughafenstrasse", ns: "Avenue de Bâle", stop: "EuroAirport BSL" },
    13:  { ew: "Place de Cornavin", ns: "Rue du Mont-Blanc", stop: "Gare Cornavin" },
    14:  { ew: "Route de Meyrin", ns: "Espl. des Particules", stop: "CERN Meyrin" },
    15:  { ew: "Route de l'Aéroport", ns: "Voie-des-Traz", stop: "Genève-Aéroport" },
    16:  { ew: "Via Pretorio", ns: "Via Nassa", stop: "Lugano Stazione" },
    17:  { ew: "Riva Vincenzo Vela", ns: "Via Nassa", stop: "Lugano Centro" },
    18:  { ew: "Hardturmstrasse", ns: "Pfingstweidstr.", stop: "Bhf. Hardbrücke" },
    28:  { ew: "Stadelhoferplatz", ns: "Rämistrasse", stop: "Bhf. Stadelhofen" },
    29:  { ew: "Zürichbergstrasse", ns: "Dreiwiesenstr.", stop: "Zoo Zürich" },
    30:  { ew: "Uto-Kulm-Weg", ns: "Gratstrasse", stop: "Uetliberg Kulm" },
    31:  { ew: "Schaffhauserstr.", ns: "Hofwiesenstrasse", stop: "Bahnhof Oerlikon" },
    32:  { ew: "Badenerstrasse", ns: "Altstetterstrasse", stop: "Bahnhof Altstetten" },
    34:  { ew: "Höheweg", ns: "Bahnhofstrasse", stop: "Interlaken Ost" },
    40:  { ew: "Limmatquai", ns: "Münstergasse", stop: "Helmhaus / Grossmünster" },
    41:  { ew: "Falkenstrasse", ns: "Utoquai", stop: "Opernhaus / Bellevue" },
    42:  { ew: "Museumstrasse", ns: "Bahnhofbrücke", stop: "Bahnhofquai / Museum" },
    43:  { ew: "Wolfgang-Pauli-Str.", ns: "Emil-Klöti-Str.", stop: "ETH Hönggerberg" },
    44:  { ew: "Winterthurerstr.", ns: "Irchelstrasse", stop: "Universität Irchel" },
    45:  { ew: "Bahnhofplatz", ns: "Spitalgasse", stop: "Bern Bahnhof" },
    46:  { ew: "Bahnhofstrasse", ns: "Rathausgasse", stop: "Aarau Bahnhof" },
    47:  { ew: "Hauptgasse", ns: "Dornacherplatz", stop: "Solothurn HB" },
    48:  { ew: "Avenue de la Gare", ns: "Rue de Romont", stop: "Fribourg Gare" },
    49:  { ew: "Rathausstrasse", ns: "Bahnhofplatz", stop: "Liestal Bahnhof" },
    50:  { ew: "Avenue de la Gare", ns: "Rue du 23-Juin", stop: "Delémont Gare" },
    51:  { ew: "Place de la Gare", ns: "Rue du Seyon", stop: "Neuchâtel Gare" },
    52:  { ew: "Place de la Gare", ns: "Rue de Bourg", stop: "Lausanne-Flon" },
    53:  { ew: "Avenue de la Gare", ns: "Rue du Grand-Pont", stop: "Sion Gare" },
    54:  { ew: "Bahnhofplatz", ns: "Baarerstrasse", stop: "Zug Bahnhofplatz" },
    55:  { ew: "Hauptplatz", ns: "Herrengasse", stop: "Schwyz Zentrum" },
    56:  { ew: "Tellsgasse", ns: "Bahnhofstrasse", stop: "Altdorf Telldenkmal" },
    57:  { ew: "Dorfplatz", ns: "Stansstaderstr.", stop: "Stans Bahnhof" },
    58:  { ew: "Dorfplatz", ns: "Brünigstrasse", stop: "Sarnen Bahnhof" },
    59:  { ew: "Vordergasse", ns: "Bahnhofstrasse", stop: "Schaffhausen HB" },
    60:  { ew: "Zürcherstrasse", ns: "Bahnhofstrasse", stop: "Frauenfeld HB" },
    61:  { ew: "Bahnhofplatz", ns: "Multergasse", stop: "St. Gallen Bahnhof" },
    62:  { ew: "Obstmarkt", ns: "Bahnhofstrasse", stop: "Herisau Bahnhof" },
    63:  { ew: "Hauptgasse", ns: "Landsgemeindepl.", stop: "Appenzell Bahnhof" },
    64:  { ew: "Hauptstrasse", ns: "Bahnhofstrasse", stop: "Glarus Bahnhof" },
    65:  { ew: "Bahnhofstrasse", ns: "Poststrasse", stop: "Chur Postplatz" },
    66:  { ew: "Sihlwaldstrasse", ns: "Albisstrasse", stop: "Sihlwald Bhf." },
    70:  { ew: "Heididorfweg", ns: "Steigstrasse", stop: "Maienfeld / Heididorf" },
    73:  { ew: "Gotthardstrasse", ns: "Parkstrasse", stop: "Arth-Goldau Bhf." },
    74:  { ew: "Klosterplatz", ns: "Hauptstrasse", stop: "Einsiedeln Kloster" },
    76:  { ew: "Grosser Muristalden", ns: "Nydeggbrücke", stop: "Bern Bärenpark" },
    77:  { ew: "Bälliz", ns: "Obere Hauptgasse", stop: "Thun Bahnhof" },
    78:  { ew: "Bahnhofstrasse", ns: "Kirchplatz", stop: "Zermatt Bahnhof" },
    79:  { ew: "Grand-Rue", ns: "Av. Claude-Nobs", stop: "Montreux Gare" },
    80:  { ew: "Via Serlas", ns: "Via Maistra", stop: "St. Moritz Schulhauspl." },
    81:  { ew: "Viale Stazione", ns: "Piazza Collegiata", stop: "Bellinzona Stazione" },
    82:  { ew: "Rheinfallquai", ns: "Schloss Laufen", stop: "Neuhausen Rheinfall" },
    83:  { ew: "Fischmarktplatz", ns: "Hauptplatz", stop: "Rapperswil Bhf." },
    85:  { ew: "Gotthardstrasse", ns: "Oberdorfstrasse", stop: "Andermatt Bahnhof" },
    86:  { ew: "Dorfstrasse", ns: "Zugerstrasse", stop: "Baar Bahnhof" },
    87:  { ew: "Klosterhof", ns: "Gallusstrasse", stop: "Stiftsbezirk" },
    91:  { ew: "Lidostrasse", ns: "Haldenstrasse", stop: "Verkehrshaus" },
    98:  { ew: "Münsterplatz", ns: "Freie Strasse", stop: "Basel Marktplatz" },
    105: { ew: "Piazza Grande", ns: "Via Ramogna", stop: "Locarno Stazione" },
    106: { ew: "Quai d'Ouchy", ns: "Place Navigation", stop: "Ouchy-Olympique" },
    107: { ew: "Quai Gustave-Ador", ns: "Quai du Mont-Blanc", stop: "Jet d'Eau / Rive" },
    109: { ew: "Promenade", ns: "Talstrasse", stop: "Davos Platz" },
    110: { ew: "Bahnhofstrasse", ns: "Sebastiansplatz", stop: "Brig Bahnhofplatz" },
    // Authentic Real-Life SF Bay Area & Silicon Valley Street Names & Transit Stations!
    22:  { ew: "SFO Airport Blvd", ns: "US-101 Bayshore", stop: "SFO Int'l Terminal / BART" },
    23:  { ew: "One Apple Park Way", ns: "N Tantau Ave", stop: "Cupertino / Apple Park" },
    132: { ew: "The Embarcadero", ns: "Market St", stop: "Embarcadero BART / Ferry" },
    133: { ew: "16th Street", ns: "Mission St", stop: "16th St Mission BART" },
    134: { ew: "Townsend St", ns: "4th & King St", stop: "SF 4th & King Caltrain" },
    135: { ew: "Sand Hill Rd", ns: "Santa Cruz Ave", stop: "Sand Hill Rd / a16z" },
    136: { ew: "University Ave", ns: "El Camino Real", stop: "Palo Alto Caltrain" },
    137: { ew: "Amphitheatre Pkwy", ns: "Shoreline Blvd", stop: "Mountain View / Google" },
    138: { ew: "San Tomas Expy", ns: "El Camino Real", stop: "Santa Clara / GPU Forge" },
    139: { ew: "W Santa Clara St", ns: "Airport Blvd", stop: "San Jose Diridon / SJC" }
  };

  function getDistrictStreetNames(zone, dist) {
    if (dist && dist.subDistrict && dist.subDistrict.streets) {
      return dist.subDistrict.streets;
    }
    if (!zone) return { ew: "Hauptstrasse", ns: "Bahnhofstrasse", stop: "Haltestelle" };
    if (WORLD_CITY_CONFIGS[zone.id]) return WORLD_CITY_CONFIGS[zone.id].streets;
    if (STREET_NAMES_BY_ZONE[zone.id]) return STREET_NAMES_BY_ZONE[zone.id];
    const lang = String(zone.voiceLang || "de-CH").toLowerCase();
    const shortCity = String(zone.shortName || zone.city || "Dorf").split("•")[0].trim().slice(0, 18);
    if (lang.startsWith("fr")) {
      return { ew: "Avenue de la Gare", ns: "Grand-Rue", stop: `${shortCity} Gare` };
    }
    if (lang.startsWith("it")) {
      return { ew: "Viale Stazione", ns: "Via Centrale", stop: `${shortCity} Centro` };
    }
    return { ew: "Hauptstrasse", ns: "Bahnhofstrasse", stop: `${shortCity} Zentrum` };
  }

  // Authentic Traffic Light Signal Controller:
  // - Switzerland: 4-Phase (Rot -> Rot-Gelb -> Grün -> Gelb -> Rot, 12s cycle)
  // - California / SF Bay Area: 3-Phase (Red -> Green -> Yellow -> Red, NO European Red+Amber!)
  function getSwissTrafficLightState(time, col = 0, row = 0) {
    const cycleMs = 12000;
    const offset = ((col || 0) * 1700 + (row || 0) * 1300) % cycleMs;
    const t = ((((time || 0) + offset) % cycleMs) + cycleMs) % cycleMs / 1000;
    const wc = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
    // 4-phase Red+Amber (Rot-Gelb) is used in Switzerland, Germany, Austria, UK & Nordics; 3-phase Red->Green is used in US, Canada, China, Japan, Korea, Singapore, Australia, France, Italy, Spain!
    const useThreePhase =
      ACTIVE_REGION_ID === "bay_area" ||
      Boolean(wc && ["us", "ca", "cn", "jp", "kr", "sg", "au", "nz", "ae", "fr", "it", "es", "pt", "nl", "be", "lu", "ie"].includes(wc.regionTheme));
    if (t < 4.4)  return { ew: "green",     ns: "red",       pedEW: "red",   pedNS: "green" };
    if (t < 5.2)  return { ew: "amber",     ns: "red",       pedEW: "red",   pedNS: "red" };
    if (t < 5.65) return { ew: "red",       ns: "red",       pedEW: "red",   pedNS: "red" };
    if (t < 6.2)  return { ew: "red",       ns: useThreePhase ? "red" : "red_amber", pedEW: "red",   pedNS: "red" };
    if (t < 10.4) return { ew: "red",       ns: "green",     pedEW: "green", pedNS: "red" };
    if (t < 11.2) return { ew: "red",       ns: "amber",     pedEW: "red",   pedNS: "red" };
    if (t < 11.55)return { ew: "red",       ns: "red",       pedEW: "red",   pedNS: "red" };
    return               { ew: useThreePhase ? "red" : "red_amber", ns: "red", pedEW: "red", pedNS: "red" };
  }

  // Strictly enforces Swiss boarding rule: NOBODY hops onto a moving tram/bus in the middle of the street!
  // Trams & Buses can ONLY be boarded when stopped at a proper Swiss Haltestelle station (atStationStop && waitTimer > 0).
  // SBB heavy-rail trains ALWAYS board inside station buildings only; Taxis can be hailed on the street.
  function isVehicleAtStationStop(tr) {
    if (!tr || tr.kind === "train") return false;
    if (tr.kind === "car") return true;
    return Boolean(tr.atStationStop && (tr.waitTimer || 0) > 0);
  }

  // === SF BAY AREA & SILICON VALLEY UNIFIED OPEN-WORLD MAP (9x8 Real Geographic Bay Area Grid: 11,520 x 8,320!) ===
  // Pacific Ocean (col 0) | SF Peninsula & Foothills I-280 (col 1) | US-101 Bayshore & SFO / Caltrain Spine (col 2..3) | SF Bay (col 3..5) | South Bay / San Jose (col 4, row 7)!
  const BAY_AREA_GRID = [
    // Row 1: San Francisco Peninsula Tip (Golden Gate / Embarcadero -> SoMa / YC / 4th & King Caltrain / Bay Bridge!)
    { col: 1, row: 1, zoneId: 132, code: "SF-GG",  major: true },
    { col: 2, row: 1, zoneId: 134, code: "SOMA",   major: true },
    // Row 2: Central / South SF along US-101 & BART (Mission & Dogpatch Frontier AI Labs / Cerebral Valley!)
    { col: 2, row: 2, zoneId: 133, code: "AI-SF" },
    // Row 3: San Francisco Int'l Airport (SFO) on SF Bay & US-101 Bayshore (BART + Millbrae Caltrain!)
    { col: 2, row: 3, zoneId: 22,  code: "SFO",    isAirport: true, major: true },
    // Row 5: Mid-Peninsula & North Silicon Valley (Sand Hill Rd a16z along I-280 -> Palo Alto / Stanford -> Mountain View Googleplex!)
    { col: 1, row: 5, zoneId: 135, code: "a16z" },
    { col: 2, row: 5, zoneId: 136, code: "PA/STF", major: true },
    { col: 3, row: 5, zoneId: 137, code: "MTV",    major: true },
    // Row 6: Heart of Silicon Valley (Cupertino Apple Park Ring along I-280/CA-85 -> Santa Clara NVIDIA GPU Forge along US-101!)
    { col: 2, row: 6, zoneId: 23,  code: "CUP",    major: true },
    { col: 3, row: 6, zoneId: 138, code: "NVDA" },
    // Row 7: South Bay Hub (San Jose Diridon Caltrain/BART/VTA & Mineta SJC Int'l Airport!)
    { col: 4, row: 7, zoneId: 139, code: "SJC",    isAirport: true, major: true }
  ];

  // 100% Connected Real Geographic SF Bay Area Highway, Caltrain & BART Corridors
  const BAY_AREA_CORRIDOR_LINKS = [
    // San Francisco Metro & US-101 Bayshore / BART / Caltrain Spine
    [132, 134], [134, 133], [133, 22], [22, 136],
    // Scenic Interstate 280 Junipero Serra Foothill Corridor (SF -> Redwood Foothills -> Menlo Park Sand Hill Rd -> Cupertino -> San Jose)
    [132, 135], [135, 136], [135, 23], [136, 23],
    // Silicon Valley US-101, CA-85, El Camino Real & Caltrain / VTA Grid
    [136, 137], [137, 23], [137, 138], [23, 138], [138, 139], [23, 139]
  ];

  // Real California / SF Bay Area Freeway Network (US-101 Bayshore, I-280 Junipero Serra, CA-85!)
  const BAY_AREA_HIGHWAYS = [
    {
      code: "US 101",
      shortCode: "101",
      shieldType: "us",
      usStyle: true,
      name: "US-101 BAYSHORE FREEWAY (SF – SFO – PALO ALTO – MOUNTAIN VIEW – SAN JOSE)",
      destEW: "PALO ALTO ◄ US 101 ► MOUNTAIN VIEW • SAN JOSE",
      destNS: "SAN FRANCISCO ◄ US 101 ► SFO • SILICON VALLEY",
      speedKmh: 105,
      speedMph: 65,
      badgeHubIdx: 3, // SFO -> Palo Alto Peninsula Bayshore!
      zones: [132, 134, 133, 22, 136, 137, 138, 139]
    },
    {
      code: "I-280",
      shortCode: "280",
      shieldType: "interstate",
      usStyle: true,
      name: "INTERSTATE 280 (JUNIPERO SERRA FWY • SF – SAND HILL RD – CUPERTINO – SAN JOSE)",
      destEW: "CUPERTINO ◄ I-280 ► SAN JOSE",
      destNS: "SAN FRANCISCO ◄ I-280 ► SAND HILL RD • CUPERTINO",
      speedKmh: 105,
      speedMph: 65,
      badgeHubIdx: 1, // Scenic Redwood Foothills beside Sand Hill Rd!
      zones: [132, 135, 23, 139]
    },
    {
      code: "CA 85",
      shortCode: "85",
      shieldType: "ca",
      usStyle: true,
      name: "CA-85 SILICON VALLEY FREEWAY (MOUNTAIN VIEW – CUPERTINO – SAN JOSE)",
      destEW: "CUPERTINO ◄ CA 85 ► MOUNTAIN VIEW",
      destNS: "MOUNTAIN VIEW ◄ CA 85 ► CUPERTINO • SAN JOSE",
      speedKmh: 105,
      speedMph: 65,
      badgeHubIdx: 1,
      zones: [137, 23, 139]
    }
  ];

  // Real Swiss National Autobahn Motorway Network (Nationalstrassen: A1, A2, A3, A4, A8, A9, A13!)
  const SWISS_HIGHWAYS = [
    {
      code: "A1",
      name: "AUTOBAHN A1 (GENÈVE – BERN – ZÜRICH – ST. GALLEN)",
      destEW: "GENÈVE ◄ A1 ► BERN • ZÜRICH • ST. GALLEN",
      destNS: "LAUSANNE ◄ A1 ► BERN • ZÜRICH",
      speedKmh: 120,
      badgeHubIdx: 6, // Bern / Mittelland midpoint on minimap
      zones: [15, 13, 52, 51, 89, 96, 45, 47, 97, 46, 104, 32, 0, 31, 4, 60, 103, 88, 61]
    },
    {
      code: "A2",
      name: "AUTOBAHN A2 (BASEL – LUZERN – GOTTHARD – LUGANO)",
      destEW: "BASEL ◄ A2 ► GOTTHARD",
      destNS: "BASEL ◄ A2 GOTTHARD ► LUZERN • LUGANO",
      speedKmh: 120,
      badgeHubIdx: 5, // Luzern / Gotthard North
      zones: [12, 10, 49, 97, 6, 57, 94, 75, 92, 56, 85, 81, 16]
    },
    {
      code: "A3",
      name: "AUTOBAHN A3 (BASEL – ZÜRICH – WALENSEE – SARGANS)",
      destEW: "BASEL ◄ A3 ► ZÜRICH • WALENSEE",
      destNS: "ZÜRICH ◄ A3 ► GLARUS • SARGANS",
      speedKmh: 120,
      badgeHubIdx: 7, // Glarus / Walensee
      zones: [10, 49, 104, 32, 0, 3, 83, 64, 70]
    },
    {
      code: "A4",
      name: "AUTOBAHN A4 (SCHAFFHAUSEN – ZÜRICH – ZUG – BRUNNEN)",
      destEW: "ZÜRICH ◄ A4 ► ZUG • SCHWYZ",
      destNS: "SCHAFFHAUSEN ◄ A4 ► ZÜRICH • ZUG",
      speedKmh: 120,
      badgeHubIdx: 1, // Schaffhausen / Rheinfall North
      zones: [59, 82, 4, 31, 0, 86, 54, 73, 55, 75]
    },
    {
      code: "A8",
      name: "AUTOBAHN A8 (LUZERN – BRÜNIG – INTERLAKEN – THUN)",
      destEW: "THUN ◄ A8 ► INTERLAKEN • LUZERN",
      destNS: "LUZERN ◄ A8 ► BRÜNIG • INTERLAKEN",
      speedKmh: 100,
      badgeHubIdx: 2, // Interlaken
      zones: [6, 58, 34, 77]
    },
    {
      code: "A9",
      name: "AUTOROUTE A9 (LAUSANNE – MONTREUX – SION – BRIG)",
      destEW: "LAUSANNE ◄ A9 ► MONTREUX • SION • BRIG",
      destNS: "LAUSANNE ◄ A9 ► VALAIS",
      speedKmh: 120,
      badgeHubIdx: 3, // Sion / Rhône Valley
      zones: [52, 106, 79, 53, 68, 110]
    },
    {
      code: "A13",
      name: "AUTOBAHN A13 (ST. GALLEN – CHUR – SAN BERNARDINO – BELLINZONA)",
      destEW: "CHUR ◄ A13 ► SAN BERNARDINO • TI",
      destNS: "ST. GALLEN ◄ A13 ► CHUR • BELLINZONA",
      speedKmh: 100,
      badgeHubIdx: 3, // Chur / Graubünden
      zones: [61, 87, 70, 65, 81]
    }
  ];

  // Multi-Region Open-World Builder (Builds Switzerland 19x12 AND SF Bay Area 9x8 identically with ZERO code duplication!)
  function buildWorldRegion(cfg) {
    const districtByZone = {};
    const districtByCell = {};
    const allDistricts = [];
    cfg.grid.forEach((d) => {
      const rec = {
        ...d,
        region: cfg.id,
        ox: d.col * TILE_W,
        oz: d.row * TILE_H,
        cx: d.col * TILE_W + 640,
        cz: d.row * TILE_H + 516
      };
      districtByZone[d.zoneId] = rec;
      districtByCell[`${d.col}_${d.row}`] = rec;
      allDistricts.push(rec);
    });

    const corridorAdj = {};
    const cellEwRoad = {};
    const cellNsRoad = {};
    const cellHighwayEw = {};
    const cellHighwayNs = {};
    const zoneHighways = {};

    const markCorridorSpan = (dA, dB) => {
      const cMin = Math.min(dA.col, dB.col);
      const cMax = Math.max(dA.col, dB.col);
      const rMin = Math.min(dA.row, dB.row);
      const rMax = Math.max(dA.row, dB.row);
      if (cMin !== cMax) {
        for (let c = cMin; c <= cMax; c++) {
          cellEwRoad[`${c}_${dA.row}`] = true;
          cellEwRoad[`${c}_${dB.row}`] = true;
        }
      }
      if (rMin !== rMax) {
        for (let r = rMin; r <= rMax; r++) {
          cellNsRoad[`${dB.col}_${r}`] = true;
          cellNsRoad[`${dA.col}_${r}`] = true;
        }
      }
    };

    for (const [za, zb] of cfg.corridorLinks) {
      const dA = districtByZone[za];
      const dB = districtByZone[zb];
      if (!dA || !dB) continue;
      if (!corridorAdj[za]) corridorAdj[za] = [];
      if (!corridorAdj[zb]) corridorAdj[zb] = [];
      if (!corridorAdj[za].includes(zb)) corridorAdj[za].push(zb);
      if (!corridorAdj[zb].includes(za)) corridorAdj[zb].push(za);
      markCorridorSpan(dA, dB);
    }

    for (const hw of cfg.highways) {
      for (let i = 0; i < hw.zones.length; i++) {
        const zid = hw.zones[i];
        if (!zoneHighways[zid]) zoneHighways[zid] = [];
        if (!zoneHighways[zid].some((h) => h.code === hw.code)) zoneHighways[zid].push(hw);
        if (i === 0) continue;
        const dA = districtByZone[hw.zones[i - 1]];
        const dB = districtByZone[zid];
        if (!dA || !dB) continue;
        const cMin = Math.min(dA.col, dB.col);
        const cMax = Math.max(dA.col, dB.col);
        const rMin = Math.min(dA.row, dB.row);
        const rMax = Math.max(dA.row, dB.row);
        if (cMin !== cMax) {
          for (let c = cMin; c <= cMax; c++) {
            const kA = `${c}_${dA.row}`;
            const kB = `${c}_${dB.row}`;
            cellEwRoad[kA] = true;
            cellEwRoad[kB] = true;
            if (!cellHighwayEw[kA]) cellHighwayEw[kA] = hw;
            if (!cellHighwayEw[kB]) cellHighwayEw[kB] = hw;
          }
        }
        if (rMin !== rMax) {
          for (let r = rMin; r <= rMax; r++) {
            const kA = `${dA.col}_${r}`;
            const kB = `${dB.col}_${r}`;
            cellNsRoad[kA] = true;
            cellNsRoad[kB] = true;
            if (!cellHighwayNs[kA]) cellHighwayNs[kA] = hw;
            if (!cellHighwayNs[kB]) cellHighwayNs[kB] = hw;
          }
        }
      }
    }

    return {
      id: cfg.id,
      cols: cfg.cols,
      rows: cfg.rows,
      worldW: cfg.cols * TILE_W,
      worldH: cfg.rows * TILE_H,
      grid: cfg.grid,
      corridorLinks: cfg.corridorLinks,
      highways: cfg.highways,
      countrysideLakes: cfg.countrysideLakes,
      hasRoundabouts: Boolean(cfg.hasRoundabouts),
      districtByZone,
      districtByCell,
      allDistricts,
      corridorAdj,
      cellEwRoad,
      cellNsRoad,
      cellHighwayEw,
      cellHighwayNs,
      zoneHighways
    };
  }

  const SWISS_WORLD = buildWorldRegion({
    id: "switzerland",
    cols: SWISS_GRID_COLS,
    rows: SWISS_GRID_ROWS,
    grid: OPEN_WORLD_GRID,
    corridorLinks: SWISS_CORRIDOR_LINKS,
    highways: SWISS_HIGHWAYS,
    countrysideLakes: SWISS_COUNTRYSIDE_LAKES,
    hasRoundabouts: true
  });

  const BAY_AREA_WORLD = buildWorldRegion({
    id: "bay_area",
    cols: BAY_GRID_COLS,
    rows: BAY_GRID_ROWS,
    grid: BAY_AREA_GRID,
    corridorLinks: BAY_AREA_CORRIDOR_LINKS,
    highways: BAY_AREA_HIGHWAYS,
    countrysideLakes: BAY_AREA_WATER_CELLS,
    hasRoundabouts: false
  });

  // Add real 3D SF Bay Bridge (I-80), San Mateo Bridge (CA-92) & Dumbarton Bridge (CA-84) spans across SF Bay water cells!
  BAY_AREA_WORLD.cellEwRoad["3_1"] = true;
  BAY_AREA_WORLD.cellEwRoad["4_1"] = true;
  BAY_AREA_WORLD.cellHighwayEw["3_1"] = { code: "I-80", shortCode: "80", shieldType: "interstate", usStyle: true, name: "I-80 BAY BRIDGE (SF – OAKLAND)", destEW: "SAN FRANCISCO ◄ I-80 BAY BRIDGE ► OAKLAND", speedKmh: 105, speedMph: 65 };
  BAY_AREA_WORLD.cellHighwayEw["4_1"] = BAY_AREA_WORLD.cellHighwayEw["3_1"];
  BAY_AREA_WORLD.cellEwRoad["3_3"] = true;
  BAY_AREA_WORLD.cellEwRoad["4_3"] = true;
  BAY_AREA_WORLD.cellHighwayEw["3_3"] = { code: "CA 92", shortCode: "92", shieldType: "ca", usStyle: true, name: "CA-92 SAN MATEO–HAYWARD BRIDGE", destEW: "SAN MATEO ◄ CA 92 BRIDGE ► HAYWARD", speedKmh: 105, speedMph: 65 };
  BAY_AREA_WORLD.cellHighwayEw["4_3"] = BAY_AREA_WORLD.cellHighwayEw["3_3"];
  BAY_AREA_WORLD.cellEwRoad["3_4"] = true;
  BAY_AREA_WORLD.cellEwRoad["4_4"] = true;
  BAY_AREA_WORLD.cellEwRoad["5_4"] = true;
  BAY_AREA_WORLD.cellHighwayEw["3_4"] = { code: "CA 84", shortCode: "84", shieldType: "ca", usStyle: true, name: "CA-84 DUMBARTON BRIDGE", destEW: "MENLO PARK ◄ CA 84 DUMBARTON ► FREMONT", speedKmh: 105, speedMph: 65 };
  BAY_AREA_WORLD.cellHighwayEw["4_4"] = BAY_AREA_WORLD.cellHighwayEw["3_4"];
  BAY_AREA_WORLD.cellHighwayEw["5_4"] = BAY_AREA_WORLD.cellHighwayEw["3_4"];

  // =========================================================================
  // REAL-GEOGRAPHY MULTI-STATION WORLD CITY ATLAS (ALL 30 NON-SHANGHAI WORLD CITIES!)
  // Every city runs on a true-geography 7x5 walkable metropolitan grid (8,960 x 5,200)
  // with 7-8 authentic local stations/districts at true compass positions, real metro/rail
  // lines, separated Airport Terminal vs. Airport Express / Metro Transfer Entrance,
  // and true city-shape coastline/fjord/river/island/ring silhouettes on the minimap!
  // =========================================================================
  const WORLD_CITY_ATLAS = {
    117: { // OSLO — Oslofjord (South), Bygdøy Peninsula (SW), Akerselva River, Holmenkollen Ridge (NW), OSL Gardermoen (NE)
      transitTitle: "🇳🇴 OSLO T-BANE & FLYTOGET", transitAgency: "RUTER T1–T5 • FLYTOGET • TRIKK 12", transitColor: "#0284c7",
      waterCells: ["2_4", "3_4", "4_4"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "RING 3" },
      arterials: [{ ew: [0, 6, 2] }, { ns: [3, 0, 3] }, { ew: [3, 6, 0] }],
      districts: [
        { id: "oslo_s", col: 3, row: 2, code: "OSLO S", isPrimary: true, shortLabel: "OSLO S", enName: "OSLO SENTRALSTASJON • SENTRUM", streets: { ew: "Karl Johans gate", ns: "Jernbanetorget", stop: "Oslo S (T1–T5 / Flytoget)" }, stationLabel: "OSLO S • T-BANE 1–5", metroLines: ["FLY", "T1", "T2", "T3", "T4", "T5", "TR12"], water: null },
        { id: "bjorvika", col: 4, row: 3, code: "OPERA", shortLabel: "BJØRVIKA OPERA", enName: "BJØRVIKA • OSLO OPERA HOUSE", streets: { ew: "Dronning Eufemias", ns: "Operagata", stop: "Bjørvika / Operaen" }, stationLabel: "BJØRVIKA • OPERAEN", metroLines: ["TR12", "T1", "T4"], water: { name: "OSLOFJORD", color: "#0369a1", bridgeName: "🌉 BJØRVIKA FOOTBRIDGE" } },
        { id: "nationaltheatret", col: 2, row: 2, code: "NAT", shortLabel: "NATIONALTHEATRET", enName: "ROYAL PALACE • KARL JOHANS GATE", streets: { ew: "Karl Johans gate", ns: "Stortingsgata", stop: "Nationaltheatret (T1–T5)" }, stationLabel: "NATIONALTHEATRET • T1–T5", metroLines: ["FLY", "T1", "T2", "T3", "T4", "T5"], water: null },
        { id: "aker_brygge", col: 2, row: 3, code: "AKER", shortLabel: "AKER BRYGGE", enName: "AKER BRYGGE • TJUVHOLMEN FJORD", streets: { ew: "Bryggegata", ns: "Stranden", stop: "Aker Brygge Trikk 12" }, stationLabel: "AKER BRYGGE • TRIKK 12", metroLines: ["TR12", "T1"], water: { name: "OSLOFJORD • PIPERVIKA", color: "#0369a1", bridgeName: "🌉 AKER BRYGGE PIER" } },
        { id: "majorstuen", col: 1, row: 2, code: "MAJ", shortLabel: "MAJORSTUEN", enName: "MAJORSTUEN • VIGELAND PARK", streets: { ew: "Bogstadveien", ns: "Kirkeveien", stop: "Majorstuen (T1–T5)" }, stationLabel: "MAJORSTUEN • VIGELAND", metroLines: ["T1", "T2", "T3", "T4", "T5", "TR12"], water: null },
        { id: "grunerlokka", col: 3, row: 1, code: "LØKKA", shortLabel: "GRÜNERLØKKA", enName: "GRÜNERLØKKA • AKERSELVA", streets: { ew: "Thorvald Meyers gt.", ns: "Markveien", stop: "Olaf Ryes plass / Carl Berner" }, stationLabel: "GRÜNERLØKKA • TRIKK 12", metroLines: ["T5", "TR12"], water: null },
        { id: "holmenkollen", col: 1, row: 0, code: "HOLM", shortLabel: "HOLMENKOLLEN", enName: "HOLMENKOLLEN SKI JUMP • MARKA", streets: { ew: "Kongeveien", ns: "Holmenkollveien", stop: "Holmenkollen T1" }, stationLabel: "HOLMENKOLLEN • T-BANE 1", metroLines: ["T1"], water: null },
        { id: "osl_airport", col: 6, row: 0, code: "OSL", isAirport: true, shortLabel: "OSLO AIRPORT OSL", enName: "OSLO GARDERMOEN INT'L (OSL)", streets: { ew: "Edvard Munchs veg", ns: "E6 Gardermoen", stop: "Oslo Lufthavn OSL" }, stationLabel: "✈ OSLO LUFTHAVN (OSL) • FLIGHTS", expressBadge: "FLYTOGET", metroLines: ["FLY"], water: null }
      ],
      metroLines: [
        { code: "FLY", num: "FLY", name: "FLYTOGET AIRPORT EXPRESS 210 km/h", color: "#ea580c", isExpress: true, districts: ["nationaltheatret", "oslo_s", "osl_airport"] },
        { code: "T1", num: "T1", name: "T-BANE 1 FROGNERSETEREN–BERGKRISTALLEN", color: "#38bdf8", districts: ["holmenkollen", "majorstuen", "nationaltheatret", "oslo_s", "bjorvika"] },
        { code: "T2", num: "T2", name: "T-BANE 2 ØSTERÅS–ELLINGSRUDÅSEN", color: "#ea580c", districts: ["majorstuen", "nationaltheatret", "oslo_s"] },
        { code: "T3", num: "T3", name: "T-BANE 3 KOLSÅS–MORTENSRUD", color: "#7c3aed", districts: ["majorstuen", "nationaltheatret", "oslo_s"] },
        { code: "T4", num: "T4", name: "T-BANE 4 VESTLI–BERGKRISTALLEN (RING)", color: "#1d4ed8", districts: ["majorstuen", "nationaltheatret", "oslo_s", "bjorvika"] },
        { code: "T5", num: "T5", name: "T-BANE 5 SOGNSVANN–RINGEN–VESTLI", color: "#16a34a", districts: ["majorstuen", "nationaltheatret", "oslo_s", "grunerlokka"] },
        { code: "TR12", num: "12", name: "OSLO TRIKK 12 (MAJORSTUEN–AKER–OPERA)", color: "#0284c7", districts: ["majorstuen", "aker_brygge", "oslo_s", "bjorvika", "grunerlokka"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#234a34",
        lands: [
          [[0, 0], [1, 0], [1, 1], [0.76, 1], [0.69, 0.72], [0.60, 0.62], [0.54, 0.66], [0.46, 0.64], [0.36, 0.72], [0.27, 0.68], [0.22, 0.80], [0.14, 0.76], [0.18, 0.64], [0.08, 0.62], [0, 0.72]],
          [[0.44, 0.78], [0.52, 0.77], [0.54, 0.84], [0.46, 0.85]]
        ],
        rivers: [{ pts: [[0.50, 0.04], [0.49, 0.28], [0.52, 0.48], [0.56, 0.64]], w: 2.2 }],
        rings: [{ c0: 1, c1: 5, r0: 1, r1: 3, col: "#22c55e", label: "RING 3" }],
        waterLabels: [{ text: "OSLOFJORD", u: 0.48, v: 0.92 }, { text: "BYGDØY", u: 0.17, v: 0.73 }]
      }
    },
    124: { // BEIJING — Square 2nd/3rd/4th Rings, Chang'an Ave, Central Axis, Capital Airport PEK NE
      transitTitle: "🇨🇳 BEIJING SUBWAY 北京地铁全网", transitAgency: "地铁1–19号线 • 昌平/亦庄 • 首都/大兴机场线", transitColor: "#b91c1c",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "三环 3RD RING" },
      arterials: [{ ew: [0, 6, 2] }, { ns: [3, 0, 4] }, { ew: [3, 6, 0] }],
      districts: [
        { id: "tiananmen", col: 3, row: 2, code: "天安门", isPrimary: true, shortLabel: "天安门 TIANANMEN", enName: "TIANANMEN • WANGFUJING", streets: { ew: "长安街 Chang'an Ave", ns: "王府井 Wangfujing", stop: "天安门东 • 地铁1/2/5/6/8号线" }, stationLabel: "天安门 • 1/2/5/6/8号线", metroLines: ["L1", "L2", "L5", "L6", "L8"], water: null },
        { id: "guomao", col: 5, row: 2, code: "国贸", shortLabel: "国贸 CBD", enName: "GUOMAO CBD • CHINA ZUN", streets: { ew: "建国门外大街", ns: "东三环中路", stop: "国贸站 (1/6/10/14/17号线)" }, stationLabel: "国贸 CBD • 1/3/10/14/17号线", metroLines: ["AEX", "L1", "L3", "L6", "L10", "L14", "L17", "YZ"], water: null },
        { id: "xidan", col: 2, row: 2, code: "西单", shortLabel: "西单金融街", enName: "XIDAN • FINANCIAL STREET", streets: { ew: "西长安街", ns: "西单北大街", stop: "西单站 (1/2/4/7/9/11/19号线)" }, stationLabel: "西单 • 1/2/4/7/9/19号线", metroLines: ["L1", "L2", "L4", "L7", "L9", "L11", "L19"], water: null },
        { id: "zhongguancun", col: 1, row: 1, code: "中关村", shortLabel: "中关村 ZGC", enName: "ZHONGGUANCUN • TSINGHUA / PKU", streets: { ew: "北四环西路", ns: "中关村大街", stop: "中关村站 (4/10/12/13/16/昌平)" }, stationLabel: "中关村 • 4/10/12/13/16号线", metroLines: ["L4", "L9", "L10", "L12", "L13", "L16", "CP"], water: null },
        { id: "olympic", col: 3, row: 0, code: "鸟巢", shortLabel: "奥林匹克公园", enName: "OLYMPIC PARK • BIRD'S NEST", streets: { ew: "北辰东路", ns: "中轴北路", stop: "奥林匹克公园站 (5/8/10/12/15/17)" }, stationLabel: "鸟巢 • 8/10/15/17/昌平线", metroLines: ["L5", "L8", "L10", "L12", "L13", "L15", "L17", "CP"], water: null },
        { id: "tiantan", col: 3, row: 4, code: "天坛", shortLabel: "天坛 TEMPLE", enName: "TEMPLE OF HEAVEN • SOUTH AXIS", streets: { ew: "天坛东路", ns: "前门大街", stop: "天坛东门 (2/5/7/8/14/大兴)" }, stationLabel: "天坛 • 2/5/7/8/14/大兴线", metroLines: ["DAX", "L2", "L5", "L7", "L8", "L14", "L19", "YZ"], water: null },
        { id: "pek_airport", col: 6, row: 0, code: "PEK", isAirport: true, shortLabel: "首都机场 PEK", enName: "BEIJING CAPITAL INT'L (PEK)", streets: { ew: "机场高速", ns: "首都机场路", stop: "首都机场 T3" }, stationLabel: "✈ 北京首都国际机场 PEK • 国际航班", expressBadge: "首都机场线", metroLines: ["AEX", "L15"], water: null }
      ],
      metroLines: [
        { code: "AEX", num: "首都", name: "CAPITAL AIRPORT EXPRESS 首都机场线", color: "#a855f7", isExpress: true, districts: ["guomao", "tiananmen", "pek_airport"] },
        { code: "DAX", num: "大兴", name: "DAXING AIRPORT EXPRESS 大兴机场线", color: "#0284c7", isExpress: true, districts: ["tiantan", "xidan"] },
        { code: "L1", num: "1", name: "BEIJING LINE 1 / BATONG 地铁1号线八通线", color: "#b91c1c", districts: ["xidan", "tiananmen", "guomao"] },
        { code: "L2", num: "2", name: "BEIJING LINE 2 LOOP 地铁2号线(二环)", color: "#004b87", districts: ["xidan", "tiananmen", "tiantan"] },
        { code: "L3", num: "3", name: "BEIJING LINE 3 地铁3号线", color: "#f59e0b", districts: ["tiananmen", "guomao"] },
        { code: "L4", num: "4", name: "BEIJING LINE 4 / DAXING 地铁4号线(中关村)", color: "#008c95", districts: ["zhongguancun", "xidan"] },
        { code: "L5", num: "5", name: "BEIJING LINE 5 地铁5号线", color: "#aa0061", districts: ["olympic", "tiananmen", "tiantan"] },
        { code: "L6", num: "6", name: "BEIJING LINE 6 地铁6号线", color: "#d29700", districts: ["xidan", "tiananmen", "guomao"] },
        { code: "L7", num: "7", name: "BEIJING LINE 7 地铁7号线", color: "#ffc56e", districts: ["xidan", "tiantan"] },
        { code: "L8", num: "8", name: "BEIJING LINE 8 地铁8号线(中轴线)", color: "#009b77", districts: ["olympic", "tiananmen", "tiantan"] },
        { code: "L9", num: "9", name: "BEIJING LINE 9 地铁9号线", color: "#97d700", districts: ["zhongguancun", "xidan"] },
        { code: "L10", num: "10", name: "BEIJING LINE 10 LOOP 地铁10号线(三环)", color: "#0092bc", districts: ["zhongguancun", "olympic", "guomao"] },
        { code: "L11", num: "11", name: "BEIJING LINE 11 地铁11号线(首钢冬奥)", color: "#ff8674", districts: ["xidan"] },
        { code: "L12", num: "12", name: "BEIJING LINE 12 地铁12号线(北三环)", color: "#9c4f21", districts: ["zhongguancun", "olympic", "guomao"] },
        { code: "L13", num: "13", name: "BEIJING LINE 13 地铁13号线", color: "#f4da40", districts: ["zhongguancun", "olympic"] },
        { code: "L14", num: "14", name: "BEIJING LINE 14 地铁14号线", color: "#d592aa", districts: ["tiantan", "guomao"] },
        { code: "L15", num: "15", name: "BEIJING LINE 15 地铁15号线", color: "#653279", districts: ["olympic", "pek_airport"] },
        { code: "L16", num: "16", name: "BEIJING LINE 16 地铁16号线", color: "#6ba539", districts: ["zhongguancun", "xidan"] },
        { code: "L17", num: "17", name: "BEIJING LINE 17 地铁17号线", color: "#00a9a9", districts: ["olympic", "guomao"] },
        { code: "L19", num: "19", name: "BEIJING LINE 19 EXPRESS 地铁19号线", color: "#d6abc1", districts: ["xidan", "tiantan"] },
        { code: "CP", num: "昌平", name: "CHANGPING LINE 昌平线", color: "#e87722", districts: ["zhongguancun", "olympic"] },
        { code: "YZ", num: "亦庄", name: "YIZHUANG LINE 亦庄线", color: "#d0006f", districts: ["tiantan", "guomao"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#2b4731",
        lands: [],
        rivers: [{ pts: [[0.46, 0.34], [0.49, 0.42], [0.47, 0.50]], w: 3.0 }],
        rings: [
          { c0: 2, c1: 4, r0: 1.3, r1: 2.7, col: "#38bdf8", label: "二环", square: true },
          { c0: 1.4, c1: 4.8, r0: 0.7, r1: 3.3, col: "#f59e0b", label: "三环", square: true },
          { c0: 0.7, c1: 5.5, r0: 0.25, r1: 3.85, col: "#22c55e", label: "四环", square: true }
        ],
        waterLabels: [{ text: "长安街", u: 0.52, v: 0.56 }]
      }
    },
    125: { // HONG KONG — Victoria Harbour dividing Kowloon (N) & HK Island (S) + Lantau HKG Airport (W)
      transitTitle: "🇭🇰 HONG KONG MTR 港铁全线", transitAgency: "机场快线 • 港岛/荃湾/观塘/东铁/屯马/东涌/将军澳/南港岛", transitColor: "#0f766e",
      waterCells: ["1_2", "2_2", "3_2", "4_2", "5_2"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "RT 4" },
      arterials: [{ ew: [0, 6, 3] }, { ew: [0, 6, 1] }, { ns: [3, 0, 4] }],
      districts: [
        { id: "central", col: 3, row: 3, code: "中环", isPrimary: true, shortLabel: "中环 CENTRAL • 金钟", enName: "CENTRAL • ADMIRALTY • BOC TOWER", streets: { ew: "Des Voeux Rd 德辅道中", ns: "Queen's Rd 皇后大道中", stop: "Central / Admiralty 中环金钟" }, stationLabel: "中环/金钟 • 港岛/荃湾/东铁/南港岛", metroLines: ["AEL", "ISL", "TWL", "EAL", "TCL", "SIL", "TRM"], water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 CROSS-HARBOUR LINK" } },
        { id: "causeway", col: 5, row: 3, code: "铜锣湾", shortLabel: "铜锣湾 CWB • 北角", enName: "CAUSEWAY BAY • WAN CHAI • QUARRY BAY", streets: { ew: "Hennessy Rd 轩尼诗道", ns: "Percival St 波斯富街", stop: "Causeway Bay / North Point" }, stationLabel: "铜锣湾 • 港岛/将军澳/东铁/叮叮", metroLines: ["ISL", "TKL", "EAL", "KTL", "TRM"], water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 EASTERN HARBOUR" } },
        { id: "peak", col: 2, row: 4, code: "太平山", shortLabel: "太平山 PEAK • 南区", enName: "VICTORIA PEAK • OCEAN PARK SOUTH", streets: { ew: "Peak Rd 山顶道", ns: "Garden Rd 花园道", stop: "Peak Tram / Admiralty SIL" }, stationLabel: "太平山/南区 • 南港岛线 / 缆车", metroLines: ["SIL", "ISL"], water: null },
        { id: "tst", col: 3, row: 1, code: "尖沙咀", shortLabel: "尖沙咀 TST • 红磡", enName: "TSIM SHA TSUI • HUNG HOM PIER", streets: { ew: "Salisbury Rd 梳士巴利道", ns: "Nathan Rd 弥敦道", stop: "Tsim Sha Tsui / East TST" }, stationLabel: "尖沙咀/红磡 • 荃湾/屯马/东铁", metroLines: ["TWL", "TML", "EAL", "KTL"], water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 STAR FERRY PIER" } },
        { id: "mongkok", col: 3, row: 0, code: "旺角", shortLabel: "旺角 MONG KOK • 观塘", enName: "MONG KOK • KOWLOON TONG", streets: { ew: "Argyle St 亚皆老街", ns: "Nathan Rd 弥敦道", stop: "Mong Kok / Kowloon Tong" }, stationLabel: "旺角 • 荃湾/观塘/东铁/屯马", metroLines: ["TWL", "KTL", "EAL", "TML"], water: null },
        { id: "west_kowloon", col: 2, row: 1, code: "西九龙", shortLabel: "西九龙 W.KOWLOON", enName: "WEST KOWLOON HSR • ICC • AUSTIN", streets: { ew: "Austin Rd W 柯士甸道", ns: "Canton Rd 广东道", stop: "Kowloon / Austin 九龙站" }, stationLabel: "西九龙 • 机场快线/东涌/屯马", metroLines: ["AEL", "TCL", "TML", "DRL"], water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 WESTERN HARBOUR" } },
        { id: "hkg_airport", col: 0, row: 2, code: "HKG", isAirport: true, shortLabel: "香港机场 HKG • 大屿山", enName: "HONG KONG INT'L (HKG • LANTAU)", streets: { ew: "Airport Rd 机场路", ns: "Chek Lap Kok 赤鱲角", stop: "Airport / Sunny Bay 机场站" }, stationLabel: "✈ 香港国际机场 HKG • 国际航班", expressBadge: "机场快线 AEL", metroLines: ["AEL", "TCL", "DRL"], water: { name: "LANTAU CHANNEL", color: "#0284c7", bridgeName: "🌉 TSING MA BRIDGE 青马大桥" } }
      ],
      metroLines: [
        { code: "AEL", num: "机场", name: "MTR AIRPORT EXPRESS 机场快线", color: "#0f766e", isExpress: true, districts: ["hkg_airport", "west_kowloon", "central"] },
        { code: "ISL", num: "港岛", name: "MTR ISLAND LINE 港岛线", color: "#0075c2", districts: ["peak", "central", "causeway"] },
        { code: "TWL", num: "荃湾", name: "MTR TSUEN WAN LINE 荃湾线", color: "#e60012", districts: ["central", "tst", "mongkok"] },
        { code: "KTL", num: "观塘", name: "MTR KWUN TONG LINE 观塘线", color: "#00ab4e", districts: ["mongkok", "tst", "causeway"] },
        { code: "TCL", num: "东涌", name: "MTR TUNG CHUNG LINE 东涌线", color: "#f7943e", districts: ["hkg_airport", "west_kowloon", "central"] },
        { code: "EAL", num: "东铁", name: "MTR EAST RAIL LINE 东铁线(过海)", color: "#5eb7e8", districts: ["mongkok", "tst", "causeway", "central"] },
        { code: "TML", num: "屯马", name: "MTR TUEN MA LINE 屯马线", color: "#9a3b26", districts: ["west_kowloon", "tst", "mongkok"] },
        { code: "TKL", num: "将澳", name: "MTR TSEUNG KWAN O LINE 将军澳线", color: "#7d499d", districts: ["causeway", "central"] },
        { code: "SIL", num: "南港", name: "MTR SOUTH ISLAND LINE 南港岛线", color: "#b5bd00", districts: ["central", "peak"] },
        { code: "DRL", num: "迪士", name: "MTR DISNEYLAND RESORT LINE 迪士尼线", color: "#f173ac", districts: ["hkg_airport", "west_kowloon"] },
        { code: "TRM", num: "叮叮", name: "HK TRAMWAYS DING DING 叮叮车", color: "#15803d", districts: ["central", "causeway"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#265134",
        lands: [
          [[0.18, 0], [0.94, 0], [0.92, 0.34], [0.68, 0.38], [0.54, 0.42], [0.36, 0.40], [0.22, 0.28]],
          [[0.22, 0.56], [0.54, 0.54], [0.84, 0.58], [0.82, 0.84], [0.56, 0.90], [0.28, 0.84]],
          [[0.02, 0.34], [0.18, 0.36], [0.20, 0.66], [0.02, 0.68]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "VICTORIA HARBOUR 维港", u: 0.54, v: 0.49 }, { text: "LANTAU", u: 0.10, v: 0.62 }]
      }
    },
    26: { // TOKYO — Tokyo Bay SE, Odaiba Island, Sumida River, Yamanote Loop, Haneda Airport HND South Bay
      transitTitle: "🇯🇵 TOKYO METRO & TOEI 東京地下鉄全線", transitAgency: "東京メトロ9線(G/M/H/T/C/Y/Z/N/F) • 都営4線(A/I/S/E) • 山手線", transitColor: "#16a34a",
      waterCells: ["6_2", "6_3", "5_4", "6_4"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "首都高 C1" },
      arterials: [{ ew: [1, 5, 2] }, { ns: [4, 1, 4] }, { ew: [2, 5, 3] }],
      districts: [
        { id: "shibuya", col: 2, row: 3, code: "渋谷", isPrimary: true, shortLabel: "SHIBUYA 渋谷", enName: "SHIBUYA CROSSING • HARAJUKU", streets: { ew: "渋谷センター街 Shibuya", ns: "明治通り Meiji-dori", stop: "渋谷駅 Shibuya Sta." }, stationLabel: "渋谷駅 SHIBUYA • JY/G/Z/F/C", metroLines: ["JY", "G", "Z", "F", "C"], water: null },
        { id: "tokyo_sta", col: 4, row: 2, code: "東京", shortLabel: "TOKYO STA 東京駅", enName: "MARUNOUCHI • OTEMACHI • IMPERIAL", streets: { ew: "丸の内仲通り Marunouchi", ns: "中央通り Chuo-dori", stop: "東京/大手町駅 Tokyo Sta." }, stationLabel: "東京/大手町 • JY/M/T/C/Z/I/N", metroLines: ["JY", "M", "T", "C", "Z", "I", "N", "KK"], water: null },
        { id: "shinjuku", col: 1, row: 2, code: "新宿", shortLabel: "SHINJUKU 新宿", enName: "SHINJUKU • KABUKICHO • TOCHO", streets: { ew: "新宿通り Shinjuku-dori", ns: "明治通り Meiji-dori", stop: "新宿駅 Shinjuku Sta." }, stationLabel: "新宿駅 SHINJUKU • JY/M/F/S/E", metroLines: ["JY", "M", "F", "S", "E"], water: null },
        { id: "ginza", col: 5, row: 2, code: "銀座", shortLabel: "GINZA 銀座 • 日比谷", enName: "GINZA • YURAKUCHO • TSUKIJI", streets: { ew: "晴海通り Harumi-dori", ns: "中央通り Chuo-dori", stop: "銀座駅 Ginza Sta." }, stationLabel: "銀座駅 GINZA • G/M/H/Y/A/E", metroLines: ["G", "M", "H", "Y", "A", "E"], water: { name: "TOKYO BAY 東京湾", color: "#0369a1", bridgeName: "🌉 TSUKIJI BRIDGE" } },
        { id: "akihabara", col: 4, row: 1, code: "秋葉原", shortLabel: "AKIHABARA 秋葉原", enName: "AKIHABARA • UENO • IIDA", streets: { ew: "中央通り Chuo-dori", ns: "昭和通り Showa-dori", stop: "秋葉原駅 Akihabara" }, stationLabel: "秋葉原 • JY/H/G/S/N/I", metroLines: ["JY", "H", "G", "S", "N", "I"], water: null },
        { id: "asakusa", col: 5, row: 1, code: "浅草", shortLabel: "ASAKUSA 浅草", enName: "ASAKUSA SENSO-JI • SKYTREE", streets: { ew: "雷門通り Kaminarimon", ns: "江戸通り Edo-dori", stop: "浅草駅 Asakusa Sta." }, stationLabel: "浅草駅 ASAKUSA • G/A/Z/T", metroLines: ["G", "A", "Z", "T"], water: { name: "SUMIDA RIVER 隅田川", color: "#0369a1", bridgeName: "🌉 AZUMA BRIDGE 吾妻橋" } },
        { id: "odaiba", col: 5, row: 3, code: "お台場", shortLabel: "ODAIBA お台場", enName: "ODAIBA ISLAND • RAINBOW BRIDGE", streets: { ew: "台場通り Daiba", ns: "レインボーブリッジ", stop: "お台場海浜公園" }, stationLabel: "お台場 ODAIBA • ゆりかもめ U", metroLines: ["U", "MO", "Y"], water: { name: "TOKYO BAY 東京湾", color: "#0369a1", bridgeName: "🌉 RAINBOW BRIDGE" } },
        { id: "hnd_airport", col: 4, row: 4, code: "HND", isAirport: true, shortLabel: "HANEDA 羽田 HND", enName: "TOKYO HANEDA INT'L (HND)", streets: { ew: "環八通り Kanpachi", ns: "空港通り Airport", stop: "羽田空港 HND" }, stationLabel: "✈ 東京羽田国際空港 HND • 国際線", expressBadge: "京急/モノレール", metroLines: ["KK", "MO", "A"], water: { name: "TOKYO BAY 東京湾", color: "#0369a1", bridgeName: "🌉 HANEDA SKY BRIDGE" } }
      ],
      metroLines: [
        { code: "KK", num: "京急", name: "KEIKYU HANEDA EXPRESS 京急空港線", color: "#e11d48", isExpress: true, districts: ["tokyo_sta", "ginza", "hnd_airport"] },
        { code: "MO", num: "モノ", name: "TOKYO MONORAIL 東京モノレール", color: "#0284c7", isExpress: true, districts: ["odaiba", "hnd_airport"] },
        { code: "JY", num: "JY", name: "JR YAMANOTE LOOP 山手線", color: "#80c241", districts: ["shinjuku", "shibuya", "tokyo_sta", "akihabara"] },
        { code: "G", num: "G", name: "TOKYO METRO GINZA 銀座線", color: "#ff9500", districts: ["shibuya", "ginza", "akihabara", "asakusa"] },
        { code: "M", num: "M", name: "TOKYO METRO MARUNOUCHI 丸ノ内線", color: "#f62e36", districts: ["shinjuku", "tokyo_sta", "ginza"] },
        { code: "H", num: "H", name: "TOKYO METRO HIBIYA 日比谷線", color: "#9ca3af", districts: ["ginza", "akihabara"] },
        { code: "T", num: "T", name: "TOKYO METRO TOZAI 東西線", color: "#009bbf", districts: ["tokyo_sta", "asakusa"] },
        { code: "C", num: "C", name: "TOKYO METRO CHIYODA 千代田線", color: "#00bb85", districts: ["shibuya", "tokyo_sta"] },
        { code: "Y", num: "Y", name: "TOKYO METRO YURAKUCHO 有楽町線", color: "#c1a470", districts: ["ginza", "odaiba"] },
        { code: "Z", num: "Z", name: "TOKYO METRO HANZOMON 半蔵門線", color: "#8f76d6", districts: ["shibuya", "tokyo_sta", "asakusa"] },
        { code: "N", num: "N", name: "TOKYO METRO NAMBOKU 南北線", color: "#00ac9b", districts: ["tokyo_sta", "akihabara"] },
        { code: "F", num: "F", name: "TOKYO METRO FUKUTOSHIN 副都心線", color: "#9c5e31", districts: ["shinjuku", "shibuya"] },
        { code: "A", num: "A", name: "TOEI ASAKUSA LINE 都営浅草線", color: "#ec6e65", districts: ["hnd_airport", "ginza", "asakusa"] },
        { code: "I", num: "I", name: "TOEI MITA LINE 都営三田線", color: "#006cb6", districts: ["tokyo_sta", "akihabara"] },
        { code: "S", num: "S", name: "TOEI SHINJUKU LINE 都営新宿線", color: "#6cbb5a", districts: ["shinjuku", "akihabara"] },
        { code: "E", num: "E", name: "TOEI OEDO LINE 都営大江戸線", color: "#b6007a", districts: ["shinjuku", "ginza"] },
        { code: "U", num: "U", name: "YURIKAMOME ゆりかもめ (お台場)", color: "#0ea5e9", districts: ["ginza", "odaiba"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#264d36",
        lands: [
          [[0, 0], [0.94, 0], [0.88, 0.36], [0.76, 0.56], [0.68, 0.72], [0.64, 0.94], [0, 1]],
          [[0.74, 0.62], [0.85, 0.64], [0.83, 0.75], [0.72, 0.74]]
        ],
        rivers: [{ pts: [[0.78, 0.04], [0.75, 0.30], [0.73, 0.54]], w: 2.2 }],
        rings: [{ c0: 1.5, c1: 4.8, r0: 1, r1: 3, col: "#22c55e", label: "山手/C1" }],
        waterLabels: [{ text: "TOKYO BAY 東京湾", u: 0.85, v: 0.88 }]
      }
    },
    39: { // SEOUL — S-curving Han River dividing Gangbuk (N) & Gangnam (S), Yeouido Island, Incheon ICN West
      transitTitle: "🇰🇷 SEOUL METRO 서울지하철 1–9호선", transitAgency: "AREX • 1–9호선 • 신분당선 • 수인분당 • GTX-A", transitColor: "#1d4ed8",
      waterCells: ["1_2", "3_2", "4_2", "5_2"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "강변북로" },
      arterials: [{ ew: [0, 6, 1] }, { ew: [2, 6, 3] }, { ns: [3, 0, 3] }],
      districts: [
        { id: "seoul_sta", col: 3, row: 1, code: "서울역", isPrimary: true, shortLabel: "SEOUL STA 서울역", enName: "SEOUL STA • MYEONGDONG • NAMSAN", streets: { ew: "세종대로 Sejong-daero", ns: "퇴계로 Toegye-ro", stop: "서울역 Seoul Sta." }, stationLabel: "서울역 SEOUL • 1/4/AREX/GTX-A", metroLines: ["AREX", "L1", "L4", "GTXA"], water: null },
        { id: "gwanghwamun", col: 3, row: 0, code: "광화문", shortLabel: "GWANGHWAMUN 광화문", enName: "GYEONGBOKGUNG PALACE • BUKCHON", streets: { ew: "사직로 Sajik-ro", ns: "세종대로 Sejong-daero", stop: "광화문역 Gwanghwamun" }, stationLabel: "광화문 • 1/3/4/5호선", metroLines: ["L1", "L3", "L4", "L5"], water: null },
        { id: "hongdae", col: 1, row: 1, code: "홍대", shortLabel: "HONGDAE 홍대", enName: "HONGDAE • SINCHON • HAPJEONG", streets: { ew: "양화로 Yanghwa-ro", ns: "홍익로 Hongik-ro", stop: "홍대입구역 Hongdae" }, stationLabel: "홍대입구 • 2/6호선/AREX", metroLines: ["AREX", "L2", "L6"], water: null },
        { id: "yeouido", col: 2, row: 2, code: "여의도", shortLabel: "YEOUIDO 여의도", enName: "YEOUIDO FINANCIAL ISLAND • HAN RIVER", streets: { ew: "여의대로 Yeoui-daero", ns: "국제금융로", stop: "여의도역 Yeouido" }, stationLabel: "여의도 • 5/9호선", metroLines: ["L5", "L9", "L2"], water: { name: "HAN RIVER 한강", color: "#0284c7", bridgeName: "🌉 MAPO BRIDGE 마포대교" } },
        { id: "gangnam", col: 4, row: 3, code: "강남", shortLabel: "GANGNAM 강남", enName: "GANGNAM • TEHERAN-RO • COEX", streets: { ew: "테헤란로 Teheran-ro", ns: "강남대로 Gangnam-daero", stop: "강남역 Gangnam Sta." }, stationLabel: "강남역 GANGNAM • 2/3/7/9/신분당", metroLines: ["L2", "L3", "L7", "L9", "DX", "K", "GTXA"], water: null },
        { id: "jamsil", col: 6, row: 3, code: "잠실", shortLabel: "JAMSIL 잠실", enName: "JAMSIL • LOTTE WORLD TOWER 555m", streets: { ew: "올림픽로 Olympic-ro", ns: "송파대로 Songpa-daero", stop: "잠실역 Jamsil Sta." }, stationLabel: "잠실 • 2/8/9호선/수인분당", metroLines: ["L2", "L7", "L8", "L9", "K"], water: null },
        { id: "icn_airport", col: 0, row: 2, code: "ICN", isAirport: true, shortLabel: "INCHEON 인천 ICN", enName: "INCHEON INT'L AIRPORT (ICN)", streets: { ew: "공항로 Airport Rd", ns: "영종대로 Yeongjong", stop: "인천공항 ICN" }, stationLabel: "✈ 인천국제공항 ICN • 국제선", expressBadge: "AREX 공항철도", metroLines: ["AREX"], water: { name: "YELLOW SEA 서해", color: "#0369a1", bridgeName: "🌉 INCHEON BRIDGE" } }
      ],
      metroLines: [
        { code: "AREX", num: "AREX", name: "AREX AIRPORT RAILROAD 공항철도", color: "#0090d2", isExpress: true, districts: ["icn_airport", "hongdae", "seoul_sta"] },
        { code: "L1", num: "1", name: "SEOUL LINE 1 1호선", color: "#0052a4", districts: ["gwanghwamun", "seoul_sta"] },
        { code: "L2", num: "2", name: "SEOUL LINE 2 CIRCLE 2호선", color: "#00a84d", districts: ["hongdae", "yeouido", "gangnam", "jamsil"] },
        { code: "L3", num: "3", name: "SEOUL LINE 3 3호선(경복궁–강남)", color: "#ef7c1c", districts: ["gwanghwamun", "gangnam"] },
        { code: "L4", num: "4", name: "SEOUL LINE 4 4호선", color: "#00a5de", districts: ["gwanghwamun", "seoul_sta"] },
        { code: "L5", num: "5", name: "SEOUL LINE 5 5호선(광화문–여의도)", color: "#996cac", districts: ["gwanghwamun", "yeouido"] },
        { code: "L6", num: "6", name: "SEOUL LINE 6 6호선(합정–이태원)", color: "#cd7c2f", districts: ["hongdae", "seoul_sta"] },
        { code: "L7", num: "7", name: "SEOUL LINE 7 7호선(강남구청)", color: "#747f00", districts: ["gangnam", "jamsil"] },
        { code: "L8", num: "8", name: "SEOUL LINE 8 8호선(잠실)", color: "#e6186c", districts: ["jamsil"] },
        { code: "L9", num: "9", name: "SEOUL LINE 9 EXPRESS 9호선", color: "#bdb092", districts: ["yeouido", "gangnam", "jamsil"] },
        { code: "DX", num: "신분당", name: "SHINBUNDANG LINE 신분당선", color: "#d4003b", districts: ["seoul_sta", "gangnam"] },
        { code: "K", num: "수인", name: "SUIN-BUNDANG LINE 수인분당선", color: "#f5a200", districts: ["gangnam", "jamsil"] },
        { code: "GTXA", num: "GTX", name: "GTX-A EXPRESS 수도권광역급행철도", color: "#9a6292", isExpress: true, districts: ["seoul_sta", "gangnam"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#284c35",
        lands: [],
        rivers: [{ pts: [[0.02, 0.36], [0.24, 0.45], [0.46, 0.56], [0.72, 0.52], [0.98, 0.44]], w: 6.2 }],
        rings: [{ c0: 1.4, c1: 5.5, r0: 0.9, r1: 3.3, col: "#22c55e", label: "L2 LOOP" }],
        waterLabels: [{ text: "HAN RIVER 한강", u: 0.52, v: 0.53 }]
      }
    },
    25: { // SINGAPORE — Diamond Island surrounded by Straits, Marina Bay S-center, Sentosa S, Changi Airport SIN East
      transitTitle: "🇸🇬 SINGAPORE SMRT • ALL 6 MRT LINES", transitAgency: "EWL • NSL • NEL • CCL • DTL • TEL • SENTOSA", transitColor: "#15803d",
      waterCells: ["0_4", "1_4", "4_4", "5_4", "6_4"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "ECP / PIE" },
      arterials: [{ ew: [1, 6, 2] }, { ew: [2, 5, 3] }, { ns: [3, 1, 4] }],
      districts: [
        { id: "marina_bay", col: 4, row: 3, code: "MBS", isPrimary: true, shortLabel: "MARINA BAY", enName: "MARINA BAY SANDS • GARDENS", streets: { ew: "Bayfront Ave", ns: "Marina Blvd", stop: "Bayfront / Marina Bay MRT" }, stationLabel: "MARINA BAY • NSL/CCL/DTL/TEL", metroLines: ["NSL", "CCL", "DTL", "TEL"], water: { name: "MARINA BAY", color: "#0891b2", bridgeName: "🌉 HELIX BRIDGE" } },
        { id: "raffles", col: 3, row: 3, code: "CBD", shortLabel: "RAFFLES PLACE", enName: "MERLION PARK • RAFFLES CBD", streets: { ew: "Fullerton Rd", ns: "Raffles Quay", stop: "Raffles Place MRT" }, stationLabel: "RAFFLES PLACE • EWL/NSL/TEL", metroLines: ["EWL", "NSL", "TEL"], water: { name: "SINGAPORE RIVER", color: "#0891b2", bridgeName: "🌉 ESPLANADE BRIDGE" } },
        { id: "orchard", col: 3, row: 2, code: "ORCH", shortLabel: "ORCHARD ROAD", enName: "ORCHARD RD • SHOPPING BELT", streets: { ew: "Orchard Road", ns: "Scotts Road", stop: "Orchard MRT NSL/TEL" }, stationLabel: "ORCHARD MRT • NSL/TEL/DTL", metroLines: ["NSL", "TEL", "DTL"], water: null },
        { id: "chinatown", col: 2, row: 3, code: "CTWN", shortLabel: "CHINATOWN", enName: "CHINATOWN • CLARKE QUAY • OUTRAM", streets: { ew: "New Bridge Rd", ns: "Eu Tong Sen St", stop: "Chinatown / Outram MRT" }, stationLabel: "CHINATOWN • NEL/DTL/TEL", metroLines: ["NEL", "DTL", "TEL"], water: null },
        { id: "sentosa", col: 3, row: 4, code: "SENT", shortLabel: "SENTOSA", enName: "SENTOSA ISLAND • HARBOURFRONT", streets: { ew: "Sentosa Gateway", ns: "Beach View", stop: "HarbourFront / Sentosa" }, stationLabel: "SENTOSA • NEL/CCL/SENTOSA", metroLines: ["NEL", "CCL", "SNT"], water: { name: "SINGAPORE STRAIT", color: "#0284c7", bridgeName: "🌉 SENTOSA BOARDWALK" } },
        { id: "jurong", col: 1, row: 2, code: "JUR", shortLabel: "JURONG EAST", enName: "JURONG LAKE DISTRICT (WEST)", streets: { ew: "Jurong Gateway Rd", ns: "Boon Lay Way", stop: "Jurong East MRT" }, stationLabel: "JURONG EAST • EWL/NSL", metroLines: ["EWL", "NSL"], water: null },
        { id: "sin_airport", col: 6, row: 2, code: "SIN", isAirport: true, shortLabel: "CHANGI SIN", enName: "CHANGI INT'L AIRPORT (SIN • JEWEL)", streets: { ew: "Airport Blvd", ns: "ECP East Coast", stop: "Changi Airport MRT" }, stationLabel: "✈ CHANGI INT'L (SIN) • FLIGHTS", expressBadge: "EWL CHANGI", metroLines: ["EWL", "TEL"], water: null }
      ],
      metroLines: [
        { code: "EWL", num: "EW", name: "EAST-WEST LINE (CHANGI–CBD–JURONG)", color: "#009645", isExpress: true, districts: ["jurong", "raffles", "sin_airport"] },
        { code: "NSL", num: "NS", name: "NORTH-SOUTH LINE", color: "#d42e12", districts: ["jurong", "orchard", "raffles", "marina_bay"] },
        { code: "NEL", num: "NE", name: "NORTH-EAST LINE", color: "#9900aa", districts: ["sentosa", "chinatown"] },
        { code: "CCL", num: "CC", name: "CIRCLE LINE", color: "#fa9e0d", districts: ["sentosa", "marina_bay"] },
        { code: "DTL", num: "DT", name: "DOWNTOWN LINE", color: "#005ec4", districts: ["orchard", "chinatown", "marina_bay"] },
        { code: "TEL", num: "TE", name: "THOMSON–EAST COAST LINE (ORCHARD–MBS–EAST)", color: "#9d5b25", districts: ["orchard", "chinatown", "raffles", "marina_bay", "sin_airport"] },
        { code: "SNT", num: "SNT", name: "SENTOSA EXPRESS MONORAIL", color: "#0284c7", districts: ["sentosa"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#225335",
        lands: [
          [[0.07, 0.44], [0.26, 0.22], [0.54, 0.14], [0.80, 0.28], [0.95, 0.46], [0.82, 0.68], [0.56, 0.72], [0.24, 0.68]],
          [[0.40, 0.80], [0.56, 0.82], [0.54, 0.92], [0.38, 0.88]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "SINGAPORE STRAIT", u: 0.72, v: 0.90 }, { text: "JOHOR STRAIT", u: 0.50, v: 0.08 }]
      }
    },
    27: { // SYDNEY — Port Jackson branching Harbour, North Shore across Harbour Bridge, Bondi East, Botany Bay SYD South
      transitTitle: "🇦🇺 SYDNEY METRO & TRAINS NETWORK", transitAgency: "METRO M1 • T1–T9 • LIGHT RAIL L1–L3 • F1 FERRY", transitColor: "#ea580c",
      waterCells: ["2_1", "3_1", "4_1", "5_1", "6_1", "6_2"],
      ring: { c0: 1, c1: 5, r0: 2, r1: 3, label: "M1" },
      arterials: [{ ew: [1, 6, 2] }, { ew: [3, 6, 3] }, { ns: [4, 0, 2] }, { ns: [3, 2, 4] }],
      districts: [
        { id: "circular_quay", col: 4, row: 2, code: "QUAY", isPrimary: true, shortLabel: "CIRCULAR QUAY", enName: "SYDNEY OPERA HOUSE • THE ROCKS", streets: { ew: "Alfred St / Quay", ns: "Macquarie Street", stop: "Circular Quay Sta." }, stationLabel: "CIRCULAR QUAY • T2/T3/T8/L2/L3/F1", metroLines: ["T8", "T2", "T3", "L2", "L3", "M1", "F1"], water: { name: "SYDNEY HARBOUR", color: "#0284c7", bridgeName: "🌉 SYDNEY HARBOUR BRIDGE" } },
        { id: "darling", col: 3, row: 2, code: "DARL", shortLabel: "DARLING HARBOUR", enName: "BARANGAROO • DARLING HARBOUR", streets: { ew: "Sussex Street", ns: "George Street", stop: "Wynyard / Barangaroo" }, stationLabel: "BARANGAROO • M1/T1/L1", metroLines: ["M1", "T1", "T9", "L1"], water: { name: "DARLING HARBOUR", color: "#0284c7", bridgeName: "🌉 PYRMONT BRIDGE" } },
        { id: "central_syd", col: 3, row: 3, code: "CENT", shortLabel: "CENTRAL STA", enName: "SYDNEY CENTRAL • SURRY HILLS", streets: { ew: "Eddy Ave", ns: "George Street", stop: "Central Station" }, stationLabel: "CENTRAL • M1/T1/T2/T3/T4/T8/T9", metroLines: ["T8", "M1", "T1", "T2", "T3", "T4", "T9", "L1", "L2", "L3"], water: null },
        { id: "north_sydney", col: 4, row: 0, code: "N.SYD", shortLabel: "NORTH SYDNEY", enName: "NORTH SYDNEY • MILSONS POINT", streets: { ew: "Pacific Hwy", ns: "Miller Street", stop: "North Sydney Sta." }, stationLabel: "NORTH SYDNEY • T1/T9/M1/F1", metroLines: ["T1", "T9", "M1", "F1"], water: { name: "SYDNEY HARBOUR", color: "#0284c7", bridgeName: "🌉 HARBOUR BRIDGE N." } },
        { id: "bondi", col: 6, row: 3, code: "BONDI", shortLabel: "BONDI BEACH", enName: "BONDI JUNCTION • TASMAN COAST", streets: { ew: "Campbell Parade", ns: "Oxford Street", stop: "Bondi Junction T4" }, stationLabel: "BONDI • T4 EASTERN / L3", metroLines: ["T4", "L3"], water: { name: "TASMAN SEA", color: "#0284c7", bridgeName: "🌉 BONDI PROMENADE" } },
        { id: "parramatta", col: 1, row: 2, code: "PARR", shortLabel: "PARRAMATTA", enName: "PARRAMATTA • WESTERN SYDNEY", streets: { ew: "Church Street", ns: "Argyle Street", stop: "Parramatta T1/T2" }, stationLabel: "PARRAMATTA • T1/T2/T3", metroLines: ["T1", "T2", "T3"], water: null },
        { id: "syd_airport", col: 3, row: 4, code: "SYD", isAirport: true, shortLabel: "SYDNEY INT'L SYD", enName: "SYDNEY KINGSFORD SMITH (SYD)", streets: { ew: "Airport Drive", ns: "M1 Southern Cross", stop: "International T8" }, stationLabel: "✈ SYDNEY INT'L (SYD) • FLIGHTS", expressBadge: "T8 AIRPORT", metroLines: ["T8"], water: { name: "BOTANY BAY", color: "#0284c7", bridgeName: "🌉 BOTANY BAY CAUSEWAY" } }
      ],
      metroLines: [
        { code: "T8", num: "T8", name: "SYDNEY TRAINS T8 AIRPORT & SOUTH", color: "#00954c", isExpress: true, districts: ["syd_airport", "central_syd", "circular_quay"] },
        { code: "M1", num: "M1", name: "SYDNEY METRO M1 NORTH WEST & BANKSTOWN", color: "#168388", districts: ["north_sydney", "darling", "central_syd", "circular_quay"] },
        { code: "T1", num: "T1", name: "T1 NORTH SHORE & WESTERN", color: "#f99d1c", districts: ["parramatta", "darling", "central_syd", "north_sydney"] },
        { code: "T2", num: "T2", name: "T2 INNER WEST & LEPPINGTON", color: "#0098cd", districts: ["parramatta", "central_syd", "circular_quay"] },
        { code: "T3", num: "T3", name: "T3 LIVERPOOL & INNER WEST", color: "#f37021", districts: ["parramatta", "central_syd", "circular_quay"] },
        { code: "T4", num: "T4", name: "T4 EASTERN SUBURBS & ILLAWARRA", color: "#005aa3", districts: ["central_syd", "bondi"] },
        { code: "T9", num: "T9", name: "T9 NORTHERN LINE", color: "#d11f2f", districts: ["north_sydney", "darling", "central_syd"] },
        { code: "L1", num: "L1", name: "LIGHT RAIL L1 DULWICH HILL", color: "#be1622", districts: ["darling", "central_syd"] },
        { code: "L2", num: "L2", name: "LIGHT RAIL L2 RANDWICK", color: "#dd1e25", districts: ["circular_quay", "central_syd"] },
        { code: "L3", num: "L3", name: "LIGHT RAIL L3 KINGSFORD", color: "#781140", districts: ["circular_quay", "central_syd", "bondi"] },
        { code: "F1", num: "F1", name: "SYDNEY FERRIES F1 MANLY", color: "#5ab031", districts: ["circular_quay", "north_sydney"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#2f5737",
        lands: [
          [[0, 0], [0.84, 0], [0.80, 0.24], [0.58, 0.30], [0.32, 0.28], [0, 0.34]],
          [[0, 0.42], [0.36, 0.38], [0.64, 0.40], [0.84, 0.38], [0.92, 0.68], [0.76, 0.88], [0.58, 0.78], [0.38, 0.94], [0, 1]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "SYDNEY HARBOUR", u: 0.62, v: 0.34 }, { text: "TASMAN SEA", u: 0.92, v: 0.20 }, { text: "BOTANY BAY", u: 0.62, v: 0.92 }]
      }
    },
    126: { // AUCKLAND — Volcanic Isthmus between Waitematā Harbour (N) & Manukau Harbour (S), Rangitoto NE, AKL South
      transitTitle: "🇳🇿 AUCKLAND AT METRO & RAIL", transitAgency: "CITY RAIL LINK • SOUTHERN • WESTERN • SKYDRIVE", transitColor: "#0284c7",
      waterCells: ["1_1", "2_1", "3_1", "4_1", "5_1", "0_4", "1_4", "2_4"],
      ring: { c0: 2, c1: 4, r0: 2, r1: 3, label: "SH 1" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [3, 1, 4] }, { ns: [4, 0, 2] }],
      districts: [
        { id: "britomart", col: 3, row: 2, code: "CBD", isPrimary: true, shortLabel: "BRITOMART • SKY", enName: "VIADUCT HARBOUR • SKY TOWER", streets: { ew: "Quay Street", ns: "Queen Street", stop: "Britomart / Waitematā" }, stationLabel: "BRITOMART • CITY RAIL LINK", metroLines: ["CRL", "STH", "EST", "SKY"], water: { name: "WAITEMATĀ HARBOUR", color: "#0284c7", bridgeName: "🌉 AUCKLAND HARBOUR BRIDGE" } },
        { id: "ponsonby", col: 2, row: 2, code: "PONS", shortLabel: "PONSONBY", enName: "PONSONBY • WYNYARD QUARTER", streets: { ew: "Ponsonby Rd", ns: "Karangahape Rd", stop: "Karangahape CRL" }, stationLabel: "PONSONBY • CRL WESTERN", metroLines: ["CRL", "WST"], water: null },
        { id: "devonport", col: 4, row: 0, code: "DEVON", shortLabel: "DEVONPORT", enName: "NORTH SHORE • RANGITOTO VIEW", streets: { ew: "Victoria Rd", ns: "Lake Road", stop: "Devonport Ferry Wharf" }, stationLabel: "DEVONPORT • HARBOUR FERRY", metroLines: ["CRL"], water: { name: "WAITEMATĀ HARBOUR", color: "#0284c7", bridgeName: "🌉 NORTH SHORE BRIDGE" } },
        { id: "newmarket", col: 3, row: 3, code: "MT.ED", shortLabel: "NEWMARKET", enName: "NEWMARKET • MOUNT EDEN", streets: { ew: "Broadway", ns: "Mt Eden Road", stop: "Newmarket Sta." }, stationLabel: "NEWMARKET • SOUTHERN/WEST", metroLines: ["CRL", "STH", "WST"], water: null },
        { id: "mission_bay", col: 5, row: 2, code: "MBAY", shortLabel: "MISSION BAY", enName: "TAMAKI DRIVE • MISSION BAY", streets: { ew: "Tamaki Drive", ns: "Kepa Road", stop: "Orakei / Mission Bay" }, stationLabel: "MISSION BAY • EASTERN LINE", metroLines: ["EST"], water: { name: "HAURAKI GULF", color: "#0284c7", bridgeName: "🌉 TAMAKI CAUSEWAY" } },
        { id: "onehunga", col: 2, row: 3, code: "ONEH", shortLabel: "ONEHUNGA", enName: "MANUKAU HARBOUR SHORE", streets: { ew: "Onehunga Mall", ns: "Queenstown Rd", stop: "Onehunga Sta." }, stationLabel: "ONEHUNGA • MANUKAU LINE", metroLines: ["STH"], water: { name: "MANUKAU HARBOUR", color: "#0369a1", bridgeName: "🌉 MANGERE BRIDGE" } },
        { id: "akl_airport", col: 3, row: 4, code: "AKL", isAirport: true, shortLabel: "AUCKLAND AKL", enName: "AUCKLAND INT'L AIRPORT (AKL)", streets: { ew: "George Bolt Dr", ns: "SH20A Airport", stop: "Auckland Int'l AKL" }, stationLabel: "✈ AUCKLAND INT'L (AKL) • FLIGHTS", expressBadge: "SKYDRIVE AKL", metroLines: ["SKY", "STH"], water: { name: "MANUKAU HARBOUR", color: "#0369a1", bridgeName: "🌉 AIRPORT CAUSEWAY" } }
      ],
      metroLines: [
        { code: "SKY", num: "AKL", name: "SKYDRIVE AIRPORT EXPRESS", color: "#0369a1", isExpress: true, districts: ["britomart", "akl_airport"] },
        { code: "CRL", num: "CRL", name: "CITY RAIL LINK", color: "#0284c7", districts: ["devonport", "britomart", "ponsonby", "newmarket"] },
        { code: "STH", num: "STH", name: "SOUTHERN LINE", color: "#dc2626", districts: ["britomart", "newmarket", "onehunga", "akl_airport"] },
        { code: "WST", num: "WST", name: "WESTERN LINE", color: "#16a34a", districts: ["ponsonby", "newmarket"] },
        { code: "EST", num: "EST", name: "EASTERN LINE", color: "#facc15", districts: ["britomart", "mission_bay"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#275538",
        lands: [
          [[0.18, 0], [0.76, 0], [0.72, 0.24], [0.48, 0.26], [0.22, 0.20]],
          [[0.16, 0.36], [0.84, 0.38], [0.86, 0.72], [0.64, 0.76], [0.58, 0.96], [0.38, 0.96], [0.36, 0.72], [0.18, 0.66]],
          [[0.82, 0.08], [0.92, 0.10], [0.90, 0.22], [0.80, 0.20]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "WAITEMATĀ", u: 0.48, v: 0.31 }, { text: "MANUKAU", u: 0.20, v: 0.86 }]
      }
    },
    130: { // DUBAI — Persian Gulf NW Coast + Palm Jumeirah + Dubai Creek + Sheikh Zayed Rd E11 Diagonal + DXB NE
      transitTitle: "🇦🇪 DUBAI RTA METRO & TRAM", transitAgency: "RED LINE • GREEN LINE • PALM MONORAIL", transitColor: "#dc2626",
      waterCells: ["0_0", "1_0", "2_0", "0_1", "1_1", "0_2"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "E11" },
      arterials: [{ ew: [1, 6, 2] }, { ew: [1, 5, 3] }, { ns: [4, 1, 3] }, { ew: [4, 6, 0] }],
      districts: [
        { id: "downtown_dxb", col: 4, row: 2, code: "BURJ", isPrimary: true, shortLabel: "DOWNTOWN • BURJ", enName: "BURJ KHALIFA 828m • DUBAI MALL", streets: { ew: "Sheikh Zayed Rd E11", ns: "Blvd Mohammed Bin R.", stop: "Burj Khalifa Metro" }, stationLabel: "BURJ KHALIFA • RED LINE", metroLines: ["RED"], water: null },
        { id: "marina", col: 1, row: 4, code: "MARINA", shortLabel: "DUBAI MARINA", enName: "DUBAI MARINA • JBR WALK", streets: { ew: "Al Marsa St", ns: "King Salman Blvd", stop: "Sobha Realty / Marina" }, stationLabel: "DUBAI MARINA • RED/TRAM", metroLines: ["RED", "TRM"], water: { name: "PERSIAN GULF • MARINA", color: "#0891b2", bridgeName: "🌉 MARINA PROMENADE" } },
        { id: "palm", col: 1, row: 3, code: "PALM", shortLabel: "PALM JUMEIRAH", enName: "PALM JUMEIRAH • ATLANTIS", streets: { ew: "Crescent Rd", ns: "Palm Gateway", stop: "Palm Monorail" }, stationLabel: "PALM JUMEIRAH • MONORAIL", metroLines: ["MNR", "TRM"], water: { name: "PERSIAN GULF", color: "#0891b2", bridgeName: "🌉 PALM CAUSEWAY" } },
        { id: "moe", col: 2, row: 3, code: "MOE", shortLabel: "AL BARSHA • MOE", enName: "MALL OF THE EMIRATES • SKI DUBAI", streets: { ew: "Sheikh Zayed Rd E11", ns: "Umm Suqeim St", stop: "Mall of the Emirates" }, stationLabel: "MALL OF EMIRATES • RED", metroLines: ["RED", "MNR"], water: null },
        { id: "jumeirah", col: 3, row: 2, code: "JUM", shortLabel: "JUMEIRAH COAST", enName: "BURJ AL ARAB • JUMEIRAH BEACH", streets: { ew: "Jumeirah Beach Rd", ns: "Al Wasl Road", stop: "Jumeirah Coast" }, stationLabel: "JUMEIRAH • RTA RED", metroLines: ["RED"], water: { name: "PERSIAN GULF", color: "#0891b2", bridgeName: "🌉 WATER CANAL BRIDGE" } },
        { id: "deira", col: 5, row: 1, code: "DEIRA", shortLabel: "DEIRA • CREEK", enName: "OLD DUBAI • GOLD SOUK • CREEK", streets: { ew: "Al Rigga Rd", ns: "Baniyas Road", stop: "Union / Deira Creek" }, stationLabel: "UNION • RED & GREEN LINE", metroLines: ["RED", "GRN"], water: { name: "DUBAI CREEK", color: "#0891b2", bridgeName: "🌉 AL MAKTOUM BRIDGE" } },
        { id: "dxb_airport", col: 6, row: 0, code: "DXB", isAirport: true, shortLabel: "DUBAI INT'L DXB", enName: "DUBAI INT'L AIRPORT (DXB • T3)", streets: { ew: "Airport Rd D89", ns: "Casablanca St", stop: "Airport Terminal 3" }, stationLabel: "✈ DUBAI INT'L (DXB) • FLIGHTS", expressBadge: "METRO RED DXB", metroLines: ["RED"], water: null }
      ],
      metroLines: [
        { code: "RED", num: "RED", name: "DUBAI METRO RED LINE (DXB–BURJ–MARINA)", color: "#dc2626", isExpress: true, districts: ["dxb_airport", "deira", "downtown_dxb", "jumeirah", "moe", "marina"] },
        { code: "GRN", num: "GRN", name: "DUBAI METRO GREEN LINE (CREEK)", color: "#16a34a", districts: ["deira"] },
        { code: "TRM", num: "TRM", name: "DUBAI TRAM (MARINA–PALM)", color: "#f97316", districts: ["marina", "palm"] },
        { code: "MNR", num: "MNR", name: "PALM MONORAIL", color: "#0284c7", districts: ["palm", "moe"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#6d5833",
        lands: [
          [[0.08, 0.94], [0.22, 0.70], [0.42, 0.50], [0.64, 0.30], [0.84, 0.10], [1, 0], [1, 1], [0.06, 1]],
          [[0.14, 0.56], [0.24, 0.54], [0.26, 0.64], [0.16, 0.66]]
        ],
        rivers: [{ pts: [[0.72, 0.24], [0.78, 0.34], [0.84, 0.42]], w: 3.0 }],
        rings: [],
        waterLabels: [{ text: "PERSIAN GULF", u: 0.24, v: 0.22 }, { text: "PALM", u: 0.20, v: 0.60 }]
      }
    },
    131: { // NEW YORK — Manhattan Island between Hudson (W) & East River (E), Brooklyn SE, Queens E, JFK Far SE
      transitTitle: "🇺🇸 NYC MTA SUBWAY • ALL LINES", transitAgency: "1–7 • A/C/E • B/D/F/M • G • J/Z • L • N/Q/R/W • S • JFK", transitColor: "#1d4ed8",
      waterCells: ["1_0", "1_1", "1_2", "1_3", "1_4", "4_1", "4_3"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "FDR / I-95" },
      arterials: [{ ns: [3, 0, 4] }, { ew: [2, 5, 2] }, { ew: [3, 6, 4] }],
      districts: [
        { id: "midtown", col: 3, row: 2, code: "MIDT", isPrimary: true, shortLabel: "MIDTOWN • ESB", enName: "EMPIRE STATE • GRAND CENTRAL • HERALD SQ", streets: { ew: "E 42nd Street", ns: "5th Avenue", stop: "Grand Central / Herald Sq" }, stationLabel: "GRAND CENTRAL • 4/5/6/7/B/D/F/M/S", metroLines: ["4", "5", "6", "7", "B", "D", "F", "M", "S", "AIR"], water: null },
        { id: "times_sq", col: 2, row: 2, code: "TSQ", shortLabel: "TIMES SQUARE", enName: "TIMES SQUARE • PORT AUTHORITY • BROADWAY", streets: { ew: "W 42nd Street", ns: "Broadway / 7th Ave", stop: "Times Sq–42 St" }, stationLabel: "TIMES SQ 42 ST • 1/2/3/7/A/C/E/N/Q/R/W/S", metroLines: ["1", "2", "3", "7", "A", "C", "E", "N", "Q", "R", "W", "S"], water: null },
        { id: "central_park", col: 3, row: 0, code: "PARK", shortLabel: "CENTRAL PARK", enName: "COLUMBUS CIR • UPPER EAST & WEST", streets: { ew: "W 59th Street", ns: "Central Park West", stop: "59 St–Columbus Cir" }, stationLabel: "CENTRAL PARK • 1/A/B/C/D/4/5/6/Q", metroLines: ["1", "2", "3", "A", "B", "C", "D", "4", "5", "6", "Q"], water: null },
        { id: "wall_st", col: 3, row: 4, code: "WALL", shortLabel: "WALL ST • WTC", enName: "WALL STREET • ONE WTC • FULTON", streets: { ew: "Wall Street", ns: "Broadway", stop: "Fulton St / WTC" }, stationLabel: "FULTON / WTC • 1/2/3/4/5/A/C/E/J/Z/R/W", metroLines: ["1", "2", "3", "4", "5", "A", "C", "E", "JZ", "R", "W", "L"], water: { name: "NEW YORK HARBOR", color: "#0369a1", bridgeName: "🌉 BATTERY PROMENADE" } },
        { id: "brooklyn", col: 4, row: 4, code: "BKLYN", shortLabel: "BROOKLYN", enName: "DUMBO • BROOKLYN BRIDGE • WILLIAMSBURG", streets: { ew: "Fulton Street", ns: "Flatbush Ave", stop: "Jay St / Atlantic" }, stationLabel: "BROOKLYN • A/C/F/G/J/L/N/Q/R/2/3/4/5", metroLines: ["A", "C", "B", "D", "F", "G", "JZ", "L", "N", "Q", "R", "2", "3", "4", "5", "AIR"], water: { name: "EAST RIVER", color: "#0369a1", bridgeName: "🌉 BROOKLYN BRIDGE" } },
        { id: "queens", col: 5, row: 2, code: "QNS", shortLabel: "QUEENS • LIC", enName: "LONG ISLAND CITY • ASTORIA • QUEENS", streets: { ew: "Queens Blvd", ns: "Jackson Ave", stop: "Court Sq / Queensboro" }, stationLabel: "QUEENS • 7/E/F/G/M/N/W/R", metroLines: ["7", "E", "F", "G", "M", "N", "R", "W", "AIR"], water: null },
        { id: "jfk_airport", col: 6, row: 4, code: "JFK", isAirport: true, shortLabel: "JFK AIRPORT", enName: "JOHN F. KENNEDY INT'L (JFK)", streets: { ew: "Van Wyck Expy", ns: "JFK Access Rd", stop: "JFK AirTrain" }, stationLabel: "✈ NEW YORK JFK INT'L • FLIGHTS", expressBadge: "AIRTRAIN JFK", metroLines: ["AIR", "A", "E", "JZ"], water: null }
      ],
      metroLines: [
        { code: "AIR", num: "JFK", name: "AIRTRAIN JFK & LIRR EXPRESS", color: "#eab308", isExpress: true, districts: ["midtown", "queens", "brooklyn", "jfk_airport"] },
        { code: "1", num: "1", name: "MTA 1 BROADWAY–7TH AVE LOCAL", color: "#ee352e", districts: ["central_park", "times_sq", "wall_st"] },
        { code: "2", num: "2", name: "MTA 2 7TH AVE EXPRESS", color: "#ee352e", districts: ["central_park", "times_sq", "wall_st", "brooklyn"] },
        { code: "3", num: "3", name: "MTA 3 7TH AVE EXPRESS", color: "#ee352e", districts: ["central_park", "times_sq", "wall_st", "brooklyn"] },
        { code: "4", num: "4", name: "MTA 4 LEXINGTON AVE EXPRESS", color: "#00933c", districts: ["central_park", "midtown", "wall_st", "brooklyn"] },
        { code: "5", num: "5", name: "MTA 5 LEXINGTON AVE EXPRESS", color: "#00933c", districts: ["central_park", "midtown", "wall_st", "brooklyn"] },
        { code: "6", num: "6", name: "MTA 6 LEXINGTON AVE LOCAL", color: "#00933c", districts: ["central_park", "midtown", "wall_st"] },
        { code: "7", num: "7", name: "MTA 7 FLUSHING EXPRESS", color: "#b933ad", districts: ["times_sq", "midtown", "queens"] },
        { code: "A", num: "A", name: "MTA A 8TH AVE EXPRESS (TO JFK)", color: "#0039a6", districts: ["central_park", "times_sq", "wall_st", "brooklyn", "jfk_airport"] },
        { code: "C", num: "C", name: "MTA C 8TH AVE LOCAL", color: "#0039a6", districts: ["central_park", "times_sq", "wall_st", "brooklyn"] },
        { code: "E", num: "E", name: "MTA E 8TH AVE–QUEENS–JFK", color: "#0039a6", districts: ["times_sq", "wall_st", "queens", "jfk_airport"] },
        { code: "B", num: "B", name: "MTA B 6TH AVE EXPRESS", color: "#ff6319", districts: ["central_park", "midtown", "brooklyn"] },
        { code: "D", num: "D", name: "MTA D 6TH AVE EXPRESS", color: "#ff6319", districts: ["central_park", "midtown", "brooklyn"] },
        { code: "F", num: "F", name: "MTA F 6TH AVE–QUEENS–BROOKLYN", color: "#ff6319", districts: ["queens", "midtown", "brooklyn"] },
        { code: "M", num: "M", name: "MTA M 6TH AVE LOCAL", color: "#ff6319", districts: ["queens", "midtown"] },
        { code: "G", num: "G", name: "MTA G BROOKLYN–QUEENS CROSSTOWN", color: "#6cbe45", districts: ["queens", "brooklyn"] },
        { code: "JZ", num: "J/Z", name: "MTA J/Z NASSAU ST EXPRESS", color: "#996633", districts: ["wall_st", "brooklyn", "jfk_airport"] },
        { code: "L", num: "L", name: "MTA L 14TH ST–CANARSIE", color: "#a7a9ac", districts: ["wall_st", "brooklyn"] },
        { code: "N", num: "N", name: "MTA N BROADWAY EXPRESS", color: "#fccc0a", districts: ["queens", "times_sq", "brooklyn"] },
        { code: "Q", num: "Q", name: "MTA Q 2ND AVE–BROADWAY EXPRESS", color: "#fccc0a", districts: ["central_park", "times_sq", "brooklyn"] },
        { code: "R", num: "R", name: "MTA R BROADWAY LOCAL", color: "#fccc0a", districts: ["queens", "times_sq", "wall_st", "brooklyn"] },
        { code: "W", num: "W", name: "MTA W BROADWAY LOCAL", color: "#fccc0a", districts: ["queens", "times_sq", "wall_st"] },
        { code: "S", num: "S", name: "MTA S 42 ST SHUTTLE (TSQ–GCT)", color: "#808183", districts: ["times_sq", "midtown"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#264935",
        lands: [
          [[0, 0], [0.22, 0], [0.20, 0.85], [0, 0.92]],
          [[0.34, 0.04], [0.49, 0.02], [0.48, 0.84], [0.39, 0.88], [0.33, 0.72]],
          [[0.58, 0.10], [1, 0.06], [1, 0.94], [0.64, 0.96], [0.54, 0.74], [0.56, 0.42]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "HUDSON", u: 0.27, v: 0.46 }, { text: "EAST R.", u: 0.53, v: 0.34 }]
      }
    },
    37: { // TORONTO — Lake Ontario South + Islands, Yonge St N-S spine, Pearson Airport YYZ NW
      transitTitle: "🇨🇦 TORONTO TTC SUBWAY & UPX", transitAgency: "LINE 1 • LINE 2 • LINE 4 • LINE 5 • LINE 6 • 504 • UPX", transitColor: "#dc2626",
      waterCells: ["0_4", "1_4", "2_4", "4_4", "5_4", "6_4"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "HWY 401" },
      arterials: [{ ew: [0, 5, 1] }, { ew: [2, 5, 3] }, { ns: [3, 1, 4] }],
      districts: [
        { id: "union_to", col: 3, row: 3, code: "UNION", isPrimary: true, shortLabel: "UNION • CN TOWER", enName: "UNION STATION • CN TOWER", streets: { ew: "Front Street W", ns: "Bay Street", stop: "Union Station TTC" }, stationLabel: "UNION STATION • L1/UPX/GO", metroLines: ["UPX", "L1", "504", "GO"], water: null },
        { id: "harbourfront", col: 3, row: 4, code: "LAKE", shortLabel: "HARBOURFRONT", enName: "LAKE ONTARIO • TORONTO ISLANDS", streets: { ew: "Queens Quay W", ns: "York Street", stop: "Harbourfront 509" }, stationLabel: "HARBOURFRONT • QUEENS QUAY", metroLines: ["504", "L1"], water: { name: "LAKE ONTARIO", color: "#0284c7", bridgeName: "🌉 GARDINER WATERFRONT" } },
        { id: "financial", col: 4, row: 3, code: "KING", shortLabel: "FINANCIAL DIST", enName: "KING & BAY • PATH", streets: { ew: "King Street W", ns: "Yonge Street", stop: "King Station L1" }, stationLabel: "KING / BAY • L1/504", metroLines: ["L1", "504"], water: null },
        { id: "bloor_yonge", col: 3, row: 1, code: "BLOOR", shortLabel: "BLOOR-YONGE", enName: "YORKVILLE • MIDTOWN • SHEPPARD", streets: { ew: "Bloor Street", ns: "Yonge Street", stop: "Bloor-Yonge L1/L2/L4/L5" }, stationLabel: "BLOOR-YONGE • L1/L2/L4/L5", metroLines: ["L1", "L2", "L4", "L5"], water: null },
        { id: "spadina", col: 2, row: 2, code: "SPAD", shortLabel: "SPADINA • UofT", enName: "KENSINGTON MARKET • CHINATOWN", streets: { ew: "Dundas St W", ns: "Spadina Ave", stop: "Spadina Sta. L1/L2/L5/L6" }, stationLabel: "SPADINA • L1/L2/L5/L6", metroLines: ["L1", "L2", "L5", "L6", "504"], water: null },
        { id: "distillery", col: 5, row: 3, code: "DIST", shortLabel: "DISTILLERY", enName: "DISTILLERY DISTRICT • EAST BAY", streets: { ew: "Mill Street", ns: "Parliament St", stop: "Distillery Loop" }, stationLabel: "DISTILLERY • 504/GO", metroLines: ["504", "GO"], water: null },
        { id: "yyz_airport", col: 0, row: 1, code: "YYZ", isAirport: true, shortLabel: "PEARSON YYZ", enName: "TORONTO PEARSON INT'L (YYZ)", streets: { ew: "Silver Dart Dr", ns: "Hwy 427 / 401", stop: "Pearson T1 UPX" }, stationLabel: "✈ TORONTO PEARSON (YYZ) • FLIGHTS", expressBadge: "UP EXPRESS", metroLines: ["UPX", "L6"], water: null }
      ],
      metroLines: [
        { code: "UPX", num: "UPX", name: "UP EXPRESS (UNION–PEARSON YYZ)", color: "#15803d", isExpress: true, districts: ["yyz_airport", "union_to"] },
        { code: "L1", num: "L1", name: "TTC LINE 1 YONGE–UNIVERSITY", color: "#facc15", districts: ["bloor_yonge", "spadina", "union_to", "financial", "harbourfront"] },
        { code: "L2", num: "L2", name: "TTC LINE 2 BLOOR–DANFORTH", color: "#00923f", districts: ["spadina", "bloor_yonge"] },
        { code: "L4", num: "L4", name: "TTC LINE 4 SHEPPARD", color: "#a21a68", districts: ["bloor_yonge"] },
        { code: "L5", num: "L5", name: "TTC LINE 5 EGLINTON CROSSTOWN", color: "#f07c00", districts: ["spadina", "bloor_yonge"] },
        { code: "L6", num: "L6", name: "TTC LINE 6 FINCH WEST", color: "#64748b", districts: ["yyz_airport", "spadina"] },
        { code: "504", num: "504", name: "TTC 504 KING / 509 STREETCAR", color: "#dc2626", districts: ["spadina", "union_to", "financial", "distillery", "harbourfront"] },
        { code: "GO", num: "GO", name: "GO TRANSIT LAKESHORE RAIL", color: "#166534", districts: ["union_to", "distillery"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#2b5036",
        lands: [
          [[0, 0], [1, 0], [1, 0.72], [0.76, 0.76], [0.48, 0.80], [0.20, 0.82], [0, 0.88]],
          [[0.40, 0.86], [0.58, 0.85], [0.56, 0.92], [0.42, 0.92]]
        ],
        rivers: [{ pts: [[0.68, 0.04], [0.66, 0.44], [0.64, 0.76]], w: 2.0 }],
        rings: [{ c0: 1, c1: 5.5, r0: 0.7, r1: 3.1, col: "#facc15", label: "HWY 401" }],
        waterLabels: [{ text: "LAKE ONTARIO", u: 0.76, v: 0.92 }]
      }
    },
    38: { // VANCOUVER — Burrard Inlet (N), Stanley Park (NW), False Creek, North Shore Mtns, YVR Sea Island South
      transitTitle: "🇨🇦 VANCOUVER SKYTRAIN & SEABUS", transitAgency: "CANADA LINE YVR • EXPO • MILLENNIUM • SEABUS", transitColor: "#0284c7",
      waterCells: ["0_1", "2_1", "3_1", "4_1", "5_1", "0_4", "1_4"],
      ring: { c0: 1, c1: 5, r0: 2, r1: 3, label: "HWY 99" },
      arterials: [{ ew: [1, 5, 2] }, { ns: [3, 0, 3] }, { ns: [2, 2, 4] }],
      districts: [
        { id: "waterfront_yvr", col: 3, row: 2, code: "WTRF", isPrimary: true, shortLabel: "WATERFRONT", enName: "CANADA PLACE • GASTOWN", streets: { ew: "W Cordova St", ns: "Granville Street", stop: "Waterfront SkyTrain" }, stationLabel: "WATERFRONT • CANADA/EXPO", metroLines: ["CAN", "EXP", "SBU"], water: { name: "BURRARD INLET", color: "#0369a1", bridgeName: "🌉 SEABUS TERMINAL" } },
        { id: "stanley_park", col: 1, row: 1, code: "STAN", shortLabel: "STANLEY PARK", enName: "COAL HARBOUR • LIONS GATE", streets: { ew: "W Georgia St", ns: "Denman Street", stop: "Stanley Park Causeway" }, stationLabel: "STANLEY PARK • COAL HARBOUR", metroLines: ["EXP"], water: { name: "ENGLISH BAY", color: "#0369a1", bridgeName: "🌉 LIONS GATE BRIDGE" } },
        { id: "yaletown", col: 3, row: 3, code: "YALE", shortLabel: "YALETOWN", enName: "FALSE CREEK • SCIENCE WORLD", streets: { ew: "Davie Street", ns: "Cambie Street", stop: "Yaletown-Roundhouse" }, stationLabel: "YALETOWN • CANADA LINE", metroLines: ["CAN", "MIL"], water: { name: "FALSE CREEK", color: "#0369a1", bridgeName: "🌉 CAMBIE BRIDGE" } },
        { id: "north_van", col: 3, row: 0, code: "N.VAN", shortLabel: "NORTH VAN", enName: "LONSDALE QUAY • GROUSE MTN", streets: { ew: "Esplanade W", ns: "Lonsdale Ave", stop: "Lonsdale Quay SeaBus" }, stationLabel: "LONSDALE QUAY • SEABUS", metroLines: ["SBU"], water: { name: "BURRARD INLET", color: "#0369a1", bridgeName: "🌉 NORTH SHORE PIER" } },
        { id: "burnaby", col: 5, row: 2, code: "BURN", shortLabel: "METROTOWN", enName: "BURNABY METROTOWN (EAST)", streets: { ew: "Kingsway", ns: "Willingdon Ave", stop: "Metrotown SkyTrain" }, stationLabel: "METROTOWN • EXPO LINE", metroLines: ["EXP", "MIL"], water: null },
        { id: "kitsilano", col: 1, row: 3, code: "KITS", shortLabel: "KITSILANO • UBC", enName: "KITSILANO BEACH • UBC POINT GREY", streets: { ew: "W 4th Avenue", ns: "Burrard Street", stop: "Broadway / Kitsilano" }, stationLabel: "KITSILANO • MILLENNIUM", metroLines: ["MIL"], water: { name: "ENGLISH BAY", color: "#0369a1", bridgeName: "🌉 BURRARD BRIDGE" } },
        { id: "yvr_airport", col: 2, row: 4, code: "YVR", isAirport: true, shortLabel: "VANCOUVER YVR", enName: "VANCOUVER INT'L (YVR • SEA ISLAND)", streets: { ew: "Grant McConachie", ns: "Sea Island Way", stop: "YVR-Airport SkyTrain" }, stationLabel: "✈ VANCOUVER INT'L (YVR) • FLIGHTS", expressBadge: "CANADA LINE YVR", metroLines: ["CAN"], water: { name: "FRASER DELTA", color: "#0369a1", bridgeName: "🌉 ARTHUR LAING BRIDGE" } }
      ],
      metroLines: [
        { code: "CAN", num: "CAN", name: "CANADA LINE (WATERFRONT–YVR)", color: "#0284c7", isExpress: true, districts: ["waterfront_yvr", "yaletown", "yvr_airport"] },
        { code: "EXP", num: "EXP", name: "EXPO LINE (DOWNTOWN–METROTOWN)", color: "#1d4ed8", districts: ["stanley_park", "waterfront_yvr", "burnaby"] },
        { code: "MIL", num: "MIL", name: "MILLENNIUM LINE", color: "#facc15", districts: ["kitsilano", "yaletown", "burnaby"] },
        { code: "SBU", num: "SEA", name: "SEABUS (WATERFRONT–NORTH VAN)", color: "#dc2626", districts: ["waterfront_yvr", "north_van"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#224c34",
        lands: [
          [[0.12, 0], [0.96, 0], [0.96, 0.24], [0.18, 0.24]],
          [[0.14, 0.34], [0.98, 0.32], [0.98, 0.96], [0.46, 0.96], [0.42, 0.74], [0.10, 0.74], [0.08, 0.56], [0.24, 0.50]],
          [[0.22, 0.78], [0.40, 0.78], [0.40, 0.92], [0.22, 0.92]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "BURRARD INLET", u: 0.52, v: 0.29 }, { text: "ENGLISH BAY", u: 0.08, v: 0.44 }]
      }
    },
    21: { // PARIS — Curving Seine + Île de la Cité, Oval Boulevard Périphérique, La Défense West, CDG Far NE
      transitTitle: "🇫🇷 PARIS RATP • ALL 16 MÉTRO & RER A–E", transitAgency: "MÉTRO 1–14 (3bis/7bis) • RER A/B/C/D/E", transitColor: "#1d4ed8",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "PÉRIPH" },
      arterials: [{ ew: [0, 5, 2] }, { ns: [3, 1, 3] }, { ew: [4, 6, 0] }],
      districts: [
        { id: "chatelet", col: 3, row: 2, code: "LOUVRE", isPrimary: true, shortLabel: "CHÂTELET • LOUVRE", enName: "LOUVRE • ÎLE DE LA CITÉ • NOTRE-DAME", streets: { ew: "Rue de Rivoli", ns: "Blvd de Sébastopol", stop: "Châtelet–Les Halles" }, stationLabel: "CHÂTELET • M1/4/7/11/14/RER A/B/D", metroLines: ["M1", "M4", "M7", "M11", "M14", "M3", "M3B", "RERA", "RERB", "RERD"], water: { name: "LA SEINE", color: "#0369a1", bridgeName: "🌉 PONT NEUF" } },
        { id: "eiffel", col: 2, row: 3, code: "EIFFEL", shortLabel: "TOUR EIFFEL", enName: "TOUR EIFFEL • CHAMP DE MARS • INVALIDES", streets: { ew: "Quai Branly", ns: "Av. de la Bourdonnais", stop: "Bir-Hakeim / Invalides" }, stationLabel: "TOUR EIFFEL • M6/M8/M10/M13/RER C", metroLines: ["M6", "M8", "M10", "M13", "RERC", "RERB"], water: { name: "LA SEINE", color: "#0369a1", bridgeName: "🌉 PONT D'IÉNA" } },
        { id: "champs_elysees", col: 2, row: 2, code: "ARC", shortLabel: "CHAMPS-ÉLYSÉES", enName: "ARC DE TRIOMPHE • ÉTOILE • CONCORDE", streets: { ew: "Av. Champs-Élysées", ns: "Av. Montaigne", stop: "Charles de Gaulle–Étoile" }, stationLabel: "ÉTOILE • M1/M2/M6/M8/M9/M12/M13/RER A", metroLines: ["M1", "M2", "M6", "M8", "M9", "M12", "M13", "RERA"], water: null },
        { id: "montmartre", col: 3, row: 1, code: "SACRÉ", shortLabel: "MONTMARTRE", enName: "SACRÉ-CŒUR • PIGALLE • SAINT-LAZARE", streets: { ew: "Blvd de Clichy", ns: "Rue des Abbesses", stop: "Abbesses / Pigalle / St-Lazare" }, stationLabel: "MONTMARTRE • M2/M3/M4/M12/M13/RER E", metroLines: ["M2", "M3", "M4", "M12", "M13", "RERE"], water: null },
        { id: "gare_du_nord", col: 4, row: 1, code: "NORD", shortLabel: "GARE DU NORD", enName: "GARE DU NORD / EST • EUROSTAR", streets: { ew: "Rue de Dunkerque", ns: "Blvd Magenta", stop: "Gare du Nord / Est" }, stationLabel: "GARE DU NORD • M2/M4/M5/M7/7b/RER B/D/E", metroLines: ["RERB", "RERD", "RERE", "M2", "M4", "M5", "M7", "M7B", "M11"], water: null },
        { id: "gare_de_lyon", col: 4, row: 3, code: "LYON", shortLabel: "GARE DE LYON", enName: "GARE DE LYON • BASTILLE • NATION • TGV", streets: { ew: "Rue de Lyon", ns: "Blvd Diderot", stop: "Gare de Lyon / Bastille" }, stationLabel: "GARE DE LYON • M1/M5/M6/M8/M9/M10/M14/RER", metroLines: ["M1", "M5", "M6", "M8", "M9", "M10", "M14", "RERA", "RERC", "RERD"], water: { name: "LA SEINE", color: "#0369a1", bridgeName: "🌉 PONT D'AUSTERLITZ" } },
        { id: "la_defense", col: 0, row: 2, code: "DÉF", shortLabel: "LA DÉFENSE", enName: "LA DÉFENSE • GRANDE ARCHE", streets: { ew: "Espl. La Défense", ns: "Cours Valmy", stop: "La Défense M1/RER A/E" }, stationLabel: "LA DÉFENSE • M1/RER A/RER E", metroLines: ["M1", "RERA", "RERE"], water: null },
        { id: "cdg_airport", col: 6, row: 0, code: "CDG", isAirport: true, shortLabel: "PARIS CDG", enName: "PARIS CHARLES DE GAULLE (CDG)", streets: { ew: "Autoroute A1", ns: "Roissypôle CDG", stop: "Aéroport CDG 2" }, stationLabel: "✈ PARIS CDG • INT'L FLIGHTS", expressBadge: "RER B CDG", metroLines: ["RERB"], water: null }
      ],
      metroLines: [
        { code: "RERB", num: "RER B", name: "RER B (CDG–GARE DU NORD–CHÂTELET)", color: "#5291ce", isExpress: true, districts: ["cdg_airport", "gare_du_nord", "chatelet", "eiffel"] },
        { code: "RERA", num: "RER A", name: "RER A (LA DÉFENSE–ÉTOILE–LYON)", color: "#e3051c", districts: ["la_defense", "champs_elysees", "chatelet", "gare_de_lyon"] },
        { code: "RERC", num: "RER C", name: "RER C (TOUR EIFFEL–SEINE–AUSTERLITZ)", color: "#ffce00", districts: ["eiffel", "gare_de_lyon"] },
        { code: "RERD", num: "RER D", name: "RER D (GARE DU NORD–CHÂTELET–LYON)", color: "#00814f", districts: ["gare_du_nord", "chatelet", "gare_de_lyon"] },
        { code: "RERE", num: "RER E", name: "RER E (LA DÉFENSE–ST-LAZARE–NORD)", color: "#e37fb0", districts: ["la_defense", "montmartre", "gare_du_nord"] },
        { code: "M1", num: "1", name: "MÉTRO 1 (LA DÉFENSE–LOUVRE–LYON)", color: "#ffcd00", districts: ["la_defense", "champs_elysees", "chatelet", "gare_de_lyon"] },
        { code: "M2", num: "2", name: "MÉTRO 2 (ÉTOILE–MONTMARTRE–NORD)", color: "#003ca6", districts: ["champs_elysees", "montmartre", "gare_du_nord"] },
        { code: "M3", num: "3", name: "MÉTRO 3 (ST-LAZARE–OPÉRA–CHÂTELET)", color: "#837902", districts: ["montmartre", "chatelet"] },
        { code: "M3B", num: "3b", name: "MÉTRO 3bis (GAMBETTA–PORTE DES LILAS)", color: "#6ec4e8", districts: ["chatelet"] },
        { code: "M4", num: "4", name: "MÉTRO 4 (MONTMARTRE–NORD–CHÂTELET)", color: "#cf009e", districts: ["montmartre", "gare_du_nord", "chatelet"] },
        { code: "M5", num: "5", name: "MÉTRO 5 (GARE DU NORD–BASTILLE–LYON)", color: "#ff7e2e", districts: ["gare_du_nord", "gare_de_lyon"] },
        { code: "M6", num: "6", name: "MÉTRO 6 (ÉTOILE–TOUR EIFFEL–BERCY)", color: "#6eca97", districts: ["champs_elysees", "eiffel", "gare_de_lyon"] },
        { code: "M7", num: "7", name: "MÉTRO 7 (GARE DE L'EST–LOUVRE)", color: "#fa9aba", districts: ["gare_du_nord", "chatelet"] },
        { code: "M7B", num: "7b", name: "MÉTRO 7bis (LOUIS BLANC–PRÉ ST-GERVAIS)", color: "#6eca97", districts: ["gare_du_nord"] },
        { code: "M8", num: "8", name: "MÉTRO 8 (INVALIDES–CONCORDE–BASTILLE)", color: "#e19bdf", districts: ["champs_elysees", "eiffel", "gare_de_lyon"] },
        { code: "M9", num: "9", name: "MÉTRO 9 (CHAMPS-ÉLYSÉES–NATION)", color: "#b6bd00", districts: ["champs_elysees", "gare_de_lyon"] },
        { code: "M10", num: "10", name: "MÉTRO 10 (EIFFEL–LEFT BANK–AUSTERLITZ)", color: "#c9910d", districts: ["eiffel", "gare_de_lyon"] },
        { code: "M11", num: "11", name: "MÉTRO 11 (CHÂTELET–RÉPUBLIQUE)", color: "#704b1c", districts: ["chatelet", "gare_du_nord"] },
        { code: "M12", num: "12", name: "MÉTRO 12 (ABBESSES MONTMARTRE–CONCORDE)", color: "#007852", districts: ["montmartre", "champs_elysees"] },
        { code: "M13", num: "13", name: "MÉTRO 13 (MONTMARTRE–CHAMPS–INVALIDES)", color: "#6ec4e8", districts: ["montmartre", "champs_elysees", "eiffel"] },
        { code: "M14", num: "14", name: "MÉTRO 14 EXPRESS (CHÂTELET–GARE DE LYON)", color: "#62259d", districts: ["chatelet", "gare_de_lyon"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#2a4e36",
        lands: [],
        rivers: [{ pts: [[0.06, 0.72], [0.20, 0.42], [0.34, 0.56], [0.50, 0.50], [0.68, 0.66], [0.90, 0.88]], w: 3.8 }],
        rings: [{ c0: 1.3, c1: 4.9, r0: 0.9, r1: 3.3, col: "#22c55e", label: "PÉRIPH" }],
        waterLabels: [{ text: "LA SEINE", u: 0.34, v: 0.68 }]
      }
    },
    36: { // LONDON — Iconic winding River Thames (Isle of Dogs loop!), Central London, Canary Wharf E, Heathrow LHR West
      transitTitle: "🇬🇧 LONDON UNDERGROUND • ALL 11 TUBE LINES", transitAgency: "ELIZABETH • ALL 11 TUBE LINES • DLR • OVERGROUND", transitColor: "#7c3aed",
      waterCells: ["5_3"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "M4 / A40" },
      arterials: [{ ew: [0, 6, 2] }, { ns: [3, 1, 3] }, { ew: [3, 6, 3] }],
      districts: [
        { id: "westminster", col: 3, row: 2, code: "WESTM", isPrimary: true, shortLabel: "WESTMINSTER", enName: "BIG BEN • PARLIAMENT • VICTORIA", streets: { ew: "Whitehall / Strand", ns: "Parliament St", stop: "Westminster / Victoria Tube" }, stationLabel: "WESTMINSTER • CIR/DIS/JUB/VIC/BAK", metroLines: ["CIR", "DIS", "JUB", "VIC", "BAK"], water: { name: "RIVER THAMES", color: "#0369a1", bridgeName: "🌉 WESTMINSTER BRIDGE" } },
        { id: "soho", col: 2, row: 2, code: "SOHO", shortLabel: "SOHO • OXFORD", enName: "PICCADILLY CIRCUS • OXFORD CIRCUS • BOND ST", streets: { ew: "Oxford Street", ns: "Regent Street", stop: "Oxford Circus / Bond St" }, stationLabel: "OXFORD / SOHO • ELZ/BAK/CEN/JUB/PIC/VIC", metroLines: ["ELZ", "BAK", "CEN", "JUB", "PIC", "VIC", "NOR"], water: null },
        { id: "stpancras", col: 3, row: 1, code: "KGX", shortLabel: "KING'S CROSS", enName: "ST PANCRAS INT'L • EUROSTAR • EUSTON", streets: { ew: "Euston Road", ns: "Pancras Road", stop: "King's Cross St Pancras" }, stationLabel: "ST PANCRAS • CIR/H&C/MET/NOR/PIC/VIC", metroLines: ["CIR", "HAC", "MET", "NOR", "PIC", "VIC", "OVG"], water: null },
        { id: "city_lon", col: 4, row: 2, code: "CITY", shortLabel: "CITY • TOWER", enName: "TOWER BRIDGE • BANK • LIVERPOOL ST", streets: { ew: "Fleet St / Cheapside", ns: "Bishopsgate", stop: "Bank / Liverpool St" }, stationLabel: "CITY / BANK • ELZ/CEN/CIR/DIS/H&C/MET/NOR/W&C/DLR", metroLines: ["ELZ", "CEN", "CIR", "DIS", "HAC", "MET", "NOR", "WAC", "DLR", "OVG"], water: { name: "RIVER THAMES", color: "#0369a1", bridgeName: "🌉 TOWER BRIDGE" } },
        { id: "southbank", col: 3, row: 3, code: "WATER", shortLabel: "SOUTH BANK", enName: "LONDON EYE • WATERLOO", streets: { ew: "York Road", ns: "Waterloo Road", stop: "Waterloo Tube" }, stationLabel: "WATERLOO • BAK/JUB/NOR/W&C", metroLines: ["BAK", "JUB", "NOR", "WAC"], water: { name: "RIVER THAMES", color: "#0369a1", bridgeName: "🌉 WATERLOO BRIDGE" } },
        { id: "canary_wharf", col: 6, row: 3, code: "CWRF", shortLabel: "CANARY WHARF", enName: "CANARY WHARF • DOCKLANDS", streets: { ew: "North Colonnade", ns: "Cabot Square", stop: "Canary Wharf ELZ/JUB/DLR" }, stationLabel: "CANARY WHARF • ELZ/JUB/DLR/OVG", metroLines: ["ELZ", "JUB", "DLR", "OVG"], water: { name: "THAMES DOCKS", color: "#0369a1", bridgeName: "🌉 MILLENNIUM FOOTBRIDGE" } },
        { id: "lhr_airport", col: 0, row: 2, code: "LHR", isAirport: true, shortLabel: "HEATHROW LHR", enName: "LONDON HEATHROW INT'L (LHR)", streets: { ew: "M4 Spur Road", ns: "Bath Road", stop: "Heathrow T5" }, stationLabel: "✈ LONDON HEATHROW (LHR) • FLIGHTS", expressBadge: "ELIZABETH LHR", metroLines: ["ELZ", "PIC"], water: null }
      ],
      metroLines: [
        { code: "ELZ", num: "ELZ", name: "ELIZABETH LINE (HEATHROW–CITY–CANARY WHARF)", color: "#6950a1", isExpress: true, districts: ["lhr_airport", "soho", "city_lon", "canary_wharf"] },
        { code: "BAK", num: "BAK", name: "BAKERLOO LINE", color: "#b36305", districts: ["soho", "westminster", "southbank"] },
        { code: "CEN", num: "CEN", name: "CENTRAL LINE", color: "#e32017", districts: ["soho", "city_lon"] },
        { code: "CIR", num: "CIR", name: "CIRCLE LINE", color: "#ffd300", districts: ["westminster", "stpancras", "city_lon"] },
        { code: "DIS", num: "DIS", name: "DISTRICT LINE", color: "#00782a", districts: ["westminster", "city_lon"] },
        { code: "HAC", num: "H&C", name: "HAMMERSMITH & CITY LINE", color: "#f3a9bb", districts: ["stpancras", "city_lon"] },
        { code: "JUB", num: "JUB", name: "JUBILEE LINE (BOND ST–WESTMINSTER–CANARY WHARF)", color: "#a0a5a9", districts: ["soho", "westminster", "southbank", "canary_wharf"] },
        { code: "MET", num: "MET", name: "METROPOLITAN LINE", color: "#9b0056", districts: ["stpancras", "city_lon"] },
        { code: "NOR", num: "NOR", name: "NORTHERN LINE", color: "#111827", districts: ["stpancras", "soho", "city_lon", "southbank"] },
        { code: "PIC", num: "PIC", name: "PICCADILLY LINE (HEATHROW–SOHO–KGX)", color: "#003688", districts: ["lhr_airport", "soho", "stpancras"] },
        { code: "VIC", num: "VIC", name: "VICTORIA LINE", color: "#0098d4", districts: ["stpancras", "soho", "westminster"] },
        { code: "WAC", num: "W&C", name: "WATERLOO & CITY LINE", color: "#95cdba", districts: ["southbank", "city_lon"] },
        { code: "DLR", num: "DLR", name: "DOCKLANDS LIGHT RAILWAY (BANK–CANARY WHARF)", color: "#00a4a7", districts: ["city_lon", "canary_wharf"] },
        { code: "OVG", num: "OVG", name: "LONDON OVERGROUND", color: "#ee7c0e", districts: ["stpancras", "city_lon", "canary_wharf"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#254c33",
        lands: [],
        rivers: [{ pts: [[0.04, 0.72], [0.28, 0.64], [0.46, 0.56], [0.62, 0.54], [0.76, 0.66], [0.86, 0.56], [0.96, 0.62]], w: 4.2 }],
        rings: [{ c0: 1.2, c1: 5.2, r0: 0.8, r1: 3.4, col: "#22c55e", label: "M25 / A40" }],
        waterLabels: [{ text: "RIVER THAMES", u: 0.64, v: 0.68 }]
      }
    },
    35: { // MUNICH — SW-to-NE Isar River, Englischer Garten, Mittlerer Ring, Olympiapark NW, MUC Airport NE
      transitTitle: "🇩🇪 MÜNCHEN MVV • U1–U8 & S-BAHN", transitAgency: "U-BAHN U1–U8 • S-BAHN S1–S8 (MUC) • TRAM 19", transitColor: "#1d4ed8",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "MITTL. RING" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [2, 0, 3] }, { ew: [4, 6, 0] }],
      districts: [
        { id: "marienplatz", col: 3, row: 2, code: "MARIEN", isPrimary: true, shortLabel: "MARIENPLATZ", enName: "FRAUENKIRCHE • ALTSTADT", streets: { ew: "Kaufingerstraße", ns: "Dienerstraße", stop: "Marienplatz S/U" }, stationLabel: "MARIENPLATZ • U3/U6/S1–S8", metroLines: ["S8", "S1", "S2", "S3", "S4", "S6", "S7", "U3", "U6", "T19"], water: null },
        { id: "muenchen_hbf", col: 2, row: 2, code: "HBF", shortLabel: "MÜNCHEN HBF", enName: "HAUPTBAHNHOF • STACHUS", streets: { ew: "Bayerstraße", ns: "Bahnhofplatz", stop: "München Hbf" }, stationLabel: "MÜNCHEN HBF • U1/U2/U4/U5/U7/U8/S1–S8", metroLines: ["S8", "S1", "S2", "S3", "S4", "S6", "S7", "U1", "U2", "U4", "U5", "U7", "U8", "T19"], water: null },
        { id: "odeonsplatz", col: 4, row: 1, code: "ENGL", shortLabel: "ENGL. GARTEN", enName: "ODEONSPLATZ • ENGLISCHER GARTEN", streets: { ew: "Prinzregentenstr.", ns: "Ludwigstraße", stop: "Odeonsplatz U3/U4/U5/U6" }, stationLabel: "ODEONSPLATZ • U3/U4/U5/U6", metroLines: ["U3", "U4", "U5", "U6"], water: null },
        { id: "olympiapark", col: 2, row: 0, code: "OLYMP", shortLabel: "OLYMPIAPARK", enName: "OLYMPIAPARK • BMW WELT", streets: { ew: "Spiridon-Louis-Ring", ns: "Lerchenauer Str.", stop: "Olympiazentrum U3/U8" }, stationLabel: "OLYMPIAPARK • U1/U3/U8/S1", metroLines: ["U1", "U3", "U8", "S1"], water: null },
        { id: "theresienwiese", col: 2, row: 3, code: "WIESN", shortLabel: "THERESIENWIESE", enName: "OKTOBERFEST • BAVARIA STATUE", streets: { ew: "Bavariaring", ns: "Schwanthalerstr.", stop: "Theresienwiese U4/U5" }, stationLabel: "THERESIENWIESE • U4/U5/U6/S7", metroLines: ["U4", "U5", "U6", "S7", "T19"], water: null },
        { id: "ostbahnhof", col: 5, row: 2, code: "OST", shortLabel: "OSTBAHNHOF", enName: "HAIDHAUSEN • EAST OF ISAR", streets: { ew: "Rosenheimer Str.", ns: "Orleansplatz", stop: "Ostbahnhof U5/S8" }, stationLabel: "OSTBAHNHOF • U2/U5/U7/S1–S8", metroLines: ["S8", "S1", "S2", "S3", "S4", "S6", "U2", "U5", "U7", "T19"], water: null },
        { id: "muc_airport", col: 6, row: 0, code: "MUC", isAirport: true, shortLabel: "FLUGHAFEN MUC", enName: "MUNICH INT'L AIRPORT (MUC)", streets: { ew: "Nordallee MUC", ns: "Autobahn A92", stop: "Flughafen München S8/S1" }, stationLabel: "✈ FLUGHAFEN MÜNCHEN (MUC) • FLÜGE", expressBadge: "S-BAHN S8 MUC", metroLines: ["S8", "S1"], water: null }
      ],
      metroLines: [
        { code: "S8", num: "S8", name: "S-BAHN S8 (HBF–MARIENPLATZ–MUC)", color: "#facc15", isExpress: true, districts: ["muenchen_hbf", "marienplatz", "ostbahnhof", "muc_airport"] },
        { code: "S1", num: "S1", name: "S-BAHN S1 (HBF–OLYMP–MUC)", color: "#38bdf8", isExpress: true, districts: ["muenchen_hbf", "olympiapark", "marienplatz", "ostbahnhof", "muc_airport"] },
        { code: "U1", num: "U1", name: "U-BAHN U1 (OLYMPIA–HBF)", color: "#3b7e48", districts: ["olympiapark", "muenchen_hbf"] },
        { code: "U2", num: "U2", name: "U-BAHN U2 (HBF–MESSE/OST)", color: "#c20031", districts: ["muenchen_hbf", "ostbahnhof"] },
        { code: "U3", num: "U3", name: "U-BAHN U3 (OLYMPIA–ODEONS–MARIENPLATZ)", color: "#ec6726", districts: ["olympiapark", "odeonsplatz", "marienplatz"] },
        { code: "U4", num: "U4", name: "U-BAHN U4 (WIESN–HBF–ODEONSPLATZ)", color: "#00a682", districts: ["theresienwiese", "muenchen_hbf", "odeonsplatz"] },
        { code: "U5", num: "U5", name: "U-BAHN U5 (WIESN–HBF–ODEONS–OSTBHF)", color: "#b78730", districts: ["theresienwiese", "muenchen_hbf", "odeonsplatz", "ostbahnhof"] },
        { code: "U6", num: "U6", name: "U-BAHN U6 (ODEONSPLATZ–MARIENPLATZ)", color: "#0065ae", districts: ["odeonsplatz", "marienplatz", "theresienwiese"] },
        { code: "U7", num: "U7", name: "U-BAHN U7 (HBF–OSTBAHNHOF)", color: "#9c3b36", districts: ["muenchen_hbf", "ostbahnhof"] },
        { code: "U8", num: "U8", name: "U-BAHN U8 (OLYMPIAZENTRUM–HBF)", color: "#d9532f", districts: ["olympiapark", "muenchen_hbf"] },
        { code: "S2", num: "S2", name: "S-BAHN S2 STAMMSTRECKE", color: "#76b82a", districts: ["muenchen_hbf", "marienplatz", "ostbahnhof"] },
        { code: "S3", num: "S3", name: "S-BAHN S3 STAMMSTRECKE", color: "#951b81", districts: ["muenchen_hbf", "marienplatz", "ostbahnhof"] },
        { code: "S4", num: "S4", name: "S-BAHN S4 STAMMSTRECKE", color: "#e30613", districts: ["muenchen_hbf", "marienplatz", "ostbahnhof"] },
        { code: "S6", num: "S6", name: "S-BAHN S6 STARNBERG–OST", color: "#00965e", districts: ["muenchen_hbf", "marienplatz", "ostbahnhof"] },
        { code: "S7", num: "S7", name: "S-BAHN S7 WOLFRATSHAUSEN", color: "#963833", districts: ["theresienwiese", "muenchen_hbf", "marienplatz"] },
        { code: "T19", num: "19", name: "MVG TRAM 19", color: "#0284c7", districts: ["muenchen_hbf", "marienplatz", "ostbahnhof", "theresienwiese"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#2b5435",
        lands: [],
        rivers: [{ pts: [[0.34, 0.96], [0.54, 0.62], [0.64, 0.34], [0.76, 0.04]], w: 3.2 }],
        rings: [{ c0: 1.5, c1: 5.0, r0: 0.9, r1: 3.3, col: "#22c55e", label: "RING" }],
        waterLabels: [{ text: "ISAR", u: 0.64, v: 0.56 }]
      }
    },
    113: { // BERLIN — Winding Spree River, Hundekopf S-Bahn Ring, Mitte/Hbf/Alex/Ku'damm/Kreuzberg, BER SE
      transitTitle: "🇩🇪 BERLIN BVG • ALL U1–U9 & S-BAHN", transitAgency: "FEX BER • U-BAHN U1–U9 • RING S41/42 • STADTBAHN", transitColor: "#eab308",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "S-RING" },
      arterials: [{ ew: [1, 5, 2] }, { ns: [3, 1, 3] }, { ew: [4, 6, 4] }],
      districts: [
        { id: "mitte", col: 3, row: 2, code: "MITTE", isPrimary: true, shortLabel: "BRANDENBURGER TOR", enName: "MITTE • FRIEDRICHSTRASSE • UNTER DEN LINDEN", streets: { ew: "Unter den Linden", ns: "Friedrichstraße", stop: "Brandenburger Tor / Friedrichstr." }, stationLabel: "MITTE • U5/U6/S1/S2/S3/S5/S7/S9", metroLines: ["U5", "U6", "S1", "S2", "S3", "S5", "S7", "S9"], water: null },
        { id: "berlin_hbf", col: 2, row: 1, code: "HBF", shortLabel: "BERLIN HBF", enName: "HAUPTBAHNHOF • TIERGARTEN", streets: { ew: "Invalidenstraße", ns: "Europaplatz", stop: "Berlin Hbf FEX/U5/S-Bahn" }, stationLabel: "BERLIN HBF • FEX/U5/S3/S5/S7/S9", metroLines: ["FEX", "U5", "S3", "S5", "S7", "S9"], water: { name: "SPREE", color: "#0d9488", bridgeName: "🌉 MOLTKEBRÜCKE" } },
        { id: "alexanderplatz", col: 4, row: 2, code: "ALEX", shortLabel: "ALEXANDERPLATZ", enName: "FERNSEHTURM TV TOWER • ALEX", streets: { ew: "Karl-Liebknecht-Str.", ns: "Alexanderstraße", stop: "Alexanderplatz U2/U5/U8" }, stationLabel: "ALEXANDERPLATZ • FEX/U2/U5/U8/S3/S5/S7/S9", metroLines: ["FEX", "U2", "U5", "U8", "S3", "S5", "S7", "S9"], water: null },
        { id: "kudamm", col: 1, row: 3, code: "ZOO", shortLabel: "KU'DAMM • ZOO", enName: "CHARLOTTENBURG • KURFÜRSTENDAMM", streets: { ew: "Kurfürstendamm", ns: "Tauentzienstraße", stop: "Zoologischer Garten / Ku'damm" }, stationLabel: "ZOO / KU'DAMM • U1/U2/U3/U4/U7/U9/S41", metroLines: ["U1", "U2", "U3", "U4", "U7", "U9", "S3", "S5", "S7", "S9", "S41"], water: null },
        { id: "potsdamer", col: 3, row: 3, code: "POTSD", shortLabel: "POTSDAMER PL.", enName: "POTSDAMER PLATZ • KULTURFORUM", streets: { ew: "Leipziger Straße", ns: "Potsdamer Platz", stop: "Potsdamer Platz U2/S1/S2" }, stationLabel: "POTSDAMER PLATZ • U2/U4/U6/S1/S2", metroLines: ["U2", "U4", "U6", "S1", "S2"], water: null },
        { id: "kreuzberg", col: 5, row: 3, code: "KREUZ", shortLabel: "KREUZBERG", enName: "OBERBAUMBRÜCKE • WARSCHAUER STR.", streets: { ew: "Skalitzer Straße", ns: "Warschauer Straße", stop: "Warschauer Str. / Kottbusser" }, stationLabel: "KREUZBERG • U1/U3/U7/U8/S41/FEX", metroLines: ["U1", "U3", "U7", "U8", "S41", "FEX"], water: { name: "SPREE", color: "#0d9488", bridgeName: "🌉 OBERBAUMBRÜCKE" } },
        { id: "ber_airport", col: 6, row: 4, code: "BER", isAirport: true, shortLabel: "FLUGHAFEN BER", enName: "BERLIN BRANDENBURG INT'L (BER)", streets: { ew: "Willy-Brandt-Platz", ns: "Autobahn A113", stop: "Flughafen BER FEX/S9" }, stationLabel: "✈ FLUGHAFEN BERLIN (BER) • FLÜGE", expressBadge: "FEX BER", metroLines: ["FEX", "S9"], water: null }
      ],
      metroLines: [
        { code: "FEX", num: "FEX", name: "FLUGHAFEN-EXPRESS FEX (HBF–ALEX–BER)", color: "#dc2626", isExpress: true, districts: ["berlin_hbf", "alexanderplatz", "kreuzberg", "ber_airport"] },
        { code: "U1", num: "U1", name: "U-BAHN U1 (KU'DAMM–KREUZBERG)", color: "#62ad2d", districts: ["kudamm", "kreuzberg"] },
        { code: "U2", num: "U2", name: "U-BAHN U2 (ZOO–POTSDAMER–ALEX)", color: "#da421e", districts: ["kudamm", "potsdamer", "alexanderplatz"] },
        { code: "U3", num: "U3", name: "U-BAHN U3 (WITTENBERGPL–KREUZBERG)", color: "#007a5b", districts: ["kudamm", "kreuzberg"] },
        { code: "U4", num: "U4", name: "U-BAHN U4 (NOLLENDORFPLATZ)", color: "#f0d722", districts: ["kudamm", "potsdamer"] },
        { code: "U5", num: "U5", name: "U-BAHN U5 (HBF–BRANDENBURGER–ALEX)", color: "#7e5330", districts: ["berlin_hbf", "mitte", "alexanderplatz"] },
        { code: "U6", num: "U6", name: "U-BAHN U6 (FRIEDRICHSTR–MITTE)", color: "#8c6dab", districts: ["mitte", "potsdamer"] },
        { code: "U7", num: "U7", name: "U-BAHN U7 (CHARLOTTENBURG–KREUZBERG)", color: "#528dba", districts: ["kudamm", "kreuzberg"] },
        { code: "U8", num: "U8", name: "U-BAHN U8 (ALEXANDERPLATZ–KREUZBERG)", color: "#224f86", districts: ["alexanderplatz", "kreuzberg"] },
        { code: "U9", num: "U9", name: "U-BAHN U9 (ZOO / KU'DAMM)", color: "#f3791d", districts: ["kudamm"] },
        { code: "S41", num: "S41", name: "S-BAHN RINGBAHN S41/S42", color: "#ad5937", districts: ["kudamm", "berlin_hbf", "kreuzberg"] },
        { code: "S1", num: "S1", name: "S-BAHN S1 NORD-SÜD", color: "#da6ba2", districts: ["mitte", "potsdamer"] },
        { code: "S2", num: "S2", name: "S-BAHN S2 NORD-SÜD", color: "#007734", districts: ["mitte", "potsdamer"] },
        { code: "S3", num: "S3", name: "S-BAHN S3 STADTBAHN", color: "#0066ad", districts: ["kudamm", "berlin_hbf", "mitte", "alexanderplatz"] },
        { code: "S5", num: "S5", name: "S-BAHN S5 STADTBAHN", color: "#eb7405", districts: ["kudamm", "berlin_hbf", "mitte", "alexanderplatz"] },
        { code: "S7", num: "S7", name: "S-BAHN S7 STADTBAHN", color: "#816da6", districts: ["kudamm", "berlin_hbf", "mitte", "alexanderplatz"] },
        { code: "S9", num: "S9", name: "S-BAHN S9 (STADTBAHN–BER AIRPORT)", color: "#992746", districts: ["kudamm", "berlin_hbf", "mitte", "alexanderplatz", "ber_airport"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#2b4d34",
        lands: [],
        rivers: [{ pts: [[0.06, 0.34], [0.28, 0.30], [0.46, 0.44], [0.68, 0.56], [0.94, 0.72]], w: 3.0 }],
        rings: [{ c0: 1.0, c1: 5.2, r0: 0.85, r1: 3.35, col: "#facc15", label: "S-RING" }],
        waterLabels: [{ text: "SPREE", u: 0.74, v: 0.52 }]
      }
    },
    123: { // VIENNA — NW-to-SE Danube + Donaukanal, Ringstraße Inner Loop, Schönbrunn SW, VIE SE
      transitTitle: "🇦🇹 WIENER LINIEN • U1/U2/U3/U4/U6 & CAT", transitAgency: "CAT & S7 VIE • ALL U-BAHN U1/U2/U3/U4/U6 • TRAM 1", transitColor: "#dc2626",
      waterCells: ["4_0", "5_2"],
      ring: { c0: 2, c1: 4, r0: 1, r1: 3, label: "RINGSTRASSE" },
      arterials: [{ ew: [1, 5, 2] }, { ns: [3, 1, 3] }, { ew: [3, 6, 4] }],
      districts: [
        { id: "stephansplatz", col: 3, row: 2, code: "DOM", isPrimary: true, shortLabel: "STEPHANSPLATZ", enName: "STEPHANSDOM • INNERE STADT", streets: { ew: "Ringstraße", ns: "Kärntner Straße", stop: "Stephansplatz U1/U3" }, stationLabel: "STEPHANSPLATZ • U1/U2/U3/U4", metroLines: ["U1", "U2", "U3", "U4", "TR1"], water: null },
        { id: "wien_hbf", col: 3, row: 3, code: "HBF", shortLabel: "WIEN HBF", enName: "HAUPTBAHNHOF • BELVEDERE", streets: { ew: "Wiedner Gürtel", ns: "Favoritenstraße", stop: "Wien Hbf U1/Railjet" }, stationLabel: "WIEN HBF • U1/CAT/S7", metroLines: ["U1", "CAT", "S7"], water: null },
        { id: "prater", col: 4, row: 1, code: "PRAT", shortLabel: "PRATER • WIEN MITTE", enName: "RIESENRAD • DONAUKANAL", streets: { ew: "Praterstraße", ns: "Ausstellungsstr.", stop: "Praterstern / Wien Mitte" }, stationLabel: "PRATER / MITTE • U1/U2/U3/U4/CAT/S7", metroLines: ["CAT", "S7", "U1", "U2", "U3", "U4", "TR1"], water: { name: "DONAUKANAL", color: "#0284c7", bridgeName: "🌉 SCHWEDENBRÜCKE" } },
        { id: "schoenbrunn", col: 1, row: 3, code: "SCHÖN", shortLabel: "SCHÖNBRUNN", enName: "SCHLOSS SCHÖNBRUNN PALACE", streets: { ew: "Schönbrunner Str.", ns: "Grünbergstraße", stop: "Schönbrunn U4/U6" }, stationLabel: "SCHÖNBRUNN • U4/U6", metroLines: ["U4", "U6"], water: null },
        { id: "westbahnhof", col: 2, row: 2, code: "WEST", shortLabel: "MUSEUMSQUARTIER", enName: "WESTBAHNHOF • MARIAHILF", streets: { ew: "Mariahilfer Str.", ns: "Neubaugürtel", stop: "Westbahnhof U3/U6" }, stationLabel: "WESTBAHNHOF • U2/U3/U4/U6", metroLines: ["U2", "U3", "U4", "U6", "TR1"], water: null },
        { id: "donaucity", col: 5, row: 1, code: "DONAU", shortLabel: "DONAUCITY • UNO", enName: "DONAUINSEL • UNO CITY", streets: { ew: "Wagramer Straße", ns: "Donau-City-Str.", stop: "Kaisermühlen U1/U2" }, stationLabel: "DONAUCITY • U1/U2", metroLines: ["U1", "U2"], water: { name: "DONAU (DANUBE)", color: "#0284c7", bridgeName: "🌉 REICHSBRÜCKE" } },
        { id: "vie_airport", col: 6, row: 4, code: "VIE", isAirport: true, shortLabel: "FLUGHAFEN VIE", enName: "VIENNA INT'L AIRPORT (VIE)", streets: { ew: "Flughafenstraße", ns: "Ostautobahn A4", stop: "Flughafen Wien CAT/S7" }, stationLabel: "✈ FLUGHAFEN WIEN (VIE) • FLÜGE", expressBadge: "CAT AIRPORT", metroLines: ["CAT", "S7"], water: null }
      ],
      metroLines: [
        { code: "CAT", num: "CAT", name: "CITY AIRPORT TRAIN (WIEN–VIE)", color: "#16a34a", isExpress: true, districts: ["prater", "wien_hbf", "vie_airport"] },
        { code: "S7", num: "S7", name: "S-BAHN S7 FLUGHAFEN WIEN", color: "#38bdf8", isExpress: true, districts: ["prater", "wien_hbf", "vie_airport"] },
        { code: "U1", num: "U1", name: "U-BAHN U1 (DONAUCITY–DOM–HBF)", color: "#e30613", districts: ["donaucity", "prater", "stephansplatz", "wien_hbf"] },
        { code: "U2", num: "U2", name: "U-BAHN U2 (MUSEUMSQUARTIER–PRATER–DONAU)", color: "#9333ea", districts: ["westbahnhof", "stephansplatz", "prater", "donaucity"] },
        { code: "U3", num: "U3", name: "U-BAHN U3 (WESTBHF–STEPHANSPLATZ–MITTE)", color: "#f97316", districts: ["westbahnhof", "stephansplatz", "prater"] },
        { code: "U4", num: "U4", name: "U-BAHN U4 (SCHÖNBRUNN–MITTE)", color: "#009640", districts: ["schoenbrunn", "westbahnhof", "stephansplatz", "prater"] },
        { code: "U6", num: "U6", name: "U-BAHN U6 GÜRTEL (WESTBHF–SCHÖNBRUNN)", color: "#9d6233", districts: ["westbahnhof", "schoenbrunn"] },
        { code: "TR1", num: "1", name: "WIENER RINGSTRASSE TRAM 1", color: "#b91c1c", districts: ["westbahnhof", "stephansplatz", "prater"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#2b5236",
        lands: [],
        rivers: [
          { pts: [[0.54, 0.02], [0.68, 0.24], [0.80, 0.50], [0.94, 0.80]], w: 5.0 },
          { pts: [[0.46, 0.04], [0.54, 0.30], [0.64, 0.54], [0.80, 0.78]], w: 2.0 }
        ],
        rings: [{ c0: 2.1, c1: 4.1, r0: 1.2, r1: 2.9, col: "#dc2626", label: "RING" }],
        waterLabels: [{ text: "DONAU", u: 0.74, v: 0.22 }]
      }
    },
    111: { // ROME — S-curving Tiber River, Vatican West, Colosseo/Termini East, Circular GRA Ring, FCO SW Coast
      transitTitle: "🇮🇹 ROMA ATAC METRO & LEONARDO", transitAgency: "LEONARDO FCO • METRO A • METRO B • METRO C", transitColor: "#c2410c",
      waterCells: ["0_3"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "GRA RING" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [4, 2, 4] }, { ew: [0, 4, 4] }],
      districts: [
        { id: "colosseo", col: 4, row: 2, code: "COLOS", isPrimary: true, shortLabel: "COLOSSEO", enName: "COLOSSEUM • FORI IMPERIALI", streets: { ew: "Via Fori Imperiali", ns: "Via Claudia", stop: "Colosseo Metro B" }, stationLabel: "COLOSSEO • METRO B/C", metroLines: ["MB", "MC"], water: null },
        { id: "termini", col: 5, row: 2, code: "TERM", shortLabel: "ROMA TERMINI", enName: "ROMA TERMINI • FRECCIAROSSA", streets: { ew: "Via Cavour", ns: "Piazza Cinquecento", stop: "Roma Termini A/B" }, stationLabel: "ROMA TERMINI • LEO/MA/MB", metroLines: ["LEO", "MA", "MB"], water: null },
        { id: "pantheon", col: 3, row: 2, code: "PANT", shortLabel: "PANTHEON • NAVONA", enName: "PIAZZA VENEZIA • TREVI", streets: { ew: "Corso Vittorio Em.", ns: "Via del Corso", stop: "Piazza Venezia" }, stationLabel: "PANTHEON • METRO C", metroLines: ["MC", "MA"], water: null },
        { id: "vatican", col: 2, row: 1, code: "VATIC", shortLabel: "VATICAN • S.PIETRO", enName: "ST PETER'S BASILICA • CASTEL S.ANGELO", streets: { ew: "Via Conciliazione", ns: "Viale Vaticano", stop: "Ottaviano Metro A" }, stationLabel: "SAN PIETRO • METRO A", metroLines: ["MA"], water: { name: "FIUME TEVERE (TIBER)", color: "#0d9488", bridgeName: "🌉 PONTE SANT'ANGELO" } },
        { id: "trastevere", col: 2, row: 3, code: "TRAST", shortLabel: "TRASTEVERE", enName: "TRASTEVERE • TIBER WEST BANK", streets: { ew: "Viale Trastevere", ns: "Lungotevere", stop: "Roma Trastevere FL1" }, stationLabel: "TRASTEVERE • TIBER TRAM 8", metroLines: ["LEO", "MC"], water: { name: "FIUME TEVERE (TIBER)", color: "#0d9488", bridgeName: "🌉 PONTE SISTO" } },
        { id: "eur", col: 4, row: 4, code: "EUR", shortLabel: "EUR • PALAZZO", enName: "EUR DISTRICT (SOUTH)", streets: { ew: "Via Cristoforo Col.", ns: "Viale Europa", stop: "EUR Fermi Metro B" }, stationLabel: "EUR • METRO B", metroLines: ["MB"], water: null },
        { id: "fco_airport", col: 0, row: 4, code: "FCO", isAirport: true, shortLabel: "FIUMICINO FCO", enName: "ROME FIUMICINO INT'L (FCO)", streets: { ew: "Via Aeroporto FCO", ns: "Autostrada A91", stop: "Fiumicino Aeroporto" }, stationLabel: "✈ ROMA FIUMICINO (FCO) • VOLI", expressBadge: "LEONARDO FCO", metroLines: ["LEO"], water: { name: "TYRRHENIAN SEA", color: "#0284c7", bridgeName: "🌉 OSTIA CAUSEWAY" } }
      ],
      metroLines: [
        { code: "LEO", num: "LEO", name: "LEONARDO EXPRESS (TERMINI–FCO)", color: "#dc2626", isExpress: true, districts: ["termini", "trastevere", "fco_airport"] },
        { code: "FL1", num: "FL1", name: "FL1 REGIONAL (FCO–TRASTEVERE)", color: "#0284c7", isExpress: true, districts: ["fco_airport", "trastevere"] },
        { code: "MA", num: "M A", name: "METRO A (VATICAN–PANTHEON–TERMINI)", color: "#f97316", districts: ["vatican", "pantheon", "termini"] },
        { code: "MB", num: "M B", name: "METRO B (TERMINI–COLOSSEO–EUR)", color: "#1d4ed8", districts: ["termini", "colosseo", "eur"] },
        { code: "MB1", num: "MB1", name: "METRO B1 BRANCH (COLOSSEO–TERMINI)", color: "#2563eb", districts: ["termini", "colosseo", "eur"] },
        { code: "MC", num: "M C", name: "METRO C (COLOSSEO–PANTHEON)", color: "#16a34a", districts: ["colosseo", "pantheon", "trastevere"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#3f5332",
        lands: [],
        rivers: [{ pts: [[0.42, 0.02], [0.36, 0.24], [0.40, 0.44], [0.34, 0.66], [0.22, 0.88], [0.06, 0.96]], w: 3.4 }],
        rings: [{ c0: 1.4, c1: 5.5, r0: 0.7, r1: 3.7, col: "#22c55e", label: "GRA" }],
        waterLabels: [{ text: "TEVERE", u: 0.32, v: 0.56 }]
      }
    },
    112: { // MILAN — Concentric City Rings around Duomo, Navigli SW, Porta Nuova/Centrale NE, MXP NW
      transitTitle: "🇮🇹 MILANO ATM • ALL M1–M5 & MXP", transitAgency: "MALPENSA EXP • M1 RED • M2 GRN • M3 YEL • M4 BLU • M5 LILAC", transitColor: "#dc2626",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "TANGENZIALE" },
      arterials: [{ ew: [1, 4, 2] }, { ns: [3, 1, 3] }, { ew: [0, 3, 0] }],
      districts: [
        { id: "duomo", col: 3, row: 2, code: "DUOMO", isPrimary: true, shortLabel: "DUOMO • GALLERIA", enName: "DUOMO DI MILANO • SAN BABILA • LA SCALA", streets: { ew: "Corso Vittorio Em.", ns: "Via Torino", stop: "Duomo / San Babila M1/M3/M4" }, stationLabel: "DUOMO • M1/M3/M4/TRAM 1", metroLines: ["M1", "M3", "M4"], water: null },
        { id: "centrale", col: 4, row: 1, code: "CENTR", shortLabel: "MILANO CENTRALE", enName: "MILANO CENTRALE • FRECCIAROSSA", streets: { ew: "Piazza Duca d'Aosta", ns: "Via Vittor Pisani", stop: "Centrale FS M2/M3" }, stationLabel: "MILANO CENTRALE • MXP/M2/M3", metroLines: ["MXP", "M2", "M3"], water: null },
        { id: "castello", col: 2, row: 2, code: "CAST", shortLabel: "CASTELLO • CADORNA", enName: "CASTELLO SFORZESCO • SANT'AMBROGIO", streets: { ew: "Foro Buonaparte", ns: "Via Dante", stop: "Cadorna FN M1/M2/M4" }, stationLabel: "CADORNA • MXP/M1/M2/M4", metroLines: ["MXP", "M1", "M2", "M4"], water: null },
        { id: "porta_nuova", col: 3, row: 1, code: "GARIB", shortLabel: "PORTA NUOVA", enName: "BOSCO VERTICALE • GARIBALDI", streets: { ew: "Corso Como", ns: "Via Melchiorre Gioia", stop: "Garibaldi FS M2/M5" }, stationLabel: "GARIBALDI • MXP/M2/M5", metroLines: ["MXP", "M2", "M5"], water: null },
        { id: "navigli", col: 2, row: 3, code: "NAVIG", shortLabel: "NAVIGLI CANALS", enName: "NAVIGLIO GRANDE • DARSENA", streets: { ew: "Alzaia Naviglio Gr.", ns: "Corso Porta Ticinese", stop: "Porta Genova M2/M4" }, stationLabel: "NAVIGLI • M2/M4", metroLines: ["M2", "M4"], water: { name: "NAVIGLI CANALS", color: "#0d9488", bridgeName: "🌉 PONTE DI FERRO" } },
        { id: "san_siro", col: 1, row: 2, code: "SIRO", shortLabel: "SAN SIRO", enName: "STADIO SAN SIRO • LOTTO", streets: { ew: "Via Federico Tesio", ns: "Piazzale Lotto", stop: "San Siro Stadio M5/M1" }, stationLabel: "SAN SIRO • M1/M5", metroLines: ["M1", "M5"], water: null },
        { id: "mxp_airport", col: 0, row: 0, code: "MXP", isAirport: true, shortLabel: "MALPENSA MXP", enName: "MILAN MALPENSA INT'L (MXP)", streets: { ew: "SS336 Malpensa", ns: "Terminal 1 MXP", stop: "Malpensa T1 Express" }, stationLabel: "✈ MILANO MALPENSA (MXP) • VOLI", expressBadge: "MALPENSA EXP", metroLines: ["MXP"], water: null }
      ],
      metroLines: [
        { code: "MXP", num: "MXP", name: "MALPENSA EXPRESS (CENTRALE–CADORNA–MXP)", color: "#b91c1c", isExpress: true, districts: ["centrale", "porta_nuova", "castello", "mxp_airport"] },
        { code: "M1", num: "M1", name: "METRO M1 ROSSA (DUOMO–CASTELLO–SIRO)", color: "#dc2626", districts: ["san_siro", "castello", "duomo"] },
        { code: "M2", num: "M2", name: "METRO M2 VERDE (CENTRALE–NAVIGLI)", color: "#16a34a", districts: ["centrale", "porta_nuova", "castello", "navigli"] },
        { code: "M3", num: "M3", name: "METRO M3 GIALLA (CENTRALE–DUOMO)", color: "#facc15", districts: ["centrale", "duomo"] },
        { code: "M4", num: "M4", name: "METRO M4 BLU (SAN BABILA–NAVIGLI–LINATE)", color: "#1d4ed8", districts: ["duomo", "castello", "navigli"] },
        { code: "M5", num: "M5", name: "METRO M5 LILLA (GARIBALDI–SAN SIRO)", color: "#a855f7", districts: ["porta_nuova", "san_siro"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#2e5235",
        lands: [],
        rivers: [{ pts: [[0.06, 0.88], [0.24, 0.72], [0.36, 0.66]], w: 2.6 }],
        rings: [
          { c0: 2.0, c1: 4.2, r0: 1.2, r1: 2.9, col: "#facc15", label: "BASTIONI" },
          { c0: 1.0, c1: 5.2, r0: 0.7, r1: 3.5, col: "#22c55e", label: "A51" }
        ],
        waterLabels: [{ text: "NAVIGLI", u: 0.22, v: 0.82 }]
      }
    },
    114: { // MADRID — Castellana N-S Spine, Retiro Park E, Manzanares W, Oval M-30 Ring, Barajas MAD NE
      transitTitle: "🇪🇸 METRO DE MADRID • ALL L1–L12 & R", transitAgency: "L8 BARAJAS • ALL 12 METRO LINES (L1–L12) • RAMAL R", transitColor: "#1d4ed8",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "M-30 RING" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [3, 0, 3] }, { ew: [3, 6, 1] }],
      districts: [
        { id: "sol", col: 3, row: 2, code: "SOL", isPrimary: true, shortLabel: "PUERTA DEL SOL", enName: "GRAN VÍA • PLAZA MAYOR", streets: { ew: "Gran Vía", ns: "Calle de Alcalá", stop: "Sol / Gran Vía" }, stationLabel: "SOL / GRAN VÍA • L1/L2/L3/L5/L10", metroLines: ["L1", "L2", "L3", "L5", "L10"], water: null },
        { id: "atocha", col: 4, row: 3, code: "ATOCH", shortLabel: "ATOCHA AVE", enName: "MADRID ATOCHA • PRADO SOUTH", streets: { ew: "Paseo del Prado", ns: "Ronda de Atocha", stop: "Estación del Arte / Atocha" }, stationLabel: "ATOCHA AVE • L1/L3/L11/L12", metroLines: ["L1", "L3", "L11", "L12"], water: null },
        { id: "retiro", col: 4, row: 2, code: "RETIR", shortLabel: "RETIRO • PRADO", enName: "PARQUE DEL RETIRO • PUERTA ALCALÁ", streets: { ew: "Calle de Alcalá", ns: "Paseo del Prado", stop: "Retiro / Príncipe de Vergara" }, stationLabel: "RETIRO • L2/L4/L9", metroLines: ["L2", "L4", "L9"], water: null },
        { id: "palacio", col: 2, row: 2, code: "PALAC", shortLabel: "PALACIO REAL", enName: "ROYAL PALACE • ÓPERA • PL. ESPAÑA", streets: { ew: "Calle Mayor", ns: "Calle de Bailén", stop: "Ópera / Pl. España" }, stationLabel: "PALACIO / ÓPERA • L2/L3/L5/L6/L10/R", metroLines: ["L2", "L3", "L5", "L6", "L10", "R"], water: null },
        { id: "chamartin", col: 3, row: 0, code: "BERN", shortLabel: "CHAMARTÍN", enName: "SANTIAGO BERNABÉU • CASTELLANA", streets: { ew: "Concha Espina", ns: "Paseo Castellana", stop: "Nuevos Ministerios / Chamartín" }, stationLabel: "CHAMARTÍN • L1/L6/L7/L8/L9/L10", metroLines: ["L8", "L1", "L6", "L7", "L9", "L10"], water: null },
        { id: "salamanca", col: 5, row: 2, code: "SALAM", shortLabel: "SALAMANCA", enName: "BARRIO DE SALAMANCA • GOYA • AV. AMÉRICA", streets: { ew: "Calle de Goya", ns: "Calle de Serrano", stop: "Goya / Avenida América" }, stationLabel: "SALAMANCA • L2/L4/L6/L7/L9", metroLines: ["L2", "L4", "L6", "L7", "L9"], water: null },
        { id: "mad_airport", col: 6, row: 1, code: "MAD", isAirport: true, shortLabel: "BARAJAS MAD", enName: "MADRID BARAJAS INT'L (MAD • T4)", streets: { ew: "Autovía M-11", ns: "Terminal T4 MAD", stop: "Aeropuerto T4 L8" }, stationLabel: "✈ MADRID BARAJAS (MAD) • VUELOS", expressBadge: "METRO L8 MAD", metroLines: ["L8"], water: null }
      ],
      metroLines: [
        { code: "L8", num: "L8", name: "METRO L8 (CHAMARTÍN–BARAJAS MAD)", color: "#ec4899", isExpress: true, districts: ["chamartin", "mad_airport"] },
        { code: "L1", num: "L1", name: "METRO L1 (CHAMARTÍN–SOL–ATOCHA)", color: "#38bdf8", districts: ["chamartin", "sol", "atocha"] },
        { code: "L2", num: "L2", name: "METRO L2 (PALACIO–SOL–RETIRO–SALAMANCA)", color: "#dc2626", districts: ["palacio", "sol", "retiro", "salamanca"] },
        { code: "L3", num: "L3", name: "METRO L3 YELLOW (PL. ESPAÑA–SOL–ATOCHA)", color: "#facc15", districts: ["palacio", "sol", "atocha"] },
        { code: "L4", num: "L4", name: "METRO L4 BROWN (RETIRO–SALAMANCA)", color: "#92400e", districts: ["retiro", "salamanca"] },
        { code: "L5", num: "L5", name: "METRO L5 GREEN (ÓPERA–GRAN VÍA)", color: "#84cc16", districts: ["palacio", "sol"] },
        { code: "L6", num: "L6", name: "METRO L6 CIRCULAR", color: "#64748b", districts: ["palacio", "chamartin", "salamanca"] },
        { code: "L7", num: "L7", name: "METRO L7 ORANGE (CASTELLANA–SALAMANCA)", color: "#f97316", districts: ["chamartin", "salamanca"] },
        { code: "L9", num: "L9", name: "METRO L9 PURPLE (CHAMARTÍN–RETIRO–SALAMANCA)", color: "#9333ea", districts: ["chamartin", "retiro", "salamanca"] },
        { code: "L10", num: "L10", name: "METRO L10 CASTELLANA", color: "#1d4ed8", districts: ["chamartin", "sol", "palacio"] },
        { code: "L11", num: "L11", name: "METRO L11 SOUTH (ATOCHA–PLAZA ELÍPTICA)", color: "#15803d", districts: ["atocha"] },
        { code: "L12", num: "L12", name: "METRO L12 METROSUR", color: "#a16207", districts: ["atocha"] },
        { code: "R", num: "R", name: "METRO RAMAL (ÓPERA–PRÍNCIPE PÍO)", color: "#0284c7", districts: ["palacio"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#4e5332",
        lands: [],
        rivers: [{ pts: [[0.18, 0.14], [0.22, 0.48], [0.30, 0.82], [0.40, 0.96]], w: 2.2 }],
        rings: [{ c0: 1.5, c1: 5.2, r0: 0.7, r1: 3.4, col: "#22c55e", label: "M-30" }],
        waterLabels: [{ text: "RETIRO", u: 0.64, v: 0.56 }]
      }
    },
    115: { // BARCELONA — Diagonal SW-to-NE Mediterranean Coast (SE), Collserola NW, Eixample Grid, El Prat BCN SW
      transitTitle: "🇪🇸 BARCELONA TMB/FGC • ALL L1–L11", transitAgency: "L9 SUD BCN • ALL METRO LINES L1–L11 (L9N/L10N/S)", transitColor: "#dc2626",
      waterCells: ["5_3", "6_2", "6_3", "4_4", "5_4", "6_4"],
      ring: { c0: 1, c1: 4, r0: 1, r1: 3, label: "B-10 RONDA" },
      arterials: [{ ew: [2, 4, 2] }, { ew: [0, 4, 3] }, { ns: [3, 1, 3] }],
      districts: [
        { id: "catalunya", col: 3, row: 2, code: "CATAL", isPrimary: true, shortLabel: "PL. CATALUNYA", enName: "LAS RAMBLAS • EIXAMPLE • GÒTIC", streets: { ew: "Gran Via / Diagonal", ns: "Passeig de Gràcia", stop: "Plaça Catalunya L1/L3/L6/L7" }, stationLabel: "PLAÇA CATALUNYA • L1/L2/L3/L4/L6/L7", metroLines: ["L1", "L2", "L3", "L4", "L6", "L7"], water: null },
        { id: "sagrada", col: 4, row: 1, code: "SAGRA", shortLabel: "SAGRADA FAMÍLIA", enName: "GAUDÍ SAGRADA FAMÍLIA • EIXAMPLE", streets: { ew: "Carrer de Mallorca", ns: "Av. Gaudí", stop: "Sagrada Família L2/L5" }, stationLabel: "SAGRADA FAMÍLIA • L2/L5/L9N/L10N/L11", metroLines: ["L2", "L5", "L9N", "L10N", "L11"], water: null },
        { id: "barceloneta", col: 4, row: 3, code: "PORT", shortLabel: "BARCELONETA", enName: "PORT VELL • MEDITERRANEAN BEACH", streets: { ew: "Passeig Marítim", ns: "Passeig Joan de Borbó", stop: "Barceloneta L4" }, stationLabel: "BARCELONETA • L4 YELLOW / L3", metroLines: ["L4", "L3"], water: { name: "MEDITERRANEAN SEA", color: "#0284c7", bridgeName: "🌉 PORT VELL BRIDGE" } },
        { id: "sants", col: 2, row: 2, code: "SANTS", shortLabel: "BARCELONA SANTS", enName: "SANTS ESTACIÓ • AVE HIGH-SPEED", streets: { ew: "Av. Roma", ns: "Carrer Tarragona", stop: "Sants Estació L3/L5/L9S" }, stationLabel: "SANTS AVE • L3/L5/L9S/L10S", metroLines: ["L3", "L5", "L9S", "L10S"], water: null },
        { id: "montjuic", col: 2, row: 3, code: "MONTJ", shortLabel: "MONTJUÏC", enName: "PLAÇA ESPANYA • MAGIC FOUNTAIN", streets: { ew: "Av. Paral·lel", ns: "Av. Reina Maria Cr.", stop: "Espanya L1/L3/L8" }, stationLabel: "PLAÇA ESPANYA • L1/L3/L8/L9S/L10S", metroLines: ["L1", "L3", "L8", "L9S", "L10S"], water: null },
        { id: "gracia", col: 3, row: 1, code: "GÜELL", shortLabel: "PARK GÜELL", enName: "GRÀCIA • PARK GÜELL HILLS", streets: { ew: "Travessera de Dalt", ns: "Carrer Gran de Gràcia", stop: "Gràcia / Lesseps L3/L6/L7" }, stationLabel: "GRÀCIA • L3/L6/L7/L11", metroLines: ["L3", "L6", "L7", "L11"], water: null },
        { id: "bcn_airport", col: 0, row: 4, code: "BCN", isAirport: true, shortLabel: "EL PRAT BCN", enName: "BARCELONA EL PRAT INT'L (BCN)", streets: { ew: "Autovia C-31", ns: "Terminal T1 BCN", stop: "Aeroport T1 L9 Sud" }, stationLabel: "✈ BARCELONA EL PRAT (BCN) • VUELOS", expressBadge: "METRO L9 BCN", metroLines: ["L9S", "L10S"], water: { name: "MEDITERRANEAN SEA", color: "#0284c7", bridgeName: "🌉 EL PRAT COAST" } }
      ],
      metroLines: [
        { code: "L9S", num: "L9S", name: "METRO L9 SUD (BCN AIRPORT–SANTS)", color: "#f97316", isExpress: true, districts: ["bcn_airport", "montjuic", "sants"] },
        { code: "L1", num: "L1", name: "METRO L1 RED (ESPANYA–CATALUNYA)", color: "#e2231a", districts: ["montjuic", "catalunya"] },
        { code: "L2", num: "L2", name: "METRO L2 PURPLE (CATALUNYA–SAGRADA)", color: "#9c4099", districts: ["catalunya", "sagrada"] },
        { code: "L3", num: "L3", name: "METRO L3 GREEN (GRÀCIA–RAMBLAS–SANTS)", color: "#3aaa35", districts: ["gracia", "catalunya", "barceloneta", "montjuic", "sants"] },
        { code: "L4", num: "L4", name: "METRO L4 YELLOW (PASSEIG GRÀCIA–BARCELONETA)", color: "#facc15", districts: ["catalunya", "barceloneta"] },
        { code: "L5", num: "L5", name: "METRO L5 BLUE (SANTS–SAGRADA)", color: "#0075c9", districts: ["sants", "sagrada"] },
        { code: "L6", num: "L6", name: "FGC L6 SARRIÀ (CATALUNYA–GRÀCIA)", color: "#7986cb", districts: ["catalunya", "gracia"] },
        { code: "L7", num: "L7", name: "FGC L7 TIBIDABO (CATALUNYA–GRÀCIA)", color: "#9a4c28", districts: ["catalunya", "gracia"] },
        { code: "L8", num: "L8", name: "FGC L8 LLOBREGAT (PL. ESPANYA)", color: "#e91e63", districts: ["montjuic"] },
        { code: "L9N", num: "L9N", name: "METRO L9 NORD (LA SAGRERA–SAGRADA)", color: "#fb923c", districts: ["sagrada"] },
        { code: "L10N", num: "10N", name: "METRO L10 NORD (GORG–SAGRERA)", color: "#00a0df", districts: ["sagrada"] },
        { code: "L10S", num: "10S", name: "METRO L10 SUD (ZONA FRANCA–SANTS)", color: "#38bdf8", districts: ["bcn_airport", "montjuic", "sants"] },
        { code: "L11", num: "L11", name: "METRO L11 LIGHT METRO (TRINITAT NOVA)", color: "#a3e635", districts: ["gracia", "sagrada"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#3f5734",
        lands: [[[0, 0], [0.96, 0], [0.80, 0.34], [0.64, 0.58], [0.46, 0.78], [0.24, 0.96], [0, 1]]],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "MEDITERRANEAN SEA", u: 0.78, v: 0.78 }]
      }
    },
    116: { // LISBON — Wide Tagus Estuary (South & East), Belém Far SW, Oriente NE, LIS Airport North
      transitTitle: "🇵🇹 METRO DE LISBOA & TRAM 28", transitAgency: "VERMELHA LIS • AZUL • VERDE • AMARELA • TRAM 28", transitColor: "#15803d",
      waterCells: ["0_4", "1_4", "2_4", "3_4", "4_4", "5_4", "6_4", "6_3"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "IP7" },
      arterials: [{ ew: [0, 5, 3] }, { ns: [3, 0, 3] }, { ew: [3, 5, 2] }],
      districts: [
        { id: "baixa", col: 3, row: 3, code: "BAIXA", isPrimary: true, shortLabel: "BAIXA • ROSSIO", enName: "PRAÇA DO COMÉRCIO • RUA AUGUSTA", streets: { ew: "Rua da Prata", ns: "Rua Augusta", stop: "Baixa-Chiado / Rossio" }, stationLabel: "BAIXA-CHIADO • AZUL/VERDE", metroLines: ["AZ", "VD", "T28"], water: { name: "RIO TEJO (TAGUS)", color: "#0284c7", bridgeName: "🌉 CAIS DAS COLUNAS" } },
        { id: "alfama", col: 4, row: 3, code: "ALFAM", shortLabel: "ALFAMA", enName: "CASTELO SÃO JORGE • TRAM 28", streets: { ew: "Rua dos Remédios", ns: "Calçada São Vicente", stop: "Santa Apolónia / Tram 28" }, stationLabel: "ALFAMA • TRAM 28 / AZUL", metroLines: ["AZ", "T28"], water: { name: "RIO TEJO", color: "#0284c7", bridgeName: "🌉 SANTA APOLÓNIA" } },
        { id: "bairro_alto", col: 2, row: 3, code: "CAIS", shortLabel: "CAIS DO SODRÉ", enName: "BAIRRO ALTO • PINK STREET", streets: { ew: "Av. 24 de Julho", ns: "Rua Alecrim", stop: "Cais do Sodré Verde" }, stationLabel: "CAIS DO SODRÉ • VERDE/T28", metroLines: ["VD", "T28"], water: { name: "RIO TEJO", color: "#0284c7", bridgeName: "🌉 PONTE 25 DE ABRIL" } },
        { id: "belem", col: 0, row: 3, code: "BELÉM", shortLabel: "TORRE DE BELÉM", enName: "BELÉM TOWER • JERÓNIMOS", streets: { ew: "Av. Brasília", ns: "Av. da Índia", stop: "Belém Tram 15E" }, stationLabel: "BELÉM • TAGUS WATERFRONT", metroLines: ["T28"], water: { name: "RIO TEJO • ATLANTIC", color: "#0284c7", bridgeName: "🌉 BELÉM WATERFRONT" } },
        { id: "pombal", col: 3, row: 2, code: "POMB", shortLabel: "MARQUÊS POMBAL", enName: "AVENIDA DA LIBERDADE", streets: { ew: "Av. Fontes Pereira", ns: "Av. da Liberdade", stop: "Marquês de Pombal" }, stationLabel: "MARQUÊS POMBAL • AZUL/AM", metroLines: ["AZ", "AM", "VM"], water: null },
        { id: "oriente", col: 5, row: 2, code: "ORIEN", shortLabel: "ORIENTE • EXPO", enName: "PARQUE DAS NAÇÕES • VASCO DA GAMA", streets: { ew: "Alameda Oceanos", ns: "Av. Dom João II", stop: "Gare do Oriente" }, stationLabel: "ORIENTE • LINHA VERMELHA", metroLines: ["VM"], water: { name: "MAR DA PALHA (TEJO)", color: "#0284c7", bridgeName: "🌉 PONTE VASCO DA GAMA" } },
        { id: "lis_airport", col: 3, row: 0, code: "LIS", isAirport: true, shortLabel: "AEROPORTO LIS", enName: "LISBON HUMBERTO DELGADO (LIS)", streets: { ew: "Alameda Comunidades", ns: "2ª Circular", stop: "Aeroporto Linha Vermelha" }, stationLabel: "✈ LISBOA AEROPORTO (LIS) • VOOS", expressBadge: "METRO VERM. LIS", metroLines: ["VM"], water: null }
      ],
      metroLines: [
        { code: "VM", num: "VM", name: "LINHA VERMELHA (LIS AIRPORT–ORIENTE)", color: "#dc2626", isExpress: true, districts: ["lis_airport", "oriente", "pombal"] },
        { code: "AZ", num: "AZ", name: "LINHA AZUL (POMBAL–BAIXA–ALFAMA)", color: "#1d4ed8", districts: ["pombal", "baixa", "alfama"] },
        { code: "VD", num: "VD", name: "LINHA VERDE (CAIS–BAIXA)", color: "#16a34a", districts: ["bairro_alto", "baixa"] },
        { code: "AM", num: "AM", name: "LINHA AMARELA", color: "#facc15", districts: ["pombal"] },
        { code: "T28", num: "28", name: "LISBON YELLOW TRAM 28E / 15E", color: "#eab308", districts: ["belem", "bairro_alto", "baixa", "alfama"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#3d5733",
        lands: [[[0, 0], [0.84, 0], [0.82, 0.42], [0.74, 0.66], [0.54, 0.72], [0.22, 0.74], [0, 0.74]]],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "RIO TEJO (TAGUS)", u: 0.48, v: 0.88 }]
      }
    },
    127: { // AMSTERDAM — IJ Waterfront (N), Concentric Semi-Circular Canal Belt, Amstel SE, Ring A10, Schiphol AMS SW
      transitTitle: "🇳🇱 AMSTERDAM GVB • ALL M50–M54 & NS", transitAgency: "NS SCHIPHOL • ALL METRO M50/M51/M52/M53/M54 • TRAM 2", transitColor: "#1d4ed8",
      waterCells: ["0_0", "1_0", "2_0", "4_0", "5_0", "6_0"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "RING A10" },
      arterials: [{ ns: [3, 0, 4] }, { ew: [2, 4, 2] }, { ew: [0, 3, 4] }],
      districts: [
        { id: "centraal", col: 3, row: 1, code: "AMS C", isPrimary: true, shortLabel: "CENTRAAL", enName: "AMSTERDAM CENTRAAL • IJ HARBOUR", streets: { ew: "Prins Hendrikkade", ns: "Damrak", stop: "Amsterdam Centraal" }, stationLabel: "CENTRAAL • NS/M51/M52/M53/M54/T2", metroLines: ["NS", "M51", "M52", "M53", "M54", "T2"], water: { name: "HET IJ WATERFRONT", color: "#0369a1", bridgeName: "🌉 IJ FERRY PIER" } },
        { id: "dam", col: 3, row: 2, code: "DAM", shortLabel: "DAM • GRACHTEN", enName: "DAM SQUARE • HERENGRACHT • WATERLOOPLEIN", streets: { ew: "Herengracht", ns: "Rokin", stop: "Rokin / Nieuwmarkt" }, stationLabel: "DAM / ROKIN • M51/M52/M53/M54/T2", metroLines: ["M51", "M52", "M53", "M54", "T2"], water: { name: "GRACHTENGORDEL", color: "#0369a1", bridgeName: "🌉 MAGERE BRUG" } },
        { id: "jordaan", col: 2, row: 2, code: "JORD", shortLabel: "JORDAAN", enName: "ANNE FRANK HOUSE • PRINSENGRACHT", streets: { ew: "Rozengracht", ns: "Prinsengracht", stop: "Westermarkt Tram 13" }, stationLabel: "JORDAAN • M50/M51/TRAM 2", metroLines: ["T2", "M50", "M51"], water: { name: "PRINSENGRACHT", color: "#0369a1", bridgeName: "🌉 LELIEGRACHT BRIDGE" } },
        { id: "museumplein", col: 3, row: 3, code: "MUSEU", shortLabel: "MUSEUMPLEIN", enName: "RIJKSMUSEUM • VAN GOGH MUSEUM", streets: { ew: "Stadhouderskade", ns: "Vijzelgracht", stop: "Vijzelgracht M52" }, stationLabel: "MUSEUMPLEIN • M52/M53/M54/T2", metroLines: ["M52", "M53", "M54", "T2"], water: null },
        { id: "noord", col: 3, row: 0, code: "NOORD", shortLabel: "AMSTERDAM NOORD", enName: "A'DAM LOOKOUT • NDSM WHARF", streets: { ew: "IJplein", ns: "Johan van Hasseltweg", stop: "Noorderpark M52" }, stationLabel: "NOORD • M52 / IJ FERRY", metroLines: ["M52"], water: { name: "HET IJ", color: "#0369a1", bridgeName: "🌉 IJ FREE FERRY" } },
        { id: "zuidas", col: 3, row: 4, code: "ZUID", shortLabel: "ZUIDAS", enName: "AMSTERDAM ZUID • WTC • ARENA", streets: { ew: "Strawinskylaan", ns: "Parnassusweg", stop: "Amsterdam Zuid NS/M50/M51/M52" }, stationLabel: "ZUIDAS • NS/M50/M51/M52/M54", metroLines: ["NS", "M50", "M51", "M52", "M54"], water: null },
        { id: "ams_airport", col: 0, row: 4, code: "AMS", isAirport: true, shortLabel: "SCHIPHOL AMS", enName: "AMSTERDAM SCHIPHOL INT'L (AMS)", streets: { ew: "Ceintuurbaan", ns: "A4 Schiphol", stop: "Schiphol Airport NS" }, stationLabel: "✈ AMSTERDAM SCHIPHOL (AMS) • FLIGHTS", expressBadge: "NS SCHIPHOL", metroLines: ["NS"], water: null }
      ],
      metroLines: [
        { code: "NS", num: "NS", name: "NS INTERCITY (CENTRAAL–ZUID–SCHIPHOL AMS)", color: "#facc15", isExpress: true, districts: ["centraal", "zuidas", "ams_airport"] },
        { code: "M50", num: "M50", name: "GVB METRO M50 RINGLIJN (GREEN)", color: "#16a34a", districts: ["jordaan", "zuidas"] },
        { code: "M51", num: "M51", name: "GVB METRO M51 RINGLIJN (ORANGE)", color: "#f97316", districts: ["centraal", "dam", "jordaan", "zuidas"] },
        { code: "M52", num: "M52", name: "GVB METRO M52 NOORD/ZUIDLIJN (BLUE)", color: "#0284c7", districts: ["noord", "centraal", "dam", "museumplein", "zuidas"] },
        { code: "M53", num: "M53", name: "GVB METRO M53 GAASPERPLASLIJN (RED)", color: "#dc2626", districts: ["centraal", "dam", "museumplein"] },
        { code: "M54", num: "M54", name: "GVB METRO M54 GEINLIJN (YELLOW)", color: "#eab308", districts: ["centraal", "dam", "museumplein", "zuidas"] },
        { code: "T2", num: "T2", name: "GVB TRAM 2 (CANAL BELT)", color: "#1d4ed8", districts: ["centraal", "dam", "jordaan", "museumplein"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#275336",
        lands: [],
        rivers: [
          { pts: [[0.02, 0.18], [0.34, 0.22], [0.56, 0.24], [0.98, 0.20]], w: 7.5 },
          { pts: [[0.34, 0.34], [0.42, 0.56], [0.58, 0.56], [0.66, 0.34]], w: 2.0 },
          { pts: [[0.28, 0.34], [0.38, 0.66], [0.62, 0.66], [0.72, 0.34]], w: 2.0 },
          { pts: [[0.54, 0.50], [0.62, 0.78], [0.68, 0.96]], w: 2.6 }
        ],
        rings: [{ c0: 1.4, c1: 5.2, r0: 0.9, r1: 3.6, col: "#22c55e", label: "RING A10" }],
        waterLabels: [{ text: "HET IJ", u: 0.78, v: 0.16 }, { text: "GRACHTEN", u: 0.50, v: 0.61 }]
      }
    },
    129: { // BRUSSELS — Pentagon Inner Ring (Petite Ceinture), Atomium NW, EU Quarter E, Midi SW, BRU NE
      transitTitle: "🇧🇪 BRUSSELS STIB/MIVB • M1/M2/M5/M6", transitAgency: "SNCB BRU • ALL METRO M1/M2/M5/M6 • PREMETRO T3/T4", transitColor: "#eab308",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "RING R0" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [3, 1, 3] }, { ew: [3, 6, 0] }],
      districts: [
        { id: "grand_place", col: 3, row: 2, code: "CENTR", isPrimary: true, shortLabel: "GRAND-PLACE", enName: "GRAND-PLACE • BRUXELLES-CENTRAL", streets: { ew: "Rue du Marché", ns: "Blvd Anspach", stop: "Gare Centrale M1/M5" }, stationLabel: "BRUXELLES-CENTRAL • M1/M5/T3/AIR", metroLines: ["AIR", "M1", "M5", "M2", "T3"], water: null },
        { id: "midi", col: 2, row: 3, code: "MIDI", shortLabel: "BRUXELLES-MIDI", enName: "MIDI / ZUID • EUROSTAR • THALYS", streets: { ew: "Av. Fonsny", ns: "Rue de France", stop: "Gare du Midi M2/M6/T3" }, stationLabel: "BRUXELLES-MIDI • M2/M6/T3/AIR", metroLines: ["AIR", "M2", "M6", "T3"], water: null },
        { id: "eu_quarter", col: 4, row: 2, code: "EU", shortLabel: "EU QUARTER", enName: "SCHUMAN • EUROPEAN PARLIAMENT", streets: { ew: "Rue de la Loi", ns: "Rond-Point Schuman", stop: "Schuman M1/M5" }, stationLabel: "SCHUMAN EU • M1/M5/AIR", metroLines: ["M1", "M5", "AIR"], water: null },
        { id: "atomium", col: 2, row: 0, code: "ATOM", shortLabel: "ATOMIUM • HEYSEL", enName: "ATOMIUM • MINI-EUROPE (NW)", streets: { ew: "Blvd du Centenaire", ns: "Av. de Madrid", stop: "Heysel / Heizel M6" }, stationLabel: "ATOMIUM • METRO M6", metroLines: ["M6"], water: null },
        { id: "louise", col: 3, row: 3, code: "LOUIS", shortLabel: "LOUISE • SABLON", enName: "AVENUE LOUISE • PALAIS DE JUSTICE", streets: { ew: "Av. de la Toison d'Or", ns: "Av. Louise", stop: "Louise M2/M6/T92" }, stationLabel: "LOUISE • M2/M6/TRAM 92", metroLines: ["M2", "M6", "T92"], water: null },
        { id: "nord", col: 3, row: 1, code: "NORD", shortLabel: "GARE DU NORD", enName: "BRUXELLES-NORD • ROGIER", streets: { ew: "Blvd du Jardin Bot.", ns: "Rue du Progrès", stop: "Gare du Nord / Rogier" }, stationLabel: "GARE DU NORD • M2/M6/T3/AIR", metroLines: ["AIR", "M2", "M6", "T3", "T92"], water: null },
        { id: "bru_airport", col: 6, row: 0, code: "BRU", isAirport: true, shortLabel: "BRUSSELS BRU", enName: "BRUSSELS INT'L AIRPORT (BRU • ZAVENTEM)", streets: { ew: "Leopoldlaan", ns: "A201 Zaventem", stop: "Brussels Airport SNCB" }, stationLabel: "✈ BRUSSELS AIRPORT (BRU) • FLIGHTS", expressBadge: "SNCB AIR BRU", metroLines: ["AIR"], water: null }
      ],
      metroLines: [
        { code: "AIR", num: "AIR", name: "SNCB AIRPORT EXPRESS (MIDI–CENTRAL–NORD–BRU)", color: "#1d4ed8", isExpress: true, districts: ["midi", "grand_place", "nord", "eu_quarter", "bru_airport"] },
        { code: "M1", num: "M1", name: "METRO M1 (CENTRAL–EU SCHUMAN–STOCKEL)", color: "#7c3aed", districts: ["grand_place", "eu_quarter"] },
        { code: "M2", num: "M2", name: "METRO M2 PENTAGON RING", color: "#f97316", districts: ["midi", "louise", "grand_place", "nord"] },
        { code: "M5", num: "M5", name: "METRO M5 (ERASME–CENTRAL–EU SCHUMAN)", color: "#eab308", districts: ["grand_place", "eu_quarter"] },
        { code: "M6", num: "M6", name: "METRO M6 (MIDI–LOUISE–NORD–ATOMIUM)", color: "#0284c7", districts: ["midi", "louise", "nord", "atomium"] },
        { code: "T3", num: "T3/4", name: "PREMETRO NORTH-SOUTH AXIS T3/T4", color: "#a3e635", districts: ["midi", "grand_place", "nord"] },
        { code: "T92", num: "92", name: "STIB TRAM 92", color: "#dc2626", districts: ["louise", "nord"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#284d35",
        lands: [],
        rivers: [{ pts: [[0.32, 0.94], [0.42, 0.56], [0.48, 0.16]], w: 2.2 }],
        rings: [
          { c0: 2.1, c1: 4.1, r0: 1.2, r1: 3.0, col: "#f97316", label: "PENTAGON" },
          { c0: 0.9, c1: 5.5, r0: 0.5, r1: 3.7, col: "#22c55e", label: "RING R0" }
        ],
        waterLabels: []
      }
    },
    128: { // LUXEMBOURG — Y-shaped Alzette & Pétrusse River Gorges, Pont Adolphe, Kirchberg Plateau NE, Findel LUX East
      transitTitle: "🇱🇺 LUXEMBOURG FREE TRANSIT (CHF 0!)", transitAgency: "LUXTRAM T1 (FREE) • CFL RAIL • AVL BUS", transitColor: "#0284c7",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "A1 / A6" },
      arterials: [{ ew: [2, 6, 2] }, { ns: [3, 1, 4] }, { ew: [3, 6, 1] }],
      districts: [
        { id: "ville_haute", col: 3, row: 2, code: "VILLE", isPrimary: true, shortLabel: "VILLE HAUTE", enName: "PONT ADOLPHE • PLACE D'ARMES", streets: { ew: "Av. de la Liberté", ns: "Grand-Rue", stop: "Hamilius Luxtram T1" }, stationLabel: "VILLE HAUTE • LUXTRAM T1", metroLines: ["T1", "AVL"], water: null },
        { id: "gare_lux", col: 3, row: 3, code: "GARE", shortLabel: "GARE CENTRALE", enName: "GARE DE LUXEMBOURG • CFL", streets: { ew: "Av. de la Gare", ns: "Place de la Gare", stop: "Gare Centrale T1/CFL" }, stationLabel: "GARE CENTRALE • T1/CFL", metroLines: ["T1", "CFL"], water: null },
        { id: "grund", col: 4, row: 2, code: "GRUND", shortLabel: "GRUND • BOCK", enName: "GRUND VALLEY • BOCK CASEMATES", streets: { ew: "Rue Münster", ns: "Montée du Grund", stop: "Grund / Pfaffenthal" }, stationLabel: "GRUND GORGE • ALZETTE", metroLines: ["AVL", "CFL"], water: { name: "ALZETTE GORGE", color: "#0d9488", bridgeName: "🌉 PONT ADOLPHE" } },
        { id: "kirchberg", col: 4, row: 1, code: "KIRCH", shortLabel: "KIRCHBERG EU", enName: "EU INSTITUTIONS • PHILHARMONIE", streets: { ew: "Av. John F. Kennedy", ns: "Rue du Fort Thüngen", stop: "Philharmonie T1" }, stationLabel: "KIRCHBERG EU • LUXTRAM T1", metroLines: ["T1", "AVL"], water: null },
        { id: "cloche_dor", col: 2, row: 4, code: "CLOCH", shortLabel: "CLOCHE D'OR", enName: "CLOCHE D'OR • STADE DE LUXEMBOURG", streets: { ew: "Blvd F.W. Raiffeisen", ns: "Rue Charles Darwin", stop: "Stadion T1" }, stationLabel: "CLOCHE D'OR • LUXTRAM T1", metroLines: ["T1"], water: null },
        { id: "limpertsberg", col: 2, row: 1, code: "LIMP", shortLabel: "LIMPERTSBERG", enName: "GLACIS • UNI LUXEMBOURG", streets: { ew: "Av. Victor Hugo", ns: "Allée Scheffer", stop: "Faïencerie T1" }, stationLabel: "LIMPERTSBERG • LUXTRAM T1", metroLines: ["T1", "AVL"], water: null },
        { id: "lux_airport", col: 6, row: 2, code: "LUX", isAirport: true, shortLabel: "FINDEL LUX", enName: "LUXEMBOURG FINDEL INT'L (LUX)", streets: { ew: "Route de Trèves", ns: "Autoroute A1", stop: "Findel Airport T1" }, stationLabel: "✈ LUXEMBOURG FINDEL (LUX) • FLIGHTS", expressBadge: "LUXTRAM T1 LUX", metroLines: ["T1", "AVL"], water: null }
      ],
      metroLines: [
        { code: "T1", num: "T1", name: "LUXTRAM T1 (CLOCHE–GARE–KIRCHBERG–LUX)", color: "#0284c7", isExpress: true, districts: ["cloche_dor", "gare_lux", "ville_haute", "limpertsberg", "kirchberg", "lux_airport"] },
        { code: "CFL", num: "CFL", name: "CFL NATIONAL RAIL (FREE)", color: "#dc2626", districts: ["gare_lux", "grund"] },
        { code: "AVL", num: "AVL", name: "AVL CITY BUS (FREE)", color: "#16a34a", districts: ["limpertsberg", "ville_haute", "grund", "kirchberg", "lux_airport"] }
      ],
      mapGeo: {
        bg: "land", landCol: "#275135",
        lands: [],
        rivers: [
          { pts: [[0.56, 0.96], [0.58, 0.52], [0.62, 0.04]], w: 3.0 },
          { pts: [[0.14, 0.62], [0.38, 0.58], [0.58, 0.54]], w: 2.4 }
        ],
        rings: [{ c0: 1.3, c1: 5.2, r0: 0.8, r1: 3.6, col: "#22c55e", label: "A1/A6" }],
        waterLabels: [{ text: "ALZETTE", u: 0.64, v: 0.42 }]
      }
    },
    121: { // DUBLIN — W-to-E River Liffey into Dublin Bay (East), Phoenix Park (W), Dublin Airport DUB North
      transitTitle: "🇮🇪 DUBLIN LUAS & DART", transitAgency: "DART COASTAL • LUAS GREEN • LUAS RED • DUB EXP", transitColor: "#15803d",
      waterCells: ["6_1", "6_2", "6_3"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "M50" },
      arterials: [{ ew: [1, 5, 2] }, { ns: [3, 0, 4] }],
      districts: [
        { id: "oconnell", col: 3, row: 2, code: "SPIRE", isPrimary: true, shortLabel: "O'CONNELL • SPIRE", enName: "THE SPIRE • HA'PENNY BRIDGE", streets: { ew: "Bachelors Walk", ns: "O'Connell Street", stop: "O'Connell GPO Luas" }, stationLabel: "O'CONNELL • LUAS GREEN/RED", metroLines: ["GRN", "RED", "AEX"], water: { name: "RIVER LIFFEY", color: "#0d9488", bridgeName: "🌉 HA'PENNY BRIDGE" } },
        { id: "temple_bar", col: 3, row: 3, code: "TEMPL", shortLabel: "TEMPLE BAR", enName: "TEMPLE BAR • TRINITY COLLEGE", streets: { ew: "Dame Street", ns: "Grafton Street", stop: "Trinity / Westmoreland" }, stationLabel: "TEMPLE BAR • LUAS GREEN", metroLines: ["GRN"], water: { name: "RIVER LIFFEY", color: "#0d9488", bridgeName: "🌉 O'CONNELL BRIDGE" } },
        { id: "connolly", col: 4, row: 2, code: "CONN", shortLabel: "CONNOLLY STA", enName: "DUBLIN CONNOLLY • DART", streets: { ew: "Amiens Street", ns: "Talbot Street", stop: "Connolly DART/Luas" }, stationLabel: "CONNOLLY • DART/RED/AEX", metroLines: ["DART", "RED", "AEX"], water: null },
        { id: "docklands", col: 5, row: 2, code: "DOCKS", shortLabel: "SILICON DOCKS", enName: "GRAND CANAL DOCK • DUBLIN BAY", streets: { ew: "North Wall Quay", ns: "Samuel Beckett Br.", stop: "The Point Luas Red" }, stationLabel: "DOCKLANDS • LUAS RED/DART", metroLines: ["RED", "DART"], water: { name: "DUBLIN BAY", color: "#0284c7", bridgeName: "🌉 SAMUEL BECKETT BRIDGE" } },
        { id: "heuston", col: 1, row: 2, code: "HEUST", shortLabel: "HEUSTON • PARK", enName: "PHOENIX PARK • GUINNESS STOREHOUSE", streets: { ew: "St John's Road W", ns: "Chesterfield Ave", stop: "Heuston Luas Red" }, stationLabel: "HEUSTON • LUAS RED", metroLines: ["RED"], water: { name: "RIVER LIFFEY", color: "#0d9488", bridgeName: "🌉 SEÁN HEUSTON BRIDGE" } },
        { id: "stephens_green", col: 3, row: 4, code: "GREEN", shortLabel: "ST STEPHEN'S GRN", enName: "GRAFTON ST • MERRION SQUARE", streets: { ew: "St Stephen's Green", ns: "Dawson Street", stop: "St Stephen's Green Luas" }, stationLabel: "STEPHEN'S GREEN • LUAS GRN", metroLines: ["GRN"], water: null },
        { id: "dub_airport", col: 3, row: 0, code: "DUB", isAirport: true, shortLabel: "DUBLIN INT'L DUB", enName: "DUBLIN INT'L AIRPORT (DUB)", streets: { ew: "Sword Rd R132", ns: "M1 Port Tunnel", stop: "Dublin Airport T2" }, stationLabel: "✈ DUBLIN INT'L (DUB) • FLIGHTS", expressBadge: "DUBLIN EXP DUB", metroLines: ["AEX"], water: null }
      ],
      metroLines: [
        { code: "AEX", num: "DUB", name: "DUBLIN EXPRESS (DUB AIRPORT–O'CONNELL)", color: "#0284c7", isExpress: true, districts: ["dub_airport", "connolly", "oconnell"] },
        { code: "DART", num: "DART", name: "DART COASTAL RAIL", color: "#15803d", districts: ["connolly", "docklands"] },
        { code: "GRN", num: "GRN", name: "LUAS GREEN LINE", color: "#22c55e", districts: ["oconnell", "temple_bar", "stephens_green"] },
        { code: "RED", num: "RED", name: "LUAS RED LINE (HEUSTON–DOCKS)", color: "#dc2626", districts: ["heuston", "oconnell", "connolly", "docklands"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#255433",
        lands: [[[0, 0], [0.84, 0], [0.82, 0.34], [0.76, 0.48], [0.82, 0.64], [0.88, 1], [0, 1]]],
        rivers: [{ pts: [[0.02, 0.50], [0.36, 0.50], [0.76, 0.50]], w: 3.8 }],
        rings: [],
        waterLabels: [{ text: "DUBLIN BAY", u: 0.90, v: 0.48 }, { text: "LIFFEY", u: 0.32, v: 0.46 }]
      }
    },
    118: { // STOCKHOLM — 14-Island Archipelago (Lake Mälaren W <-> Baltic E), Gamla Stan Center, Arlanda ARN North
      transitTitle: "🇸🇪 STOCKHOLM SL TUNNELBANA T10–T19", transitAgency: "ARLANDA EXP • T10/11 BLU • T13/14 RED • T17/18/19 GRN • SP7", transitColor: "#0284c7",
      waterCells: ["0_2", "1_2", "6_1", "6_2", "6_3"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "E4" },
      arterials: [{ ns: [3, 0, 3] }, { ew: [2, 5, 2] }, { ew: [3, 5, 1] }],
      districts: [
        { id: "gamla_stan", col: 3, row: 2, code: "GAMLA", isPrimary: true, shortLabel: "GAMLA STAN", enName: "OLD TOWN ISLAND • ROYAL PALACE", streets: { ew: "Västerlånggatan", ns: "Skeppsbron", stop: "Gamla Stan T-Bana" }, stationLabel: "GAMLA STAN • T13/T14/T17/T18/T19", metroLines: ["T13", "T14", "T17", "T18", "T19"], water: { name: "RIDDARFJÄRDEN", color: "#0369a1", bridgeName: "🌉 CENTRALBRON" } },
        { id: "t_centralen", col: 3, row: 1, code: "CENTR", shortLabel: "T-CENTRALEN", enName: "STOCKHOLM C • NORRMALM • SERGELS", streets: { ew: "Klarabergsgatan", ns: "Drottninggatan", stop: "T-Centralen / Arlanda Exp" }, stationLabel: "T-CENTRALEN • ARN/T10–T19/J/SP7", metroLines: ["ARN", "T10", "T11", "T13", "T14", "T17", "T18", "T19", "J", "SP7"], water: null },
        { id: "kungsholmen", col: 2, row: 2, code: "STADS", shortLabel: "KUNGSHOLMEN", enName: "STADSHUSET CITY HALL • THREE CROWNS", streets: { ew: "Hantverkargatan", ns: "Norr Mälarstrand", stop: "Rådhuset T10/T11" }, stationLabel: "STADSHUSET • T10/T11 BLUE", metroLines: ["T10", "T11"], water: { name: "LAKE MÄLAREN", color: "#0369a1", bridgeName: "🌉 STADSHUSBRON" } },
        { id: "sodermalm", col: 3, row: 3, code: "SÖDER", shortLabel: "SÖDERMALM", enName: "SLUSSEN • SÖDERMALM ISLAND", streets: { ew: "Hornsgatan", ns: "Götgatan", stop: "Slussen / Medborgarpl." }, stationLabel: "SÖDERMALM • T13/14/17/18/19/J", metroLines: ["T13", "T14", "T17", "T18", "T19", "J"], water: { name: "SALTSJÖN", color: "#0369a1", bridgeName: "🌉 SLUSSEN BRIDGE" } },
        { id: "ostermalm", col: 4, row: 1, code: "ÖSTER", shortLabel: "ÖSTERMALM", enName: "STRANDVÄGEN • NYBROPLAN", streets: { ew: "Strandvägen", ns: "Birger Jarlsgatan", stop: "Östermalmstorg T13/T14" }, stationLabel: "ÖSTERMALM • T13/T14/SP7", metroLines: ["T13", "T14", "SP7"], water: { name: "NYBROVIKEN", color: "#0369a1", bridgeName: "🌉 DJURGÅRDSBRON" } },
        { id: "djurgarden", col: 5, row: 2, code: "DJURG", shortLabel: "DJURGÅRDEN", enName: "VASA MUSEUM • ROYAL ISLAND", streets: { ew: "Djurgårdsvägen", ns: "Allmänna Gränd", stop: "Nordiska / Vasa SP7" }, stationLabel: "DJURGÅRDEN • SPÅRVÄG 7", metroLines: ["SP7"], water: { name: "SALTSJÖN ARCHIPELAGO", color: "#0369a1", bridgeName: "🌉 DJURGÅRDSBRON" } },
        { id: "arn_airport", col: 3, row: 0, code: "ARN", isAirport: true, shortLabel: "ARLANDA ARN", enName: "STOCKHOLM ARLANDA INT'L (ARN)", streets: { ew: "SkyCity Arlanda", ns: "E4 Arlanda", stop: "Arlanda Express / Pendeltåg" }, stationLabel: "✈ STOCKHOLM ARLANDA (ARN) • FLIGHTS", expressBadge: "ARLANDA EXP", metroLines: ["ARN", "J"], water: null }
      ],
      metroLines: [
        { code: "ARN", num: "ARN", name: "ARLANDA EXPRESS (STOCKHOLM C–ARN)", color: "#facc15", isExpress: true, districts: ["t_centralen", "arn_airport"] },
        { code: "T10", num: "T10", name: "TUNNELBANA T10 BLUE LINE", color: "#007bc4", districts: ["kungsholmen", "t_centralen"] },
        { code: "T11", num: "T11", name: "TUNNELBANA T11 BLUE LINE", color: "#1d4ed8", districts: ["kungsholmen", "t_centralen"] },
        { code: "T13", num: "T13", name: "TUNNELBANA T13 RED LINE", color: "#e11d48", districts: ["ostermalm", "t_centralen", "gamla_stan", "sodermalm"] },
        { code: "T14", num: "T14", name: "TUNNELBANA T14 RED LINE", color: "#dc2626", districts: ["ostermalm", "t_centralen", "gamla_stan", "sodermalm"] },
        { code: "T17", num: "T17", name: "TUNNELBANA T17 GREEN LINE", color: "#16a34a", districts: ["t_centralen", "gamla_stan", "sodermalm"] },
        { code: "T18", num: "T18", name: "TUNNELBANA T18 GREEN LINE", color: "#15803d", districts: ["t_centralen", "gamla_stan", "sodermalm"] },
        { code: "T19", num: "T19", name: "TUNNELBANA T19 GREEN LINE", color: "#22c55e", districts: ["t_centralen", "gamla_stan", "sodermalm"] },
        { code: "J", num: "J40", name: "SL PENDELTÅG COMMUTER RAIL", color: "#ec4899", districts: ["arn_airport", "t_centralen", "sodermalm"] },
        { code: "SP7", num: "SP7", name: "SPÅRVÄG CITY TRAM 7", color: "#0284c7", districts: ["t_centralen", "ostermalm", "djurgarden"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#244d35",
        lands: [
          [[0.18, 0], [0.84, 0], [0.80, 0.34], [0.22, 0.34]],
          [[0.22, 0.40], [0.42, 0.38], [0.42, 0.58], [0.22, 0.56]],
          [[0.46, 0.42], [0.56, 0.42], [0.56, 0.58], [0.46, 0.58]],
          [[0.62, 0.42], [0.84, 0.44], [0.82, 0.62], [0.62, 0.58]],
          [[0.24, 0.66], [0.76, 0.66], [0.78, 0.96], [0.22, 0.96]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "MÄLAREN", u: 0.12, v: 0.54 }, { text: "BALTIC", u: 0.91, v: 0.48 }]
      }
    },
    119: { // COPENHAGEN — Øresund Strait East, Inner Harbour splitting Zealand & Amager, The Lakes NW, CPH SE
      transitTitle: "🇩🇰 COPENHAGEN METRO & S-TOG", transitAgency: "M2 AIRPORT CPH • M1 • M3 CITYRINGEN • M4", transitColor: "#dc2626",
      waterCells: ["6_0", "6_1", "6_2", "6_3", "5_3"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "O2 / E20" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [4, 2, 4] }, { ew: [4, 6, 4] }],
      districts: [
        { id: "nyhavn", col: 4, row: 2, code: "NYHAV", isPrimary: true, shortLabel: "NYHAVN • KONGENS", enName: "NYHAVN CANAL • KONGENS NYTORV", streets: { ew: "Nyhavn / Strøget", ns: "Bredgade", stop: "Kongens Nytorv M1–M4" }, stationLabel: "KONGENS NYTORV • M1–M4", metroLines: ["M2", "M1", "M3", "M4"], water: { name: "NYHAVN HARBOUR", color: "#0284c7", bridgeName: "🌉 INDERHAVNSBROEN" } },
        { id: "kobenhavn_h", col: 3, row: 2, code: "KBH H", shortLabel: "KØBENHAVN H", enName: "CENTRAL STA • TIVOLI GARDENS", streets: { ew: "Vesterbrogade", ns: "Bernstorffsgade", stop: "København H M3/M4" }, stationLabel: "KØBENHAVN H • M3/M4/DSB", metroLines: ["M3", "M4"], water: null },
        { id: "christianshavn", col: 5, row: 2, code: "CHRHV", shortLabel: "CHRISTIANSHAVN", enName: "CHRISTIANSHAVN • AMAGER CANALS", streets: { ew: "Torvegade", ns: "Prinsessegade", stop: "Christianshavn M1/M2" }, stationLabel: "CHRISTIANSHAVN • M1/M2", metroLines: ["M1", "M2"], water: { name: "HARBOUR CHANNEL", color: "#0284c7", bridgeName: "🌉 KNIPPELSBRO" } },
        { id: "norreport", col: 3, row: 1, code: "NØRR", shortLabel: "NØRREPORT", enName: "THE LAKES • ROSENBORG CASTLE", streets: { ew: "Frederiksborggade", ns: "Nørre Voldgade", stop: "Nørreport M1/M2" }, stationLabel: "NØRREPORT • M1/M2", metroLines: ["M1", "M2", "M3"], water: null },
        { id: "vesterbro", col: 2, row: 3, code: "VESTR", shortLabel: "VESTERBRO", enName: "MEATPACKING • CARLSBERG", streets: { ew: "Istedgade", ns: "Enghavevej", stop: "Enghave Plads M3" }, stationLabel: "VESTERBRO • M3 CITYRINGEN", metroLines: ["M3"], water: null },
        { id: "orestad", col: 4, row: 4, code: "ØREST", shortLabel: "ØRESTAD", enName: "AMAGER • ØRESUND LINK", streets: { ew: "Ørestads Blvd", ns: "Arne Jacobsens Allé", stop: "Ørestad M1" }, stationLabel: "ØRESTAD • METRO M1", metroLines: ["M1"], water: null },
        { id: "cph_airport", col: 6, row: 4, code: "CPH", isAirport: true, shortLabel: "KASTRUP CPH", enName: "COPENHAGEN AIRPORT (CPH • AMAGER)", streets: { ew: "Lufthavnsboulevarden", ns: "E20 Øresund", stop: "Lufthavnen M2" }, stationLabel: "✈ COPENHAGEN AIRPORT (CPH) • FLIGHTS", expressBadge: "METRO M2 CPH", metroLines: ["M2"], water: { name: "ØRESUND STRAIT", color: "#0284c7", bridgeName: "🌉 ØRESUND BRIDGE" } }
      ],
      metroLines: [
        { code: "M2", num: "M2", name: "METRO M2 (NØRREPORT–NYHAVN–CPH AIRPORT)", color: "#facc15", isExpress: true, districts: ["norreport", "nyhavn", "christianshavn", "cph_airport"] },
        { code: "M1", num: "M1", name: "METRO M1 (NØRREPORT–ØRESTAD)", color: "#16a34a", districts: ["norreport", "nyhavn", "christianshavn", "orestad"] },
        { code: "M3", num: "M3", name: "METRO M3 CITYRINGEN LOOP", color: "#dc2626", districts: ["norreport", "nyhavn", "kobenhavn_h", "vesterbro"] },
        { code: "M4", num: "M4", name: "METRO M4 HARBOUR LINE", color: "#0284c7", districts: ["kobenhavn_h", "nyhavn"] },
        { code: "SA", num: "S-A", name: "DSB S-TOG LINE A", color: "#00a6d6", districts: ["norreport", "kobenhavn_h", "vesterbro"] },
        { code: "SB", num: "S-B", name: "DSB S-TOG LINE B", color: "#55ab26", districts: ["norreport", "kobenhavn_h", "vesterbro"] },
        { code: "SC", num: "S-C", name: "DSB S-TOG LINE C", color: "#f39200", districts: ["norreport", "kobenhavn_h"] },
        { code: "SE", num: "S-E", name: "DSB S-TOG LINE E", color: "#7030a0", districts: ["norreport", "kobenhavn_h"] },
        { code: "SF", num: "S-F", name: "DSB S-TOG RING LINE F", color: "#eab308", districts: ["vesterbro", "norreport"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#2b5537",
        lands: [
          [[0, 0], [0.64, 0], [0.62, 0.36], [0.56, 0.68], [0.46, 0.96], [0, 1]],
          [[0.64, 0.38], [0.86, 0.44], [0.92, 0.94], [0.56, 0.96], [0.58, 0.66]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "ØRESUND", u: 0.88, v: 0.22 }]
      }
    },
    120: { // REYKJAVÍK — Seltjarnarnes Peninsula into Faxaflói Bay (N/W), Esja across fjord, Keflavík KEF SW
      transitTitle: "🇮🇸 REYKJAVÍK STRÆTÓ & FLYBUS", transitAgency: "FLYBUS KEF • STRÆTÓ 1 • HARBOUR 3 • 14", transitColor: "#0284c7",
      waterCells: ["0_0", "1_0", "2_0", "3_0", "4_0", "0_1", "1_1", "0_2", "0_3"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "RTE 41" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [3, 1, 3] }, { ew: [0, 3, 4] }],
      districts: [
        { id: "laugavegur", col: 3, row: 2, code: "HALLG", isPrimary: true, shortLabel: "HALLGRÍMSKIRKJA", enName: "LAUGAVEGUR • RAINBOW STREET", streets: { ew: "Laugavegur", ns: "Skólavörðustígur", stop: "Hallgrímskirkja" }, stationLabel: "HALLGRÍMSKIRKJA • STRÆTÓ", metroLines: ["FLY", "S1", "S3"], water: null },
        { id: "old_harbour", col: 2, row: 1, code: "HARPA", shortLabel: "OLD HARBOUR", enName: "HARPA CONCERT HALL • FAXAFLÓI", streets: { ew: "Geirsgata", ns: "Austurbakki", stop: "Harpa / Old Harbour" }, stationLabel: "OLD HARBOUR • HARPA", metroLines: ["S3", "S14"], water: { name: "FAXAFLÓI BAY", color: "#0c4a6e", bridgeName: "🌉 HARPA WATERFRONT" } },
        { id: "tjornin", col: 2, row: 2, code: "TJÖRN", shortLabel: "TJÖRNIN • CITY", enName: "CITY HALL • TJÖRNIN POND", streets: { ew: "Vonarstræti", ns: "Tjarnargata", stop: "Ráðhúsið / Lækjartorg" }, stationLabel: "TJÖRNIN • STRÆTÓ 1/3", metroLines: ["S1", "S3", "S14"], water: { name: "TJÖRNIN POND", color: "#0369a1", bridgeName: "🌉 TJÖRNIN FOOTBRIDGE" } },
        { id: "hlemmur", col: 4, row: 2, code: "HLEM", shortLabel: "HLEMMUR HUB", enName: "HLEMMUR • EAST LAUGAVEGUR", streets: { ew: "Laugavegur E", ns: "Snorrabraut", stop: "Hlemmur Transit Hub" }, stationLabel: "HLEMMUR • STRÆTÓ HUB", metroLines: ["S1", "S14"], water: null },
        { id: "perlan", col: 3, row: 3, code: "PERL", shortLabel: "PERLAN • BSÍ", enName: "PERLAN DOME • BSÍ TERMINAL", streets: { ew: "Hringbraut", ns: "Vatnsmýrarvegur", stop: "BSÍ Flybus Terminal" }, stationLabel: "BSÍ / PERLAN • FLYBUS", metroLines: ["FLY", "S1"], water: null },
        { id: "laugardalur", col: 5, row: 1, code: "LAUG", shortLabel: "LAUGARDALUR", enName: "GEOTHERMAL VALLEY • SUN VOYAGER", streets: { ew: "Sæbraut", ns: "Sundlaugarvegur", stop: "Laugardalur S14" }, stationLabel: "LAUGARDALUR • GEOTHERMAL", metroLines: ["S14"], water: { name: "FAXAFLÓI FJORD", color: "#0c4a6e", bridgeName: "🌉 SÆBRAUT PROMENADE" } },
        { id: "kef_airport", col: 0, row: 4, code: "KEF", isAirport: true, shortLabel: "KEFLAVÍK KEF", enName: "KEFLAVÍK INT'L (KEF • BLUE LAGOON)", streets: { ew: "Reykjanesbraut 41", ns: "Flugstöð KEF", stop: "KEF Flybus Gate" }, stationLabel: "✈ KEFLAVÍK INT'L (KEF) • FLIGHTS", expressBadge: "FLYBUS KEF", metroLines: ["FLY"], water: { name: "NORTH ATLANTIC", color: "#0c4a6e", bridgeName: "🌉 REYKJANES CAUSEWAY" } }
      ],
      metroLines: [
        { code: "FLY", num: "FLY", name: "FLYBUS EXPRESS (KEF AIRPORT–BSÍ–CITY)", color: "#0284c7", isExpress: true, districts: ["kef_airport", "perlan", "laugavegur"] },
        { code: "S1", num: "S1", name: "STRÆTÓ LINE 1", color: "#facc15", districts: ["tjornin", "laugavegur", "hlemmur", "perlan"] },
        { code: "S3", num: "S3", name: "STRÆTÓ HARBOUR LINE 3", color: "#dc2626", districts: ["old_harbour", "tjornin", "laugavegur"] },
        { code: "S14", num: "S14", name: "STRÆTÓ SÆBRAUT LINE 14", color: "#16a34a", districts: ["old_harbour", "tjornin", "hlemmur", "laugardalur"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#2e4b3f",
        lands: [
          [[0.58, 0], [1, 0], [1, 0.14], [0.66, 0.14]],
          [[0.22, 0.24], [0.84, 0.20], [1, 0.26], [1, 1], [0.02, 1], [0.02, 0.78], [0.34, 0.74], [0.24, 0.44]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "FAXAFLÓI", u: 0.24, v: 0.12 }, { text: "ATLANTIC", u: 0.12, v: 0.62 }]
      }
    },
    122: { // HELSINKI — Baltic Cape Peninsula jutting South, Suomenlinna Fortress Islands (S), Helsinki Airport HEL North
      transitTitle: "🇫🇮 HELSINKI HSL • METRO M1/M2 & TRAM", transitAgency: "RING RAIL I/P HEL • METRO M1 & M2 • TRAM 2/4 • FERRY", transitColor: "#15803d",
      waterCells: ["0_3", "0_4", "1_4", "2_4", "5_4", "6_3", "6_4"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "KEHÄ I" },
      arterials: [{ ns: [3, 0, 3] }, { ew: [2, 4, 2] }, { ns: [4, 1, 4] }],
      districts: [
        { id: "rautatientori", col: 3, row: 2, code: "CENTR", isPrimary: true, shortLabel: "HELSINKI CENTRAL", enName: "RAUTATIENTORI • CATHEDRAL", streets: { ew: "Kaivokatu", ns: "Mannerheimintie", stop: "Rautatientori HSL" }, stationLabel: "HELSINKI CENTRAL • I/P/M1/M2", metroLines: ["I_P", "M1", "M2", "T2", "T4"], water: null },
        { id: "kauppatori", col: 4, row: 3, code: "HARB", shortLabel: "MARKET SQ • SENATE", enName: "KAUPPATORI • SOUTH HARBOUR", streets: { ew: "Esplanadi", ns: "Unioninkatu", stop: "Kauppatori Tram 2/4/Ferry" }, stationLabel: "KAUPPATORI • TRAM 2/4/FERRY", metroLines: ["T2", "T4", "FRY"], water: { name: "BALTIC SEA • HARBOUR", color: "#0369a1", bridgeName: "🌉 MARKET SQ PIER" } },
        { id: "kamppi", col: 2, row: 2, code: "KAMP", shortLabel: "KAMPPI", enName: "KAMPPI • AMOS REX • WEST HARBOUR", streets: { ew: "Fredrikinkatu", ns: "Runeberginkatu", stop: "Kamppi Metro M1/M2" }, stationLabel: "KAMPPI • METRO M1/M2/TRAM 2", metroLines: ["M1", "M2", "T2"], water: null },
        { id: "hakaniemi", col: 4, row: 1, code: "KALL", shortLabel: "HAKANIEMI • KALLIO", enName: "PITKÄSILTA BRIDGE • KALLIO", streets: { ew: "Siltasaarenkatu", ns: "Hämeentie", stop: "Hakaniemi M1/M2" }, stationLabel: "HAKANIEMI • M1/M2/TRAM 2", metroLines: ["M1", "M2", "T2"], water: { name: "SILTAVUORENSALMI", color: "#0369a1", bridgeName: "🌉 PITKÄSILTA BRIDGE" } },
        { id: "pasila", col: 3, row: 1, code: "PASIL", shortLabel: "PASILA HUB", enName: "PASILA • TRIPLA RAIL JUNCTION", streets: { ew: "Pasilansilta", ns: "Ratapihantie", stop: "Pasila I/P Train" }, stationLabel: "PASILA • RING RAIL I/P", metroLines: ["I_P", "T2"], water: null },
        { id: "suomenlinna", col: 4, row: 4, code: "SUOM", shortLabel: "SUOMENLINNA", enName: "UNESCO SEA FORTRESS ISLANDS", streets: { ew: "Susisaari", ns: "Iso Mustasaari", stop: "Suomenlinna HSL Ferry" }, stationLabel: "SUOMENLINNA • HSL FERRY", metroLines: ["FRY"], water: { name: "GULF OF FINLAND", color: "#0369a1", bridgeName: "🌉 SUOMENLINNA BRIDGE" } },
        { id: "hel_airport", col: 3, row: 0, code: "HEL", isAirport: true, shortLabel: "HELSINKI HEL", enName: "HELSINKI-VANTAA INT'L (HEL)", streets: { ew: "Lentoasemantie", ns: "Kehä III / E18", stop: "Lentoasema I/P" }, stationLabel: "✈ HELSINKI-VANTAA (HEL) • FLIGHTS", expressBadge: "RING RAIL HEL", metroLines: ["I_P"], water: null }
      ],
      metroLines: [
        { code: "I_P", num: "I/P", name: "HSL RING RAIL (CENTRAL–PASILA–HEL AIRPORT)", color: "#7c3aed", isExpress: true, districts: ["rautatientori", "pasila", "hel_airport"] },
        { code: "M1", num: "M1", name: "HELSINKI METRO M1 (KIVENLAHTI–VUOSAARI)", color: "#f97316", districts: ["kamppi", "rautatientori", "hakaniemi"] },
        { code: "M2", num: "M2", name: "HELSINKI METRO M2 (TAPIOLA–MELLUNMÄKI)", color: "#ea580c", districts: ["kamppi", "rautatientori", "hakaniemi"] },
        { code: "T2", num: "T2", name: "HSL GREEN TRAM 2", color: "#15803d", districts: ["kamppi", "rautatientori", "kauppatori", "hakaniemi", "pasila"] },
        { code: "T4", num: "T4", name: "HSL GREEN TRAM 4 (SENATE–KATAJANOKKA)", color: "#16a34a", districts: ["rautatientori", "kauppatori"] },
        { code: "FRY", num: "FRY", name: "HSL SUOMENLINNA FERRY", color: "#0284c7", districts: ["kauppatori", "suomenlinna"] }
      ],
      mapGeo: {
        bg: "sea", landCol: "#255038",
        lands: [
          [[0.14, 0], [0.88, 0], [0.84, 0.44], [0.68, 0.72], [0.46, 0.74], [0.28, 0.56], [0.16, 0.34]],
          [[0.56, 0.80], [0.68, 0.82], [0.66, 0.94], [0.54, 0.92]]
        ],
        rivers: [],
        rings: [],
        waterLabels: [{ text: "BALTIC SEA", u: 0.18, v: 0.84 }, { text: "SUOMENLINNA", u: 0.62, v: 0.96 }]
      }
    }
  };

  // =========================================================================
  // GLOBAL METROPOLIS STATION & MAJOR TRANSIT LINE EXPANSIONS
  // Expands every major global city (30 WORLD_CITY_ATLAS metropolises) with
  // iconic missing stations, commuter rail, light rail, ferries & full lines!
  // =========================================================================
  const WORLD_CITY_EXPANSIONS = {
    131: { // NEW YORK CITY -> 10 stations, 25 lines (+LIRR, PATH)
      addDistricts: [
        { id: "grand_central", col: 4, row: 2, code: "GCT", shortLabel: "GRAND CENTRAL", enName: "GRAND CENTRAL TERMINAL • 42ND ST", streets: { ew: "E 42nd St", ns: "Park Ave", stop: "Grand Central–42 St (4/5/6/7/S/LIRR)" }, stationLabel: "GRAND CENTRAL • 4/5/6/7/S/LIRR", metroLines: ["4", "5", "6", "7", "S", "LIRR"], water: null },
        { id: "soho", col: 2, row: 3, code: "SOHO", shortLabel: "SOHO • CANAL", enName: "SOHO CAST-IRON • CANAL ST", streets: { ew: "Canal St", ns: "Broadway", stop: "Canal St (A/C/E/N/Q/R/W/6/JZ)" }, stationLabel: "SOHO / CANAL ST • N/Q/R/W/6/A/C/E", metroLines: ["A", "C", "E", "N", "Q", "R", "W", "6", "JZ", "PATH"], water: null },
        { id: "harlem", col: 3, row: 1, code: "125TH", shortLabel: "HARLEM 125TH", enName: "HARLEM • 125TH ST APOLLO HUB", streets: { ew: "W 125th St", ns: "Lenox Ave", stop: "125 St (2/3/4/5/6/A/B/C/D)" }, stationLabel: "HARLEM 125TH ST • 2/3/A/B/C/D", metroLines: ["2", "3", "4", "5", "6", "A", "B", "C", "D"], water: null }
      ],
      addLines: [
        { code: "LIRR", num: "LIRR", name: "LONG ISLAND RAIL ROAD (PENN / GRAND CENTRAL–JAMAICA)", color: "#0039a6", isExpress: true, districts: ["midtown", "grand_central", "queens", "jfk_airport"] },
        { code: "PATH", num: "PATH", name: "PATH HUDSON RAPID TRANSIT (WTC–33RD ST)", color: "#0284c7", districts: ["wall_st", "soho", "midtown"] }
      ]
    },
    36: { // LONDON -> 10 stations, 16 lines (+Heathrow Express, Thameslink)
      addDistricts: [
        { id: "paddington", col: 1, row: 2, code: "PAD", shortLabel: "PADDINGTON", enName: "PADDINGTON • LITTLE VENICE", streets: { ew: "Praed St", ns: "Bishop's Bridge Rd", stop: "Paddington (Elizabeth / HXP / Bakerloo)" }, stationLabel: "PADDINGTON • ELZ/HXP/BAK/CIR/DIS", metroLines: ["ELZ", "HXP", "BAK", "CIR", "DIS", "HAC"], water: null },
        { id: "kensington", col: 1, row: 3, code: "SKEN", shortLabel: "KENSINGTON", enName: "SOUTH KENSINGTON • MUSEUMS & HYDE PARK", streets: { ew: "Cromwell Rd", ns: "Exhibition Rd", stop: "South Kensington (Piccadilly/Circle/District)" }, stationLabel: "SOUTH KENSINGTON • PIC/CIR/DIS", metroLines: ["PIC", "CIR", "DIS"], water: null },
        { id: "camden", col: 2, row: 1, code: "CAMD", shortLabel: "CAMDEN TOWN", enName: "CAMDEN TOWN • REGENT'S CANAL", streets: { ew: "Camden High St", ns: "Chalk Farm Rd", stop: "Camden Town (Northern / Overground)" }, stationLabel: "CAMDEN TOWN • NORTHERN / OVG", metroLines: ["NOR", "OVG", "TLK"], water: null }
      ],
      addLines: [
        { code: "HXP", num: "HXP", name: "HEATHROW EXPRESS 15-MIN NONSTOP (PAD–LHR)", color: "#4c1d95", isExpress: true, districts: ["paddington", "lhr_airport"] },
        { code: "TLK", num: "TLK", name: "THAMESLINK CROSS-LONDON RAIL (ST PANCRAS–CITY)", color: "#db2777", districts: ["camden", "stpancras", "city_lon", "southbank"] }
      ]
    },
    21: { // PARIS -> 11 stations (all 21 RATP Metro + RER A-E lines!)
      addDistricts: [
        { id: "louvre", col: 2, row: 1, code: "LOUV", shortLabel: "LOUVRE • OPÉRA", enName: "LOUVRE PYRAMID • PALAIS GARNIER", streets: { ew: "Rue de Rivoli", ns: "Avenue de l'Opéra", stop: "Palais Royal – Musée du Louvre (M1/M7)" }, stationLabel: "LOUVRE / OPÉRA • M1/M3/M7/M8/RERA", metroLines: ["M1", "M3", "M7", "M8", "RERA"], water: null },
        { id: "bastille", col: 4, row: 2, code: "BAST", shortLabel: "BASTILLE • MARAIS", enName: "PLACE DE LA BASTILLE • LE MARAIS", streets: { ew: "Rue Saint-Antoine", ns: "Bd Beaumarchais", stop: "Bastille (M1/M5/M8)" }, stationLabel: "BASTILLE • M1/M5/M8", metroLines: ["M1", "M5", "M8"], water: null },
        { id: "montparnasse", col: 3, row: 3, code: "MTP", shortLabel: "MONTPARNASSE", enName: "GARE MONTPARNASSE • TOUR 210m", streets: { ew: "Bd du Montparnasse", ns: "Rue de Rennes", stop: "Montparnasse – Bienvenüe (M4/M6/M12/M13)" }, stationLabel: "MONTPARNASSE • M4/M6/M12/M13/TGV", metroLines: ["M4", "M6", "M12", "M13"], water: null }
      ]
    },
    26: { // TOKYO -> 11 stations, 20 lines (+JR Chuo, Keihin-Tohoku, Tokaido Shinkansen)
      addDistricts: [
        { id: "roppongi", col: 3, row: 3, code: "六本木", shortLabel: "ROPPONGI 六本木", enName: "ROPPONGI HILLS • TOKYO MIDTOWN", streets: { ew: "六本木通り Roppongi-dori", ns: "外苑東通り Gaien-Higashi", stop: "六本木駅 (H/E/N)" }, stationLabel: "六本木 ROPPONGI • H/E/N", metroLines: ["H", "E", "N"], water: null },
        { id: "ikebukuro", col: 2, row: 1, code: "池袋", shortLabel: "IKEBUKURO 池袋", enName: "IKEBUKURO • SUNSHINE CITY", streets: { ew: "明治通り Meiji-dori", ns: "グリーン大通り", stop: "池袋駅 (JY/M/Y/F)" }, stationLabel: "池袋駅 IKEBUKURO • JY/M/Y/F", metroLines: ["JY", "M", "Y", "F"], water: null },
        { id: "ueno", col: 3, row: 1, code: "上野", shortLabel: "UENO 上野公園", enName: "UENO PARK • AMEYOKO • SHINKANSEN", streets: { ew: "中央通り Chuo-dori", ns: "昭和通り Showa-dori", stop: "上野駅 (JY/G/H/JK/SHK)" }, stationLabel: "上野駅 UENO • JY/G/H/JK/新幹線", metroLines: ["JY", "G", "H", "JK", "SHK"], water: null }
      ],
      addLines: [
        { code: "JC", num: "JC", name: "JR CHUO RAPID LINE 中央線快速", color: "#f97316", districts: ["shinjuku", "tokyo_sta"] },
        { code: "JK", num: "JK", name: "JR KEIHIN-TOHOKU LINE 京浜東北線", color: "#0284c7", districts: ["ueno", "akihabara", "tokyo_sta", "hnd_airport"] },
        { code: "SHK", num: "新幹線", name: "SHINKANSEN BULLET TRAIN 東海道・東北新幹線", color: "#1d4ed8", isExpress: true, districts: ["ueno", "tokyo_sta"] }
      ]
    },
    125: { // HONG KONG -> 10 stations, 13 lines (+Star Ferry, Peak Tram)
      addDistricts: [
        { id: "wan_chai", col: 4, row: 3, code: "灣仔", shortLabel: "WAN CHAI 灣仔", enName: "WAN CHAI • HKCEC HARBOURFRONT", streets: { ew: "軒尼詩道 Hennessy Rd", ns: "菲林明道 Fleming Rd", stop: "灣仔站 / 會展站 (ISL/EAL/TRM)" }, stationLabel: "灣仔 WAN CHAI • ISL/EAL/TRM", metroLines: ["ISL", "EAL", "TRM", "SF"], water: { name: "VICTORIA HARBOUR 維多利亞港", color: "#0369a1", bridgeName: "🌉 WAN CHAI PIER 灣仔碼頭" } },
        { id: "kwun_tong", col: 5, row: 1, code: "觀塘", shortLabel: "KWUN TONG 觀塘", enName: "KWUN TONG • KOWLOON EAST CBD2", streets: { ew: "觀塘道 Kwun Tong Rd", ns: "開源道 Hoi Yuen Rd", stop: "觀塘站 (KTL/TKL)" }, stationLabel: "觀塘 KWUN TONG • KTL/TKL", metroLines: ["KTL", "TKL"], water: null },
        { id: "shatin", col: 4, row: 0, code: "沙田", shortLabel: "SHA TIN 沙田", enName: "SHA TIN • NEW TERRITORIES HUB", streets: { ew: "沙田正街 Sha Tin Ctr St", ns: "大埔公路 Tai Po Rd", stop: "沙田站 / 大圍站 (EAL/TML)" }, stationLabel: "沙田 SHA TIN • EAL/TML", metroLines: ["EAL", "TML"], water: null }
      ],
      addLines: [
        { code: "SF", num: "天星", name: "STAR FERRY 天星小輪 (CENTRAL–WAN CHAI–TST)", color: "#15803d", districts: ["central", "wan_chai", "tst"] },
        { code: "PKT", num: "山頂", name: "THE PEAK TRAM 山頂纜車 (CENTRAL–VICTORIA PEAK)", color: "#b91c1c", districts: ["central", "peak"] }
      ]
    },
    124: { // BEIJING -> 10 stations (all 22 Beijing Subway lines!)
      addDistricts: [
        { id: "sanlitun", col: 4, row: 1, code: "三里屯", shortLabel: "三里屯 SANLITUN", enName: "SANLITUN • TAIKOO LI • EMBASSY", streets: { ew: "工人体育场北路", ns: "三里屯路", stop: "团结湖 / 工人体育场 (L3/L10/L17)" }, stationLabel: "三里屯 • 3/10/17号线", metroLines: ["L3", "L10", "L17"], water: null },
        { id: "beijing_south", col: 2, row: 4, code: "北京南", shortLabel: "北京南站 HSR", enName: "BEIJING SOUTH RAILWAY STATION • FUXING", streets: { ew: "永定门外大街", ns: "开阳路", stop: "北京南站 (L4/L14/京沪高铁)" }, stationLabel: "北京南站 • 4/14号线 / 高铁", metroLines: ["L4", "L14", "DAX"], water: null },
        { id: "summer_palace", col: 0, row: 0, code: "颐和园", shortLabel: "颐和园 SUMMER PALACE", enName: "SUMMER PALACE • KUNMING LAKE", streets: { ew: "新建宫门路", ns: "颐和园路", stop: "北宫门 / 西苑站 (L4/L16)" }, stationLabel: "颐和园 • 4/16号线", metroLines: ["L4", "L16"], water: { name: "KUNMING LAKE 昆明湖", color: "#0284c7", bridgeName: "🌉 17-ARCH BRIDGE 十七孔桥" } }
      ]
    },
    39: { // SEOUL -> 10 stations, 14 lines (+KTX High-Speed)
      addDistricts: [
        { id: "itaewon", col: 3, row: 3, code: "이태원", shortLabel: "ITAEWON 이태원", enName: "ITAEWON • HANNAM-DONG • NAMSAN", streets: { ew: "이태원로 Itaewon-ro", ns: "녹사평대로", stop: "이태원역 (6호선)" }, stationLabel: "이태원 ITAEWON • 6호선", metroLines: ["L6"], water: null },
        { id: "dongdaemun", col: 4, row: 1, code: "동대문", shortLabel: "DONGDAEMUN DDP", enName: "DONGDAEMUN DESIGN PLAZA • MARKET", streets: { ew: "을지로 Euljiro", ns: "장충단로", stop: "동대문역사문화공원 (1/2/4/5호선)" }, stationLabel: "동대문 DDP • 1/2/4/5호선", metroLines: ["L1", "L2", "L4", "L5"], water: null },
        { id: "seongsu", col: 5, row: 1, code: "성수", shortLabel: "SEONGSU 성수동", enName: "SEONGSU-DONG • SEOUL FOREST", streets: { ew: "아차산로 Achasan-ro", ns: "연무장길", stop: "성수역 (2호선 / 수인분당)" }, stationLabel: "성수 SEONGSU • 2호선 / 분당선", metroLines: ["L2", "K"], water: null }
      ],
      addLines: [
        { code: "KTX", num: "KTX", name: "KORAIL KTX HIGH-SPEED 305 km/h (SEOUL–GANGNAM)", color: "#1d4ed8", isExpress: true, districts: ["seoul_sta", "yeouido", "gangnam"] }
      ]
    },
    25: { // SINGAPORE -> 9 stations, 9 lines (+Bukit Panjang & Sengkang LRT)
      addDistricts: [
        { id: "dhoby_ghaut", col: 2, row: 2, code: "DHOBY", shortLabel: "DHOBY GHAUT", enName: "DHOBY GHAUT • 3-LINE INTERCHANGE", streets: { ew: "Orchard Rd", ns: "Bras Basah Rd", stop: "Dhoby Ghaut MRT (NSL/NEL/CCL)" }, stationLabel: "DHOBY GHAUT • NSL/NEL/CCL", metroLines: ["NSL", "NEL", "CCL"], water: null },
        { id: "bugis", col: 4, row: 2, code: "BUGIS", shortLabel: "BUGIS • KAMPONG GLAM", enName: "BUGIS JUNCTION • HAJI LANE", streets: { ew: "Victoria St", ns: "Rochor Rd", stop: "Bugis MRT (EWL/DTL)" }, stationLabel: "BUGIS • EWL/DTL", metroLines: ["EWL", "DTL"], water: null }
      ],
      addLines: [
        { code: "BPL", num: "BPL", name: "BUKIT PANJANG LRT (JURONG–NORTHWEST)", color: "#64748b", districts: ["jurong", "dhoby_ghaut"] },
        { code: "SKL", num: "SKL", name: "SENGKANG–PUNGGOL LRT & HARBOUR LINK", color: "#0ea5e9", districts: ["bugis", "marina_bay"] }
      ]
    },
    130: { // DUBAI -> 10 stations, 6 lines (+Blue Line, Dubai Ferry)
      addDistricts: [
        { id: "difc", col: 4, row: 1, code: "DIFC", shortLabel: "DIFC • GATE", enName: "DUBAI INT'L FINANCIAL CENTRE • MUSEUM OF FUTURE", streets: { ew: "Sheikh Zayed Rd", ns: "Al Mustaqbal St", stop: "Emirates Towers / Financial Centre (RED)" }, stationLabel: "DIFC • RED / BLUE LINE", metroLines: ["RED", "BLU"], water: null },
        { id: "creek", col: 5, row: 2, code: "CREEK", shortLabel: "DUBAI CREEK", enName: "DUBAI CREEK HARBOUR • AL SEEF", streets: { ew: "Ras Al Khor Rd", ns: "Baniyas Rd", stop: "Creek Metro (GRN/BLU/FRY)" }, stationLabel: "DUBAI CREEK • GRN/BLU/FERRY", metroLines: ["GRN", "BLU", "FRY"], water: { name: "DUBAI CREEK", color: "#0284c7", bridgeName: "🌉 AL GARHOUD BRIDGE" } },
        { id: "expo_city", col: 3, row: 4, code: "EXPO", shortLabel: "EXPO CITY", enName: "EXPO CITY DUBAI • AL WASL DOME", streets: { ew: "Expo Rd", ns: "Sheikh Mohammed Bin Zayed", stop: "Expo 2020 Metro (RED Route 2020)" }, stationLabel: "EXPO CITY • RED ROUTE 2020", metroLines: ["RED"], water: null }
      ],
      addLines: [
        { code: "BLU", num: "BLU", name: "DUBAI METRO BLUE LINE (CREEK–DIFC–DXB)", color: "#1d4ed8", districts: ["difc", "creek", "dxb_airport"] },
        { code: "FRY", num: "FRY", name: "RTA DUBAI FERRY (MARINA–PALM–CREEK)", color: "#0891b2", districts: ["marina", "palm", "creek"] }
      ]
    },
    27: { // SYDNEY -> 9 stations
      addDistricts: [
        { id: "barangaroo", col: 2, row: 2, code: "BARG", shortLabel: "BARANGAROO", enName: "BARANGAROO TOWERS • SYDNEY METRO M1", streets: { ew: "Hickson Rd", ns: "Barangaroo Ave", stop: "Barangaroo Metro M1 / Ferry F1" }, stationLabel: "BARANGAROO • METRO M1 / F1", metroLines: ["M1", "F1", "L2"], water: { name: "DARLING HARBOUR", color: "#0369a1", bridgeName: "🌉 BARANGAROO WHARF" } },
        { id: "surry_hills", col: 4, row: 3, code: "SURR", shortLabel: "SURRY HILLS", enName: "SURRY HILLS • CROWN ST LIGHT RAIL", streets: { ew: "Devonshire St", ns: "Crown St", stop: "Surry Hills Light Rail (L2/L3)" }, stationLabel: "SURRY HILLS • L2/L3 LIGHT RAIL", metroLines: ["L2", "L3", "T4"], water: null }
      ]
    },
    37: { // TORONTO -> 9 stations
      addDistricts: [
        { id: "yorkville", col: 3, row: 2, code: "YORK", shortLabel: "YORKVILLE • ROM", enName: "YORKVILLE • ROYAL ONTARIO MUSEUM", streets: { ew: "Bloor St W", ns: "Avenue Rd", stop: "Museum / Bay Station (L1/L2)" }, stationLabel: "YORKVILLE / BAY • L1/L2", metroLines: ["L1", "L2"], water: null },
        { id: "kensington", col: 2, row: 3, code: "KENS", shortLabel: "KENSINGTON MKT", enName: "KENSINGTON MARKET • CHINATOWN", streets: { ew: "Dundas St W", ns: "Spadina Ave", stop: "Spadina & Dundas Streetcar (504/L1)" }, stationLabel: "KENSINGTON • 504 STREETCAR", metroLines: ["504", "L1"], water: null }
      ]
    },
    38: { // VANCOUVER -> 9 stations, 6 lines (+West Coast Express, R4 RapidBus)
      addDistricts: [
        { id: "granville", col: 2, row: 2, code: "GRAN", shortLabel: "GRANVILLE • ROBSON", enName: "GRANVILLE ST • ROBSON SQUARE", streets: { ew: "Robson St", ns: "Granville St", stop: "Granville / City Centre (EXP/CAN)" }, stationLabel: "GRANVILLE • EXPO / CANADA LINE", metroLines: ["EXP", "CAN"], water: null },
        { id: "metrotown", col: 5, row: 3, code: "MTRW", shortLabel: "METROTOWN", enName: "METROTOWN • BURNABY SKYLINE", streets: { ew: "Kingsway", ns: "Willingdon Ave", stop: "Metrotown SkyTrain (EXP/R4)" }, stationLabel: "METROTOWN • EXPO LINE / R4", metroLines: ["EXP", "MIL", "R4"], water: null }
      ],
      addLines: [
        { code: "WCE", num: "WCE", name: "WEST COAST EXPRESS COMMUTER RAIL", color: "#7c3aed", isExpress: true, districts: ["waterfront_yvr", "burnaby"] },
        { code: "R4", num: "R4", name: "TRANSLINK R4 41ST AVE RAPIDBUS (UBC–METROTOWN)", color: "#15803d", districts: ["kitsilano", "metrotown"] }
      ]
    },
    113: { // BERLIN -> 9 stations
      addDistricts: [
        { id: "charlottenburg", col: 1, row: 2, code: "CHAR", shortLabel: "CHARLOTTENBURG", enName: "SCHLOSS CHARLOTTENBURG • WESTEND", streets: { ew: "Spandauer Damm", ns: "Otto-Suhr-Allee", stop: "Richard-Wagner-Platz / S Charlottenburg" }, stationLabel: "CHARLOTTENBURG • U7/S3/S5/S7/S9", metroLines: ["U2", "U7", "S3", "S5", "S7", "S9"], water: null },
        { id: "friedrichshain", col: 5, row: 2, code: "FSHN", shortLabel: "FRIEDRICHSHAIN", enName: "EAST SIDE GALLERY • WARSCHAUER STR.", streets: { ew: "Karl-Marx-Allee", ns: "Warschauer Str.", stop: "Warschauer Str. (U1/U3/S3/S5/S7/S9)" }, stationLabel: "WARSCHAUER STR. • U1/U3/U5/S-BAHN", metroLines: ["U1", "U3", "U5", "S3", "S5", "S7", "S9"], water: null }
      ]
    },
    35: { // MUNICH -> 9 stations
      addDistricts: [
        { id: "sendlinger_tor", col: 3, row: 3, code: "SEND", shortLabel: "SENDLINGER TOR", enName: "SENDLINGER TOR • GLOCKENBACH", streets: { ew: "Sonnenstraße", ns: "Lindwurmstraße", stop: "Sendlinger Tor (U1/U2/U3/U6/U7/U8)" }, stationLabel: "SENDLINGER TOR • U1/U2/U3/U6", metroLines: ["U1", "U2", "U3", "U6", "U7", "U8", "T19"], water: null },
        { id: "schwabing", col: 3, row: 1, code: "SCHW", shortLabel: "SCHWABING • LMU", enName: "MÜNCHNER FREIHEIT • ENGLISCHER GARTEN", streets: { ew: "Leopoldstraße", ns: "Feilitzschstraße", stop: "Münchner Freiheit (U3/U6)" }, stationLabel: "MÜNCHNER FREIHEIT • U3/U6", metroLines: ["U3", "U6"], water: null }
      ]
    },
    111: { // ROME -> 9 stations, 8 lines (+Tram 8, Regional FL)
      addDistricts: [
        { id: "spagna", col: 3, row: 1, code: "SPAG", shortLabel: "PIAZZA DI SPAGNA", enName: "SPANISH STEPS • VILLA BORGHESE", streets: { ew: "Via Condotti", ns: "Via del Corso", stop: "Spagna Metro A" }, stationLabel: "SPAGNA • METRO A", metroLines: ["MA"], water: null },
        { id: "testaccio", col: 3, row: 3, code: "TEST", shortLabel: "OSTIENSE • PIRAMIDE", enName: "PIRAMIDE • TESTACCIO • OSTIENSE", streets: { ew: "Via Marmorata", ns: "Via Ostiense", stop: "Piramide / Roma Ostiense (MB/FL1)" }, stationLabel: "PIRAMIDE / OSTIENSE • MB/FL1/T8", metroLines: ["MB", "FL1", "T8", "FRM"], water: null }
      ],
      addLines: [
        { code: "T8", num: "T8", name: "ATAC TRAM 8 (PIAZZA VENEZIA–TRASTEVERE)", color: "#16a34a", districts: ["pantheon", "trastevere", "testaccio"] },
        { code: "FRM", num: "FL3", name: "TRENITALIA LAZIO REGIONAL RAIL (VATICAN–OSTIENSE)", color: "#0284c7", districts: ["vatican", "trastevere", "testaccio", "termini"] }
      ]
    },
    112: { // MILAN -> 9 stations, 8 lines (+Passante S9, Historic Tram 1)
      addDistricts: [
        { id: "brera", col: 2, row: 1, code: "BRER", shortLabel: "BRERA • MOSCOVA", enName: "PINACOTECA DI BRERA • DESIGN DISTRICT", streets: { ew: "Via Brera", ns: "Corso Garibaldi", stop: "Lanza / Moscova (M2/T1)" }, stationLabel: "BRERA / LANZA • M2 / TRAM 1", metroLines: ["M2", "T1"], water: null },
        { id: "garibaldi", col: 4, row: 2, code: "GARI", shortLabel: "PORTA GARIBALDI", enName: "MILANO PORTA GARIBALDI • CORSO COMO", streets: { ew: "Corso Como", ns: "Viale Don Sturzo", stop: "Garibaldi FS (M2/M5/S9/MXP)" }, stationLabel: "GARIBALDI FS • M2/M5/S9/MXP", metroLines: ["M2", "M5", "S9", "MXP"], water: null }
      ],
      addLines: [
        { code: "S9", num: "S9", name: "TRENORD PASSANTE S-BAHN (GARIBALDI–CENTRALE)", color: "#15803d", districts: ["porta_nuova", "garibaldi", "centrale"] },
        { code: "T1", num: "T1", name: "ATM HISTORIC TRAM 1 (CASTELLO–BRERA–DUOMO)", color: "#ea580c", districts: ["castello", "brera", "duomo"] }
      ]
    },
    114: { // MADRID -> 9 stations, 14 lines (+Cercanías C3)
      addDistricts: [
        { id: "gran_via", col: 3, row: 1, code: "GVIA", shortLabel: "GRAN VÍA", enName: "GRAN VÍA • CALLAO • CHUECA", streets: { ew: "Gran Vía", ns: "Calle de Fuencarral", stop: "Gran Vía (L1/L5/C3)" }, stationLabel: "GRAN VÍA • L1/L5/CERCANÍAS", metroLines: ["L1", "L5", "C3"], water: null },
        { id: "malasana", col: 2, row: 1, code: "MALA", shortLabel: "MALASAÑA • BILBAO", enName: "MALASAÑA • TRIBUNAL • BILBAO", streets: { ew: "Calle de Fuencarral", ns: "Calle de San Bernardo", stop: "Tribunal / Bilbao (L1/L4/L10)" }, stationLabel: "MALASAÑA • L1/L4/L10", metroLines: ["L1", "L4", "L10"], water: null }
      ],
      addLines: [
        { code: "C3", num: "C3", name: "RENFE CERCANÍAS MADRID (CHAMARTÍN–SOL–ATOCHA)", color: "#7c3aed", isExpress: true, districts: ["chamartin", "gran_via", "sol", "atocha"] }
      ]
    },
    115: { // BARCELONA -> 9 stations, 15 lines (+Rodalies R2, Tram T4)
      addDistricts: [
        { id: "passeig_gracia", col: 4, row: 2, code: "PDG", shortLabel: "PASSEIG DE GRÀCIA", enName: "CASA BATLLÓ • LA PEDRERA • EIXAMPLE", streets: { ew: "C/ d'Aragó", ns: "Passeig de Gràcia", stop: "Passeig de Gràcia (L2/L3/L4/R2)" }, stationLabel: "PASSEIG DE GRÀCIA • L2/L3/L4/R2", metroLines: ["L2", "L3", "L4", "R2"], water: null },
        { id: "poblenou", col: 5, row: 2, code: "22@", shortLabel: "POBLENOU • GLÒRIES", enName: "TORRE GLÒRIES • 22@ INNOVATION", streets: { ew: "Av. Diagonal", ns: "Rambla del Poblenou", stop: "Glòries / Poblenou (L1/L4/T4)" }, stationLabel: "GLÒRIES / 22@ • L1/L4/TRAM T4", metroLines: ["L1", "L4", "T4"], water: null }
      ],
      addLines: [
        { code: "R2", num: "R2", name: "RODALIES R2 NORD AEROPORT (BCN–SANTS–PDG)", color: "#15803d", isExpress: true, districts: ["bcn_airport", "sants", "passeig_gracia"] },
        { code: "T4", num: "T4", name: "TRAMBESÒS T4 (BARCELONETA–GLÒRIES–POBLENOU)", color: "#0d9488", districts: ["barceloneta", "poblenou"] }
      ]
    },
    127: { // AMSTERDAM -> 9 stations, 9 lines (+IJ Ferry F3, Tram 4)
      addDistricts: [
        { id: "de_pijp", col: 4, row: 3, code: "PIJP", shortLabel: "DE PIJP • ALBERT CUYP", enName: "DE PIJP • ALBERT CUYP MARKET", streets: { ew: "Ceintuurbaan", ns: "Ferdinand Bolstraat", stop: "De Pijp Metro M52 / Tram 4" }, stationLabel: "DE PIJP • M52 / TRAM 4", metroLines: ["M52", "T4"], water: null },
        { id: "sloterdijk", col: 1, row: 1, code: "SLOT", shortLabel: "SLOTERDIJK", enName: "AMSTERDAM SLOTERDIJK RAIL HUB", streets: { ew: "Haarlemmerweg", ns: "Orlyplein", stop: "Sloterdijk (M50/M51/NS)" }, stationLabel: "SLOTERDIJK • M50/M51/NS", metroLines: ["M50", "M51", "NS"], water: null }
      ],
      addLines: [
        { code: "F3", num: "F3", name: "GVB FREE IJ FERRY (CENTRAAL–NOORD)", color: "#0284c7", districts: ["centraal", "noord"] },
        { code: "T4", num: "T4", name: "GVB TRAM 4 (CENTRAAL–DAM–DE PIJP–ZUIDAS)", color: "#1d4ed8", districts: ["centraal", "dam", "de_pijp", "zuidas"] }
      ]
    },
    123: { // VIENNA -> 9 stations, 9 lines (+U5 Ring/Karlsplatz)
      addDistricts: [
        { id: "karlsplatz", col: 4, row: 2, code: "KARL", shortLabel: "KARLSPLATZ • OPER", enName: "KARLSPLATZ • STAATSOPER • MUSIKVEREIN", streets: { ew: "Kärntner Ring", ns: "Wiedner Hauptstr.", stop: "Karlsplatz (U1/U2/U4/U5/Tram 1)" }, stationLabel: "KARLSPLATZ • U1/U2/U4/U5", metroLines: ["U1", "U2", "U4", "U5", "TR1"], water: null },
        { id: "naschmarkt", col: 2, row: 3, code: "NASC", shortLabel: "NASCHMARKT • MQ", enName: "MUSEUMSQUARTIER • NASCHMARKT", streets: { ew: "Wienzeile", ns: "Mariahilfer Str.", stop: "Kettenbrückengasse / MQ (U2/U4)" }, stationLabel: "NASCHMARKT / MQ • U2/U4", metroLines: ["U2", "U4"], water: null }
      ],
      addLines: [
        { code: "U5", num: "U5", name: "WIENER LINIEN U5 TURQUOISE (KARLSPLATZ–RING)", color: "#0d9488", districts: ["karlsplatz", "stephansplatz", "westbahnhof"] }
      ]
    },
    116: { // LISBON -> 9 stations, 7 lines (+Tram 15E, CP Cascais)
      addDistricts: [
        { id: "chiado", col: 2, row: 2, code: "CHIA", shortLabel: "CHIADO • ROSSIO", enName: "BAIXA-CHIADO • ROSSIO STATION", streets: { ew: "Rua Garrett", ns: "Rua do Carmo", stop: "Baixa-Chiado (AZ/VD/T28)" }, stationLabel: "BAIXA-CHIADO • AZ/VD/T28", metroLines: ["AZ", "VD", "T28"], water: null },
        { id: "cais_sodre", col: 1, row: 3, code: "CAIS", shortLabel: "CAIS DO SODRÉ", enName: "CAIS DO SODRÉ • TIME OUT MARKET", streets: { ew: "Av. 24 de Julho", ns: "Praça Duque Terceira", stop: "Cais do Sodré (VD/T15/CP)" }, stationLabel: "CAIS DO SODRÉ • VD/T15/CP", metroLines: ["VD", "T15", "CP"], water: { name: "TAGUS RIVER TEJO", color: "#0284c7", bridgeName: "🌉 CAIS DO SODRÉ PIER" } }
      ],
      addLines: [
        { code: "T15", num: "15E", name: "CARRIS TRAM 15E (BAIXA–CAIS DO SODRÉ–BELÉM)", color: "#ca8a04", districts: ["baixa", "cais_sodre", "belem"] },
        { code: "CP", num: "CP", name: "CP LINHA DE CASCAIS COASTAL RAIL", color: "#15803d", districts: ["cais_sodre", "belem"] }
      ]
    },
    129: { // BRUSSELS -> 9 stations, 8 lines (+SNCB S1)
      addDistricts: [
        { id: "sablon", col: 2, row: 2, code: "SABL", shortLabel: "SABLON • ROYAL", enName: "PLACE DU GRAND SABLON • MONT DES ARTS", streets: { ew: "Rue de la Régence", ns: "Rue Haute", stop: "Petit Sablon / Porte de Namur (M2/M6/T92)" }, stationLabel: "SABLON • M2/M6/TRAM 92", metroLines: ["M2", "M6", "T92"], water: null },
        { id: "ixelles", col: 4, row: 3, code: "IXEL", shortLabel: "IXELLES • FLAGEY", enName: "IXELLES PONDS • PLACE FLAGEY", streets: { ew: "Ch. d'Ixelles", ns: "Av. Louise", stop: "Flagey / Germoir (S1/T92)" }, stationLabel: "IXELLES FLAGEY • S1/T92", metroLines: ["S1", "T92"], water: null }
      ],
      addLines: [
        { code: "S1", num: "S1", name: "SNCB/NMBS S-TRAIN S1 (NORD–MIDI–IXELLES)", color: "#0284c7", districts: ["nord", "grand_place", "midi", "ixelles"] }
      ]
    },
    128: { // LUXEMBOURG -> 9 stations, 5 lines (+RGTR Bus, Pfaffenthal Funicular)
      addDistricts: [
        { id: "pfaffenthal", col: 3, row: 1, code: "PFAF", shortLabel: "PFAFFENTHAL", enName: "PFAFFENTHAL PANORAMIC LIFT • FUNICULAR", streets: { ew: "Rue Laurent Menager", ns: "Pont Grande-Duchesse", stop: "Pfaffenthal-Kirchberg (CFL/FUN/T1)" }, stationLabel: "PFAFFENTHAL • CFL / FUNICULAR", metroLines: ["CFL", "FUN", "T1"], water: null },
        { id: "belval", col: 1, row: 4, code: "BELV", shortLabel: "BELVAL • UNI.LU", enName: "ESCH-BELVAL • UNIVERSITY & BLAST FURNACES", streets: { ew: "Av. du Rock'n'Roll", ns: "Av. de l'Université", stop: "Belval-Université (CFL/RGTR)" }, stationLabel: "BELVAL UNI • CFL / RGTR FREE", metroLines: ["CFL", "RGTR"], water: null }
      ],
      addLines: [
        { code: "FUN", num: "FUN", name: "PFAFFENTHAL–KIRCHBERG FREE FUNICULAR", color: "#dc2626", districts: ["pfaffenthal", "kirchberg"] },
        { code: "RGTR", num: "RGTR", name: "RGTR NATIONAL FREE EXPRESS BUS", color: "#0284c7", districts: ["gare_lux", "cloche_dor", "belval", "lux_airport"] }
      ]
    },
    121: { // DUBLIN -> 9 stations, 6 lines (+Irish Rail Commuter, Dublin Bus Spine)
      addDistricts: [
        { id: "trinity", col: 4, row: 3, code: "TCD", shortLabel: "TRINITY • GRAFTON", enName: "TRINITY COLLEGE • GRAFTON ST", streets: { ew: "Nassau St", ns: "Grafton St", stop: "Trinity / Dawson Luas (GRN/DART)" }, stationLabel: "TRINITY / GRAFTON • LUAS GRN / DART", metroLines: ["GRN", "DART", "BUS"], water: null },
        { id: "smithfield", col: 2, row: 2, code: "SMTH", shortLabel: "SMITHFIELD", enName: "SMITHFIELD SQUARE • JAMESON DISTILLERY", streets: { ew: "Benburb St", ns: "Smithfield Plaza", stop: "Smithfield Luas Red Line" }, stationLabel: "SMITHFIELD • LUAS RED / COMM", metroLines: ["RED", "COMM"], water: null }
      ],
      addLines: [
        { code: "COMM", num: "COMM", name: "IRISH RAIL DUBLIN COMMUTER (HEUSTON–CONNOLLY)", color: "#15803d", districts: ["heuston", "smithfield", "connolly"] },
        { code: "BUS", num: "C1", name: "DUBLIN BUS SPINE (O'CONNELL–TRINITY–HEUSTON)", color: "#eab308", districts: ["heuston", "oconnell", "trinity", "stephens_green"] }
      ]
    },
    117: { // OSLO -> 9 stations, 9 lines (+F1 Nesodden Ferry, Trikk 19)
      addDistricts: [
        { id: "toeyen", col: 4, row: 2, code: "TØYN", shortLabel: "TØYEN • MUNCH", enName: "TØYEN BOTANICAL • ALL 5 T-BANE LINES", streets: { ew: "Økernveien", ns: "Tøyengata", stop: "Tøyen T-Bane (T1–T5)" }, stationLabel: "TØYEN • T1/T2/T3/T4/T5", metroLines: ["T1", "T2", "T3", "T4", "T5", "TR19"], water: null }
      ],
      addLines: [
        { code: "F1", num: "B10", name: "RUTER ELECTRIC FJORD FERRY (AKER BRYGGE–OPERA)", color: "#0369a1", districts: ["aker_brygge", "bjorvika"] },
        { code: "TR19", num: "19", name: "OSLO TRIKK 19 (MAJORSTUEN–OSLO S–TØYEN)", color: "#0284c7", districts: ["majorstuen", "nationaltheatret", "oslo_s", "toeyen"] }
      ]
    },
    118: { // STOCKHOLM -> 9 stations
      addDistricts: [
        { id: "slussen", col: 4, row: 3, code: "SLUS", shortLabel: "SLUSSEN", enName: "SLUSSEN WATERFRONT • SÖDERMALM LOCK", streets: { ew: "Hornsgatan", ns: "Götgatan", stop: "Slussen (T13/T14/T17/T18/T19)" }, stationLabel: "SLUSSEN • RED & GREEN T-BANA", metroLines: ["T13", "T14", "T17", "T18", "T19"], water: { name: "LAKE MÄLAREN / SALTSJÖN", color: "#0284c7", bridgeName: "🌉 SLUSSEN GOLDEN BRIDGE" } },
        { id: "odenplan", col: 2, row: 1, code: "ODEN", shortLabel: "ODENPLAN • VASASTAN", enName: "ODENPLAN • STOCKHOLM CITY LIBRARY", streets: { ew: "Odengatan", ns: "Sveavägen", stop: "Odenplan (T17/T18/T19/Pendeltåg J)" }, stationLabel: "ODENPLAN • GREEN T-BANA / J", metroLines: ["T17", "T18", "T19", "J"], water: null }
      ]
    },
    119: { // COPENHAGEN -> 9 stations
      addDistricts: [
        { id: "frederiksberg", col: 2, row: 2, code: "FRBG", shortLabel: "FREDERIKSBERG", enName: "FREDERIKSBERG GARDENS • M1/M2/M3 HUB", streets: { ew: "Gammel Kongevej", ns: "Falkoner Allé", stop: "Frederiksberg Metro (M1/M2/M3)" }, stationLabel: "FREDERIKSBERG • M1/M2/M3", metroLines: ["M1", "M2", "M3"], water: null },
        { id: "nordhavn", col: 4, row: 1, code: "NORD", shortLabel: "NORDHAVN", enName: "NORDHAVN HARBOURFRONT • M4 & S-TOG", streets: { ew: "Århusgade", ns: "Kalkbrænderiløbskaj", stop: "Nordhavn (M4/SA/SB/SC/SE)" }, stationLabel: "NORDHAVN • M4 / S-TOG", metroLines: ["M4", "SA", "SB", "SC", "SE"], water: { name: "ØRESUND HARBOUR", color: "#0284c7", bridgeName: "🌉 NORDHAVN QUAY" } }
      ]
    },
    122: { // HELSINKI -> 9 stations, 7 lines (+Jokeri Light Rail 15)
      addDistricts: [
        { id: "kallio", col: 4, row: 2, code: "KALL", shortLabel: "KALLIO • SÖRNÄINEN", enName: "KALLIO CHURCH • SÖRNÄINEN METRO", streets: { ew: "Helsinginkatu", ns: "Hämeentie", stop: "Sörnäinen Metro (M1/M2/T4)" }, stationLabel: "KALLIO / SÖRNÄINEN • M1/M2", metroLines: ["M1", "M2", "T4", "T15"], water: null },
        { id: "espoo", col: 1, row: 2, code: "AALT", shortLabel: "AALTO • OTANIEMI", enName: "OTANIEMI • AALTO UNIVERSITY TECH HUB", streets: { ew: "Otaniementie", ns: "Tietotie", stop: "Aalto-yliopisto (M1/M2/T15)" }, stationLabel: "AALTO UNI • M1/M2 / JOKERI 15", metroLines: ["M1", "M2", "T15"], water: null }
      ],
      addLines: [
        { code: "T15", num: "15", name: "RAIDE-JOKERI LIGHT RAIL 15 (AALTO–PASILA–EAST)", color: "#0d9488", districts: ["espoo", "pasila", "kallio"] }
      ]
    },
    120: { // REYKJAVÍK -> 9 stations, 5 lines (+Strætó 6)
      addDistricts: [
        { id: "hallgrimskirkja", col: 4, row: 3, code: "HALL", shortLabel: "HALLGRÍMSKIRKJA", enName: "HALLGRÍMSKIRKJA • SKÓLAVÖRÐUSTÍGUR", streets: { ew: "Skólavörðustígur", ns: "Eiríksgata", stop: "Hallgrímskirkja (S1/S3/S6)" }, stationLabel: "HALLGRÍMSKIRKJA • STRÆTÓ 1/6", metroLines: ["S1", "S3", "S6"], water: null },
        { id: "grotta", col: 1, row: 2, code: "GROT", shortLabel: "GRÓTTA LIGHTHOUSE", enName: "GRÓTTA PENINSULA • NORTHERN LIGHTS", streets: { ew: "Suðurströnd", ns: "Norðurströnd", stop: "Seltjarnarnes / Grótta (S14/S6)" }, stationLabel: "GRÓTTA • STRÆTÓ 6/14", metroLines: ["S14", "S6"], water: { name: "FAXAFLÓI BAY", color: "#0c4a6e", bridgeName: "🌉 GRÓTTA CAUSEWAY" } }
      ],
      addLines: [
        { code: "S6", num: "6", name: "STRÆTÓ LINE 6 (GRÓTTA–DOWNTOWN–HALLGRÍMSKIRKJA)", color: "#0284c7", districts: ["grotta", "laugavegur", "hallgrimskirkja", "hlemmur"] }
      ]
    },
    126: { // AUCKLAND -> 9 stations, 7 lines (+Northern Express NX1, Devonport Ferry)
      addDistricts: [
        { id: "viaduct", col: 4, row: 2, code: "VIAD", shortLabel: "VIADUCT • SKY TOWER", enName: "VIADUCT HARBOUR • WYNYARD QUARTER", streets: { ew: "Quay St", ns: "Customs St W", stop: "Downtown Ferry / Britomart (FRY/CRL/NX1)" }, stationLabel: "VIADUCT • FERRY / CRL / NX1", metroLines: ["CRL", "FRY", "NX1"], water: { name: "WAITEMATĀ HARBOUR", color: "#0284c7", bridgeName: "🌉 WYNYARD CROSSING" } },
        { id: "mt_eden", col: 2, row: 1, code: "EDEN", shortLabel: "MAUNGAWHAU • MT EDEN", enName: "MT EDEN CRATER • CRL MAUNGAWHAU STA", streets: { ew: "Mt Eden Rd", ns: "Dominion Rd", stop: "Maungawhau CRL Station (CRL/WST)" }, stationLabel: "MAUNGAWHAU • CRL / WESTERN", metroLines: ["CRL", "WST"], water: null }
      ],
      addLines: [
        { code: "NX1", num: "NX1", name: "AT NORTHERN EXPRESS NX1 (HARBOUR BRIDGE)", color: "#1d4ed8", isExpress: true, districts: ["britomart", "viaduct", "devonport"] },
        { code: "FRY", num: "FRY", name: "FULLERS WAITEMATĀ HARBOUR FERRY", color: "#0891b2", districts: ["britomart", "viaduct", "devonport"] }
      ]
    }
  };

  for (const [zidStr, exp] of Object.entries(WORLD_CITY_EXPANSIONS)) {
    const atlas = WORLD_CITY_ATLAS[parseInt(zidStr, 10)];
    if (!atlas) continue;
    const usedCells = new Set(atlas.districts.map((d) => `${d.col}_${d.row}`));
    const usedIds = new Set(atlas.districts.map((d) => d.id));
    for (const nd of exp.addDistricts || []) {
      const ck = `${nd.col}_${nd.row}`;
      if (usedCells.has(ck) || usedIds.has(nd.id)) continue;
      atlas.districts.push(nd);
      usedCells.add(ck);
      usedIds.add(nd.id);
    }
    const existingLineCodes = new Set((atlas.metroLines || []).map((l) => l.code));
    for (const nl of exp.addLines || []) {
      if (existingLineCodes.has(nl.code)) continue;
      atlas.metroLines.push(nl);
      existingLineCodes.add(nl.code);
    }
    // Sync each newly added station's metroLines codes back into atlas.metroLines[].districts
    for (const nd of exp.addDistricts || []) {
      for (const lCode of nd.metroLines || []) {
        const lineObj = (atlas.metroLines || []).find((l) => l.code === lCode);
        if (lineObj && Array.isArray(lineObj.districts) && !lineObj.districts.includes(nd.id)) {
          lineObj.districts.push(nd.id);
        }
      }
    }
  }

  // Build a Real-Geography Multi-District Open-World Metropolitan City Map for ANY Global World City (7x5 Grid = 8,960 x 5,200)!
  function buildWorldCityRegion(cfg) {
    const regId = `city_${cfg.zoneId}`;
    const atlas = WORLD_CITY_ATLAS[cfg.zoneId];
    if (!atlas) {
      const distRec = {
        col: 1, row: 1, zoneId: cfg.zoneId, code: cfg.code, major: true, region: regId,
        ox: TILE_W, oz: TILE_H, cx: TILE_W + 640, cz: TILE_H + 516
      };
      const cellEwRoad = {}, cellNsRoad = {}, cellHighwayEw = {}, cellHighwayNs = {};
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const k = `${c}_${r}`;
          cellEwRoad[k] = true; cellNsRoad[k] = true;
          if (c !== 1 || r !== 1) { cellHighwayEw[k] = cfg.highway; cellHighwayNs[k] = cfg.highway; }
        }
      }
      const countrysideLakes = {};
      if (cfg.water && Array.isArray(cfg.waterCells)) {
        for (const wk of cfg.waterCells) countrysideLakes[wk] = { name: cfg.water.name, color: cfg.water.color };
      }
      return {
        id: regId, cols: 3, rows: 3, worldW: 3 * TILE_W, worldH: 3 * TILE_H,
        grid: [distRec], corridorLinks: [], highways: [cfg.highway], countrysideLakes, hasRoundabouts: false,
        worldCity: cfg, districtByZone: { [cfg.zoneId]: distRec }, districtByCell: { "1_1": distRec },
        allDistricts: [distRec], corridorAdj: {}, cellEwRoad, cellNsRoad, cellHighwayEw, cellHighwayNs,
        zoneHighways: { [cfg.zoneId]: [cfg.highway] }
      };
    }

    const cols = 7;
    const rows = 5;
    const hw = cfg.highway;
    const districtByCell = {};
    const districtBySubId = {};
    const allDistricts = [];
    let primaryDist = null;
    let airportDist = null;
    for (const sp of atlas.districts) {
      const rec = {
        col: sp.col,
        row: sp.row,
        zoneId: cfg.zoneId,
        code: sp.code,
        major: true,
        isAirport: Boolean(sp.isAirport),
        region: regId,
        ox: sp.col * TILE_W,
        oz: sp.row * TILE_H,
        cx: sp.col * TILE_W + 640,
        cz: sp.row * TILE_H + 516,
        subDistrict: sp
      };
      districtByCell[`${sp.col}_${sp.row}`] = rec;
      districtBySubId[sp.id] = rec;
      allDistricts.push(rec);
      if (sp.isPrimary) primaryDist = rec;
      if (sp.isAirport) airportDist = rec;
    }
    if (!primaryDist) primaryDist = allDistricts[0];

    const cellEwRoad = {};
    const cellNsRoad = {};
    const cellHighwayEw = {};
    const cellHighwayNs = {};
    const addEW = (c0, c1, r, isHw) => {
      for (let c = Math.max(0, c0); c <= Math.min(cols - 1, c1); c++) {
        const k = `${c}_${r}`;
        cellEwRoad[k] = true;
        if (isHw && !districtByCell[k]) cellHighwayEw[k] = hw;
      }
    };
    const addNS = (c, r0, r1, isHw) => {
      for (let r = Math.max(0, r0); r <= Math.min(rows - 1, r1); r++) {
        const k = `${c}_${r}`;
        cellNsRoad[k] = true;
        if (isHw && !districtByCell[k]) cellHighwayNs[k] = hw;
      }
    };

    if (atlas.ring) {
      const rg = atlas.ring;
      addEW(rg.c0, rg.c1, rg.r0, true);
      addEW(rg.c0, rg.c1, rg.r1, true);
      addNS(rg.c0, rg.r0, rg.r1, true);
      addNS(rg.c1, rg.r0, rg.r1, true);
    }
    for (const art of atlas.arterials || []) {
      if (art.ew) addEW(art.ew[0], art.ew[1], art.ew[2], true);
      if (art.ns) addNS(art.ns[0], art.ns[1], art.ns[2], true);
    }
    // Guarantee every district is road-connected orthogonally to primaryDist!
    for (const d of allDistricts) {
      addEW(Math.min(d.col, primaryDist.col), Math.max(d.col, primaryDist.col), d.row, true);
      addNS(primaryDist.col, Math.min(d.row, primaryDist.row), Math.max(d.row, primaryDist.row), true);
    }

    const countrysideLakes = {};
    const wName = (cfg.water && cfg.water.name) || `${cfg.cityName} WATERFRONT`;
    const wCol = (cfg.water && cfg.water.color) || "#0284c7";
    for (const wk of atlas.waterCells || []) {
      if (!districtByCell[wk]) {
        countrysideLakes[wk] = { name: wName, color: wCol };
      }
    }

    return {
      id: regId,
      cols,
      rows,
      worldW: cols * TILE_W,
      worldH: rows * TILE_H,
      grid: allDistricts,
      corridorLinks: [],
      highways: [hw],
      countrysideLakes,
      hasRoundabouts: false,
      isMultiDistrictCity: true,
      transitTitle: atlas.transitTitle,
      transitAgency: atlas.transitAgency,
      transitColor: atlas.transitColor,
      metroLines: atlas.metroLines || [],
      mapGeo: atlas.mapGeo || null,
      worldCity: cfg,
      districtByZone: { [cfg.zoneId]: primaryDist },
      airportDistrict: airportDist || primaryDist,
      districtByCell,
      districtBySubId,
      allDistricts,
      corridorAdj: {},
      cellEwRoad,
      cellNsRoad,
      cellHighwayEw,
      cellHighwayNs,
      zoneHighways: { [cfg.zoneId]: [hw] }
    };
  }

  // =========================================================================
  // REAL-GEOGRAPHY 11x8 SHANGHAI METROPOLITAN OPEN WORLD (14,080 x 8,320)!
  // 100% True Ring Geography:
  //   - INSIDE 内环 (c=3..6, r=2..5): 外滩 The Bund (4,3 Puxi), 陆家嘴 Lujiazui 632m (5,3 Pudong),
  //     静安 Jing'an (3,3), 徐汇 Xuhui (3,4), 虹口 Hongkou (4,2), 龙阳路磁浮 Longyang (6,4), 世博 Expo (5,5)
  //   - ON 中环 (c=2..7, r=1..6): 杨浦五角场 Yangpu (4,1 Puxi), 张江科学城 Zhangjiang (7,3 Pudong)
  //   - OUTSIDE S20 外环 (c=1..8, r=0..7):
  //     * FAR WEST: 虹桥枢纽 Hongqiao SHA / HSR / 四叶草 (0,3) — OUTSIDE S20 外环 West!
  //     * FAR EAST: 浦东国际机场 PVG (10,4, primary flight arrival!) — TWO CELLS OUTSIDE S20 外环 East on East China Sea!
  // =========================================================================
  function buildShanghaiWorldRegion(cfg) {
    const regId = `city_${cfg.zoneId}`;
    const cols = 11;
    const rows = 8;

    const SH_HW_INNER  = { code: "内环高架", shortCode: "内环", shieldType: "cn", usStyle: false, name: "INNER RING ELEVATED 内环高架", destEW: "浦西 ◄ 内环高架 ► 浦东陆家嘴", destNS: "内环高架 • 浦东/浦西", speedKmh: 80 };
    const SH_HW_MIDDLE = { code: "中环高架", shortCode: "中环", shieldType: "cn", usStyle: false, name: "MIDDLE RING ELEVATED 中环高架", destEW: "五角场 ◄ 中环高架 ► 张江科学城", destNS: "中环高架 • 沪闵/军工", speedKmh: 80 };
    const SH_HW_OUTER  = { code: "S20 外环高速", shortCode: "S20", shieldType: "cn", usStyle: false, name: "S20 OUTER RING EXPY 外环高速", destEW: "虹桥 ◄ S20 外环高速 ► 浦东外环", destNS: "S20 外环高速 • 宝山/莘庄", speedKmh: 100 };
    const SH_HW_YANAN  = { code: "延安高架", shortCode: "延安", shieldType: "cn", usStyle: false, name: "YAN'AN ELEVATED EXPY 延安高架", destEW: "虹桥枢纽 ◄ 延安高架 ► 外滩/陆家嘴", destNS: "延安高架", speedKmh: 80 };
    const SH_HW_NS     = { code: "南北高架", shortCode: "南北", shieldType: "cn", usStyle: false, name: "NORTH-SOUTH ELEVATED 南北高架", destEW: "南北高架", destNS: "虹口 ◄ 南北高架 ► 南浦/卢浦/徐浦大桥", speedKmh: 80 };
    const SH_HW_S1     = { code: "S1 迎宾高速", shortCode: "S1", shieldType: "cn", usStyle: false, name: "S1 YINGBIN EXPY / MAGLEV 迎宾高速", destEW: "龙阳路磁浮 ◄ S1 外环外 ► 浦东机场 PVG", destNS: "S1 迎宾高速", speedKmh: 100 };

    const SH_GLASS_PROF = { id: "shanghai_lujiazui", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: "modern_glass", accentWallMat: "armored_steel", roofStyle: "flat", roofMat: "slate_roof", awningColor: "#0284c7", treeKind: "tree", gateStyle: "modern", isCity: true };
    const SH_BUND_PROF  = { id: "shanghai_bund_heritage", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "zurich_limestone", accentWallMat: "bern_sandstone", roofStyle: "flat", roofMat: "copper_roof", awningColor: "#047857", treeKind: "tree", gateStyle: "modern", isCity: true };
    const SH_XUHUI_PROF = { id: "shanghai_xuhui_concession", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "red_brick", accentWallMat: "bern_sandstone", roofStyle: "mansard", roofMat: "terracotta_roof", awningColor: "#b91c1c", treeKind: "tree", gateStyle: "modern", isCity: true };
    const SH_JINGAN_PROF = { id: "shanghai_jingan_luxury", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: "modern_glass", accentWallMat: "bern_sandstone", roofStyle: "flat", roofMat: "slate_roof", awningColor: "#ca8a04", treeKind: "tree", gateStyle: "modern", isCity: true };
    const SH_TECH_PROF  = { id: "shanghai_zhangjiang_tech", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: "modern_glass", accentWallMat: "modern_glass", roofStyle: "flat", roofMat: "slate_roof", awningColor: "#06b6d4", treeKind: "tree", gateStyle: "modern", isCity: true };
    const SH_EXPO_PROF  = { id: "shanghai_expo_culture", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "modern_glass", accentWallMat: "red_brick", roofStyle: "flat", roofMat: "slate_roof", awningColor: "#dc2626", treeKind: "tree", gateStyle: "modern", isCity: true };

    // =========================================================================
    // ALL 21 REAL SHANGHAI METRO / MAGLEV / AIRPORT LINK LINES (Official Colors!)
    // =========================================================================
    const SHANGHAI_METRO_LINES = [
      { code: "MAG",  num: "磁浮",   name: "SHANGHAI MAGLEV 磁浮线 431 km/h",  color: "#06b6d4", dark: "#0e7490", isMaglev: true,  districts: ["longyang", "pvg"] },
      { code: "APX",  num: "机场",   name: "AIRPORT LINK 市域机场线 160 km/h", color: "#0284c7", dark: "#0c4a6e", isExpress: true, districts: ["hongqiao", "pvg"] },
      { code: "M1",   num: "1",     name: "METRO LINE 1 地铁1号线",           color: "#e4002b", dark: "#7f1d1d", districts: ["hongkou", "bund", "xuhui"] },
      { code: "M2",   num: "2",     name: "METRO LINE 2 地铁2号线",           color: "#16a34a", dark: "#14532d", districts: ["hongqiao", "zhongshan_park", "jingan", "bund", "lujiazui", "century_ave", "longyang", "zhangjiang", "pvg"] },
      { code: "M3",   num: "3",     name: "METRO LINE 3 地铁3号线",           color: "#eab308", dark: "#854d0e", districts: ["hongkou", "zhongshan_park", "xuhui"] },
      { code: "M4",   num: "4",     name: "METRO LINE 4 地铁4号线(环线)",      color: "#7e22ce", dark: "#4c1d95", districts: ["hongkou", "zhongshan_park", "lujiazui", "century_ave", "xuhui", "jingan"] },
      { code: "M5",   num: "5",     name: "METRO LINE 5 地铁5号线",           color: "#a855f7", dark: "#581c87", districts: ["xuhui"] },
      { code: "M6",   num: "6",     name: "METRO LINE 6 地铁6号线",           color: "#db2777", dark: "#831843", districts: ["lujiazui", "century_ave", "expo"] },
      { code: "M7",   num: "7",     name: "METRO LINE 7 地铁7号线",           color: "#f97316", dark: "#9a3412", districts: ["jingan", "expo", "longyang"] },
      { code: "M8",   num: "8",     name: "METRO LINE 8 地铁8号线",           color: "#0ea5e9", dark: "#0369a1", districts: ["yangpu", "hongkou", "bund", "expo"] },
      { code: "M9",   num: "9",     name: "METRO LINE 9 地铁9号线",           color: "#38bdf8", dark: "#0369a1", districts: ["xuhui", "lujiazui", "century_ave"] },
      { code: "M10",  num: "10",    name: "METRO LINE 10 地铁10号线",         color: "#c084fc", dark: "#6b21a8", districts: ["hongqiao", "xuhui", "bund", "hongkou", "yangpu"] },
      { code: "M11",  num: "11",    name: "METRO LINE 11 地铁11号线(迪士尼)",  color: "#881337", dark: "#4c0519", districts: ["xuhui", "expo"] },
      { code: "M12",  num: "12",    name: "METRO LINE 12 地铁12号线",         color: "#0f766e", dark: "#134e4a", districts: ["xuhui", "jingan", "hongkou"] },
      { code: "M13",  num: "13",    name: "METRO LINE 13 地铁13号线",         color: "#ec4899", dark: "#831843", districts: ["jingan", "expo", "zhangjiang"] },
      { code: "M14",  num: "14",    name: "METRO LINE 14 地铁14号线",         color: "#854d0e", dark: "#422006", districts: ["jingan", "bund", "lujiazui"] },
      { code: "M15",  num: "15",    name: "METRO LINE 15 地铁15号线",         color: "#a8a29e", dark: "#44403c", districts: ["hongqiao", "xuhui"] },
      { code: "M16",  num: "16",    name: "METRO LINE 16 地铁16号线",         color: "#14b8a6", dark: "#115e59", districts: ["longyang", "zhangjiang"] },
      { code: "M17",  num: "17",    name: "METRO LINE 17 地铁17号线",         color: "#b45309", dark: "#78350f", districts: ["hongqiao"] },
      { code: "M18",  num: "18",    name: "METRO LINE 18 地铁18号线",         color: "#d97706", dark: "#78350f", districts: ["yangpu", "longyang"] },
      { code: "PJ",   num: "浦江",   name: "PUJIANG LINE 浦江线",              color: "#64748b", dark: "#334155", districts: ["expo"] }
    ];

    const SH_DISTRICT_SPECS = [
      {
        col: 10, row: 4, code: "PVG", major: true, isAirport: true, isPrimary: true,
        id: "pvg", shortLabel: "浦东机场 PVG", enName: "PUDONG INT'L AIRPORT PVG (OUTSIDE S20)", zhName: "浦东国际机场 (外环外 • 东海之滨)",
        ringZone: "外环外 • S1 迎宾高速",
        metroLines: ["MAG", "M2", "APX"],
        metroStationKind: "elevated",
        landmarkStyle: "shanghai_pvg", landmarkLabel: "✈️ SHANGHAI PUDONG INT'L (PVG)",
        stationStyle: "intl_shanghai_pvg", stationLabel: "✈ 浦东国际机场 PVG • 国际航站楼", metroLineCode: "M2", metroLineColor: "#16a34a",
        shopDoor: { shopId: "sh_pvg_dutyfree", label: "🛍️ 日上免税行 SUNRISE DUTY FREE", awning: "#be123c", storeColor: "#0f172a", displayKind: "luxury" },
        storefronts: {
          nwSign: "🛍️ 日上免税行 • SUNRISE DUTY FREE",
          nwAccent: "#be123c",
          swLeft: { label: "✈️ 中国东方航空 VIP", color: "#1d4ed8", kind: "glass" },
          swRight: { label: "☕ MANNER • T2 航站楼", color: "#0f172a", kind: "cafe" },
          seLeft: { label: "🛍️ T1/T2 免税精品廊", color: "#be123c", kind: "mall" },
          seRight: { label: "🚄 磁浮431高架站厅", color: "#0284c7", kind: "glass" }
        },
        streets: { ew: "迎宾大道 Yingbin Ave", ns: "启航路 Qihang Rd", stop: "浦东机场站 (高架磁浮431 / 地下M2 / 市域机场线)" },
        water: { name: "EAST CHINA SEA 东海", color: "#0c4a6e", bridgeName: "🌉 S1 AIRPORT CAUSEWAY" },
        highway: SH_HW_S1, profile: SH_TECH_PROF
      },
      {
        col: 5, row: 3, code: "LJZ", major: true,
        id: "lujiazui", shortLabel: "陆家嘴 LUJIAZUI", enName: "LUJIAZUI • PUDONG (INNER RING)", zhName: "陆家嘴金融城 (内环内 • 632m上海中心)",
        ringZone: "内环内 • 浦东滨江",
        metroLines: ["M2", "M4", "M6", "M9", "M14"],
        metroStationKind: "underground",
        landmarkStyle: "shanghai_lujiazui", landmarkLabel: "🏙️ SHANGHAI TOWER 632m • 陆家嘴三件套",
        stationStyle: "intl_shanghai_metro", stationLabel: "陆家嘴 地下站 • M2/M14", metroLineCode: "M2", metroLineColor: "#16a34a",
        shopDoor: { shopId: "sh_ifc_mall", label: "🏬 国金中心 IFC MALL • % ARABICA", awning: "#0284c7", storeColor: "#0f172a", displayKind: "mall" },
        storefronts: {
          nwSign: "🏬 上海国金中心 • SHANGHAI IFC MALL",
          nwAccent: "#0284c7",
          swLeft: { label: "🏦 汇丰 HSBC • 中国银行", color: "#1e3a8a", kind: "glass" },
          swRight: { label: "☕ % ARABICA • MANNER", color: "#18181b", kind: "cafe" },
          seLeft: { label: "🏬 正大广场 SUPER BRAND", color: "#0369a1", kind: "mall" },
          seRight: { label: "🍎 APPLE 浦东旗舰店", color: "#334155", kind: "glass" }
        },
        streets: { ew: "世纪大道 Century Ave", ns: "陆家嘴环路 Lujiazui Ring", stop: "陆家嘴地下站 (M2/M14 地下出入口)" },
        water: { name: "HUANGPU RIVER 黄浦江", color: "#0369a1", bridgeName: "🌉 LUJIAZUI RIVERSIDE 滨江" },
        highway: SH_HW_YANAN, profile: SH_GLASS_PROF
      },
      {
        col: 4, row: 3, code: "BUND", major: true,
        id: "bund", shortLabel: "外滩 THE BUND", enName: "THE BUND • HUANGPU (INNER RING)", zhName: "外滩 • 南京东路 (内环内)",
        ringZone: "内环内 • 浦西外滩",
        metroLines: ["M1", "M2", "M8", "M10", "M14"],
        metroStationKind: "underground",
        landmarkStyle: "shanghai_bund", landmarkLabel: "🏛️ THE BUND • 和平饭店 & 海关大楼",
        stationStyle: "intl_shanghai_metro", stationLabel: "南京东路 地下站 • M2/M10", metroLineCode: "M2", metroLineColor: "#16a34a",
        shopDoor: { shopId: "shanghai_shop", label: "🏛️ 和平饭店爵士廊 • 南京路", awning: "#065f46", storeColor: "#1f2937", displayKind: "heritage" },
        storefronts: {
          nwSign: "🏛️ 和平饭店 • PEACE HOTEL & NANJING RD",
          nwAccent: "#065f46",
          swLeft: { label: "🏬 永安百货 WING ON 1918", color: "#78350f", kind: "heritage" },
          swRight: { label: "🛍️ 南京路步行街 NANJING RD", color: "#991b1b", kind: "mall" },
          seLeft: { label: "🏦 浦发银行 • 外滩12号", color: "#1e3a8a", kind: "heritage" },
          seRight: { label: "🎷 老爵士酒吧 JAZZ BAR", color: "#064e3b", kind: "cafe" }
        },
        streets: { ew: "南京东路 Nanjing E. Rd", ns: "中山东一路 The Bund", stop: "南京东路 / 人民广场地下站 (M1/M2/M8/M10)" },
        water: { name: "HUANGPU RIVER 黄浦江", color: "#0369a1", bridgeName: "🌉 YAN'AN TUNNEL 外滩江畔" },
        highway: SH_HW_YANAN, profile: SH_BUND_PROF
      },
      {
        col: 3, row: 3, code: "JA", major: true,
        id: "jingan", shortLabel: "静安 JING'AN", enName: "JING'AN • NANJING W. (INNER RING)", zhName: "静安寺 • 南京西路 (内环内)",
        ringZone: "内环内 • 静安寺",
        metroLines: ["M2", "M4", "M7", "M12", "M13", "M14"],
        metroStationKind: "underground",
        landmarkStyle: "shanghai_jingan", landmarkLabel: "⛩️ JING'AN TEMPLE • 静安寺",
        stationStyle: "intl_shanghai_metro", stationLabel: "静安寺 地下枢纽 • M2/M7/M14", metroLineCode: "M7", metroLineColor: "#f97316",
        shopDoor: { shopId: "sh_jingan_kerry", label: "💎 恒隆广场 PLAZA 66 • 嘉里中心", awning: "#b45309", storeColor: "#292524", displayKind: "luxury" },
        storefronts: {
          nwSign: "💎 恒隆广场 PLAZA 66 • 静安嘉里中心",
          nwAccent: "#b45309",
          swLeft: { label: "☕ 星巴克臻选烘焙工坊 ROASTERY", color: "#78350f", kind: "cafe" },
          swRight: { label: "🛍️ 兴业太古汇 HKRI TAIKOO HUI", color: "#1c1917", kind: "mall" },
          seLeft: { label: "🏨 静安香格里拉 SHANGRI-LA", color: "#0f172a", kind: "glass" },
          seRight: { label: "🏬 芮欧百货 RÉEL • 久光百货", color: "#92400e", kind: "mall" }
        },
        streets: { ew: "南京西路 Nanjing W. Rd", ns: "常德路 Changde Rd", stop: "静安寺地下枢纽站 (M2/M7/M14)" },
        water: null,
        highway: SH_HW_YANAN, profile: SH_JINGAN_PROF
      },
      {
        col: 3, row: 4, code: "XH", major: true,
        id: "xuhui", shortLabel: "徐汇 XUHUI", enName: "XUHUI • FRENCH CONC. (INNER RING)", zhName: "徐家汇 • 衡复梧桐区 (内环西南)",
        ringZone: "内环内 • 徐家汇",
        metroLines: ["M1", "M3", "M4", "M5", "M9", "M10", "M11", "M12", "M15"],
        metroStationKind: "underground",
        landmarkStyle: "shanghai_xuhui", landmarkLabel: "⛪ XUJIAHUI CATHEDRAL • 徐家汇",
        stationStyle: "intl_shanghai_metro", stationLabel: "徐家汇 地下站 • M1/M9/M11", metroLineCode: "M1", metroLineColor: "#e4002b",
        shopDoor: { shopId: "sh_xuhui_wukang", label: "☕ 武康路咖啡 • 徐家汇书院", awning: "#9a3412", storeColor: "#451a03", displayKind: "books" },
        storefronts: {
          nwSign: "☕ 武康路梧桐咖啡 • 徐家汇书院 ZIKAWEI",
          nwAccent: "#9a3412",
          swLeft: { label: "📚 徐家汇书院 ZIKAWEI LIBRARY", color: "#7c2d12", kind: "books" },
          swRight: { label: "🥐 安福路手作烘焙 ANFU CAFÉ", color: "#b45309", kind: "cafe" },
          seLeft: { label: "🏬 港汇恒隆 GRAND GATEWAY 66", color: "#1e3a8a", kind: "mall" },
          seRight: { label: "🔮 美罗城 METRO CITY", color: "#0284c7", kind: "glass" }
        },
        streets: { ew: "淮海中路 Huaihai M. Rd", ns: "衡山路 Hengshan Rd", stop: "徐家汇地下站 (M1/M9/M11)" },
        water: null,
        highway: SH_HW_INNER, profile: SH_XUHUI_PROF
      },
      {
        col: 4, row: 2, code: "HK", major: true,
        id: "hongkou", shortLabel: "虹口 HONGKOU", enName: "HONGKOU • NORTH BUND (INNER RING)", zhName: "虹口 • 北外滩 (内环北)",
        ringZone: "内环内 • 虹口北外滩",
        metroLines: ["M1", "M3", "M4", "M8", "M10", "M12"],
        metroStationKind: "elevated",
        landmarkStyle: "shanghai_hongkou", landmarkLabel: "🌉 NORTH BUND • 白玉兰广场 & 外白渡桥",
        stationStyle: "intl_shanghai_metro", stationLabel: "虹口高架站 • M3明珠线 / M12", metroLineCode: "M3", metroLineColor: "#eab308",
        shopDoor: { shopId: "sh_north_bund", label: "🏬 北外滩来福士 • 白玉兰广场", awning: "#0369a1", storeColor: "#0c4a6e", displayKind: "mall" },
        storefronts: {
          nwSign: "🏬 北外滩来福士 • RAFFLES CITY NORTH BUND",
          nwAccent: "#0369a1",
          swLeft: { label: "🏢 白玉兰广场 MAGNOLIA PLAZA", color: "#0284c7", kind: "glass" },
          swRight: { label: "🎭 1933老场坊 ART HUB", color: "#475569", kind: "heritage" },
          seLeft: { label: "🧋 喜茶 HEYTEA • 滨江咖啡", color: "#0f172a", kind: "cafe" },
          seRight: { label: "⛵ 北外滩国际客运中心", color: "#0369a1", kind: "glass" }
        },
        streets: { ew: "东大名路 E. Daming Rd", ns: "四川北路 N. Sichuan Rd", stop: "虹口高架站 (M3高架明珠线 / M12地下)" },
        water: { name: "SUZHOU CREEK 苏州河", color: "#0369a1", bridgeName: "🌉 WAIBAIDU BRIDGE 外白渡桥" },
        highway: SH_HW_INNER, profile: SH_BUND_PROF
      },
      {
        col: 4, row: 1, code: "YP", major: true,
        id: "yangpu", shortLabel: "杨浦 YANGPU", enName: "YANGPU • WUJIAOCHANG (MIDDLE RING)", zhName: "杨浦 • 五角场复旦 (中环东北)",
        ringZone: "中环高架 • 浦西杨浦",
        metroLines: ["M8", "M10", "M18"],
        metroStationKind: "underground",
        landmarkStyle: "shanghai_yangpu", landmarkLabel: "🥚 WUJIAOCHANG & FUDAN • 五角场彩蛋",
        stationStyle: "intl_shanghai_metro", stationLabel: "五角场 地下站 • M10/M18", metroLineCode: "M10", metroLineColor: "#c084fc",
        shopDoor: { shopId: "sh_yangpu_fudan", label: "📚 大学路创智天地 • 复旦书局", awning: "#1d4ed8", storeColor: "#1e3a8a", displayKind: "books" },
        storefronts: {
          nwSign: "📚 大学路创智天地 KIC • 复旦书局",
          nwAccent: "#1d4ed8",
          swLeft: { label: "🎓 复旦大学 FUDAN UNIV", color: "#1e3a8a", kind: "books" },
          swRight: { label: "🧋 霸王茶姬 CHAGEE • 大学路", color: "#991b1b", kind: "cafe" },
          seLeft: { label: "🏬 五角场合生汇 HOPSON ONE", color: "#0284c7", kind: "mall" },
          seRight: { label: "💡 哔哩哔哩 / KIC 科创中心", color: "#ec4899", kind: "glass" }
        },
        streets: { ew: "邯郸路 Handan Rd", ns: "淞沪路 Songhu Rd", stop: "五角场 / 江湾体育场地下站 (M10/M18)" },
        water: null,
        highway: SH_HW_MIDDLE, profile: SH_JINGAN_PROF
      },
      {
        col: 0, row: 3, code: "SHA", major: true, isAirport: true,
        id: "hongqiao", shortLabel: "虹桥 HONGQIAO", enName: "HONGQIAO HSR • SHA (OUTSIDE S20)", zhName: "虹桥枢纽 • 四叶草 (外环西)",
        ringZone: "外环外 • 虹桥商务区",
        metroLines: ["M2", "M10", "M15", "M17", "APX"],
        metroStationKind: "underground",
        landmarkStyle: "shanghai_hongqiao", landmarkLabel: "🍀 HONGQIAO HUB • 四叶草 & 虹桥高铁",
        stationStyle: "intl_shanghai_hub", stationLabel: "✈ 虹桥国际机场 SHA • 航站楼", metroLineCode: "M17", metroLineColor: "#b45309",
        shopDoor: { shopId: "sh_hongqiao_hub", label: "🏬 虹桥天地 THE HUB • 高铁廊", awning: "#0369a1", storeColor: "#1e293b", displayKind: "mall" },
        storefronts: {
          nwSign: "🏬 虹桥天地 THE HUB • 商务购物中心",
          nwAccent: "#0369a1",
          swLeft: { label: "🍀 国家会展中心 NECC", color: "#047857", kind: "glass" },
          swRight: { label: "☕ 瑞幸咖啡 LUCKIN • 高铁站", color: "#1d4ed8", kind: "cafe" },
          seLeft: { label: "🚄 虹桥火车站 HSR HUB", color: "#0f172a", kind: "glass" },
          seRight: { label: "🛍️ 龙湖虹桥天街", color: "#0284c7", kind: "mall" }
        },
        streets: { ew: "申长路 Shenchang Rd", ns: "虹桥路 Hongqiao Rd", stop: "虹桥火车站地下换乘 (M2/M10/M17/机场线)" },
        water: null,
        highway: SH_HW_OUTER, profile: SH_TECH_PROF
      },
      {
        col: 7, row: 3, code: "ZJ", major: true,
        id: "zhangjiang", shortLabel: "张江 ZHANGJIANG", enName: "ZHANGJIANG SCIENCE CITY (MIDDLE RING)", zhName: "张江科学城 (中环东 • 浦东)",
        ringZone: "中环高架 • 张江科学城",
        metroLines: ["M2", "M13", "M16"],
        metroStationKind: "elevated",
        landmarkStyle: "shanghai_zhangjiang", landmarkLabel: "🔬 ZHANGJIANG SCIENCE GATE • 张江科学之门",
        stationStyle: "intl_shanghai_metro", stationLabel: "张江高科 高架站 • M2/M16", metroLineCode: "M16", metroLineColor: "#14b8a6",
        shopDoor: { shopId: "sh_zhangjiang_lab", label: "🔬 张江人工智能岛 • 芯片实验室", awning: "#0891b2", storeColor: "#0f172a", displayKind: "tech" },
        storefronts: {
          nwSign: "🔬 张江人工智能岛 • AI & CHIP LAB",
          nwAccent: "#0891b2",
          swLeft: { label: "🧬 张江科学会堂 SCIENCE HALL", color: "#0e7490", kind: "glass" },
          swRight: { label: "💻 半导体芯片研发园 FAB LAB", color: "#1e293b", kind: "tech" },
          seLeft: { label: "🏬 长泰广场 CHAMTIME PLAZA", color: "#0369a1", kind: "mall" },
          seRight: { label: "☕ 纳贤路科技咖啡 TECH CAFÉ", color: "#0f172a", kind: "cafe" }
        },
        streets: { ew: "祖冲之路 Zuchongzhi Rd", ns: "科苑路 Keyuan Rd", stop: "张江高科高架站 (高架M16/M2 / 地下M13)" },
        water: null,
        highway: SH_HW_MIDDLE, profile: SH_TECH_PROF
      },
      {
        col: 6, row: 4, code: "MAG", major: true,
        id: "longyang", shortLabel: "龙阳磁浮 MAGLEV", enName: "LONGYANG RD • MAGLEV 431 (INNER RING SE)", zhName: "龙阳路磁浮总站 (内环东南)",
        ringZone: "内环高架 • 龙阳路磁浮",
        metroLines: ["MAG", "M2", "M7", "M16", "M18"],
        metroStationKind: "elevated",
        landmarkStyle: "shanghai_longyang", landmarkLabel: "🚄 MAGLEV 431 km/h • 龙阳路磁浮总站",
        stationStyle: "intl_shanghai_maglev", stationLabel: "🚄 龙阳路高架站 • 磁浮431/M16", metroLineCode: "MAG", metroLineColor: "#06b6d4",
        shopDoor: { shopId: "sh_longyang_plaza", label: "🏬 浦东嘉里城 • 世纪公园运动馆", awning: "#15803d", storeColor: "#14532d", displayKind: "mall" },
        storefronts: {
          nwSign: "🏬 浦东嘉里城 KERRY PARKSIDE • 世纪公园",
          nwAccent: "#15803d",
          swLeft: { label: "🏢 新国际博览中心 SNIEC", color: "#0369a1", kind: "glass" },
          swRight: { label: "🌳 世纪公园 CENTURY PARK", color: "#166534", kind: "cafe" },
          seLeft: { label: "🚄 上海磁浮展示馆 MAGLEV", color: "#0e7490", kind: "tech" },
          seRight: { label: "🏬 龙阳广场 LONGYANG PLAZA", color: "#1e3a8a", kind: "mall" }
        },
        streets: { ew: "龙阳路 Longyang Rd", ns: "白杨路 Baiyang Rd", stop: "龙阳路高架磁浮/M16枢纽站 (地下M2/M7/M18)" },
        water: null,
        highway: SH_HW_INNER, profile: SH_TECH_PROF
      },
      {
        col: 5, row: 5, code: "EXPO", major: true,
        id: "expo", shortLabel: "世博 EXPO", enName: "EXPO • QIANTAN (INNER RING SOUTH)", zhName: "世博园 • 前滩太古里 (内环南)",
        ringZone: "内环高架 • 世博滨江",
        metroLines: ["M6", "M7", "M8", "M11", "M13", "PJ"],
        metroStationKind: "underground",
        landmarkStyle: "shanghai_expo", landmarkLabel: "🏯 CHINA ART MUSEUM • 中华艺术宫 (世博)",
        stationStyle: "intl_shanghai_metro", stationLabel: "中华艺术宫 地下站 • M8/M7", metroLineCode: "M8", metroLineColor: "#0ea5e9",
        shopDoor: { shopId: "sh_qiantan_taikooli", label: "🛍️ 前滩太古里 • 茑屋书店", awning: "#78350f", storeColor: "#1c1917", displayKind: "luxury" },
        storefronts: {
          nwSign: "🛍️ 前滩太古里 QIANTAN TAIKOO LI • 茑屋书店",
          nwAccent: "#92400e",
          swLeft: { label: "🏟️ 梅赛德斯奔驰文化中心 ARENA", color: "#0284c7", kind: "glass" },
          swRight: { label: "📚 茑屋书店 TSUTAYA BOOKS", color: "#78350f", kind: "books" },
          seLeft: { label: "🏛️ 世博源 EXPO PLACE", color: "#991b1b", kind: "mall" },
          seRight: { label: "☕ 滨江咖啡慢跑道 RIVERSIDE", color: "#1c1917", kind: "cafe" }
        },
        streets: { ew: "世博大道 Expo Ave", ns: "上南路 Shangnan Rd", stop: "中华艺术宫 / 东方体育中心地下站 (M6/M7/M8/M11)" },
        water: { name: "HUANGPU RIVER 黄浦江", color: "#0369a1", bridgeName: "🌉 LUPU BRIDGE 卢浦大桥" },
        highway: SH_HW_INNER, profile: SH_EXPO_PROF
      },
      {
        col: 2, row: 3, code: "ZS", major: true,
        id: "zhongshan_park", shortLabel: "中山公园 ZHONGSHAN", enName: "ZHONGSHAN PARK • CLOUD NINE (CHANGNING)", zhName: "中山公园 • 龙之梦枢纽 (长宁内/中环)",
        ringZone: "中环/内环 • 长宁中山公园",
        metroLines: ["M2", "M3", "M4"],
        metroStationKind: "elevated",
        landmarkStyle: "shanghai_jingan", landmarkLabel: "🌳 ZHONGSHAN PARK • 龙之梦 M2/M3/M4",
        stationStyle: "intl_shanghai_metro", stationLabel: "中山公园 高架/地下站 • M2/M3/M4", metroLineCode: "M3", metroLineColor: "#eab308",
        shopDoor: { shopId: "sh_zhongshan_mall", label: "🏬 龙之梦购物中心 CLOUD NINE MALL", awning: "#a16207", storeColor: "#1e1b4b", displayKind: "mall" },
        storefronts: {
          nwSign: "🏬 龙之梦城市生活中心 • CLOUD NINE MALL",
          nwAccent: "#a16207",
          swLeft: { label: "🏬 长宁来福士 RAFFLES CHANGNING", color: "#0369a1", kind: "mall" },
          swRight: { label: "🌳 中山公园 ZHONGSHAN PARK", color: "#15803d", kind: "cafe" },
          seLeft: { label: "🚇 M3/M4 高架双线站厅", color: "#eab308", kind: "glass" },
          seRight: { label: "🧋 阿嬷手作 • 愚园路咖啡", color: "#92400e", kind: "cafe" }
        },
        streets: { ew: "长宁路 Changning Rd", ns: "凯旋路 Kaixuan Rd", stop: "中山公园高架站 (M3/M4高架 / M2地下)" },
        water: null,
        highway: SH_HW_INNER, profile: SH_JINGAN_PROF
      },
      {
        col: 5, row: 4, code: "SJD", major: true,
        id: "century_ave", shortLabel: "世纪大道 CENTURY AVE", enName: "CENTURY AVE • 4-LINE MEGA HUB (PUDONG)", zhName: "世纪大道四线换乘枢纽 (浦东内环)",
        ringZone: "内环内 • 浦东世纪大道",
        metroLines: ["M2", "M4", "M6", "M9"],
        metroStationKind: "underground",
        landmarkStyle: "shanghai_lujiazui", landmarkLabel: "🚇 CENTURY AVE • 4-LINE MEGA HUB (M2/M4/M6/M9)",
        stationStyle: "intl_shanghai_metro", stationLabel: "世纪大道 四线地下枢纽 • M2/M4/M6/M9", metroLineCode: "M4", metroLineColor: "#7e22ce",
        shopDoor: { shopId: "sh_century_link", label: "🏬 世纪汇广场 CENTURY LINK • 1192弄", awning: "#db2777", storeColor: "#0f172a", displayKind: "mall" },
        storefronts: {
          nwSign: "🏬 世纪汇广场 CENTURY LINK • 1192弄老上海风情街",
          nwAccent: "#db2777",
          swLeft: { label: "🏢 浦东竹园金融贸易区", color: "#1e3a8a", kind: "glass" },
          swRight: { label: "☕ M STAND • SEESAW 咖啡", color: "#18181b", kind: "cafe" },
          seLeft: { label: "🏬 九六广场 96 PLAZA", color: "#db2777", kind: "mall" },
          seRight: { label: "🚇 M2/M4/M6/M9 四线换乘大厅", color: "#7e22ce", kind: "glass" }
        },
        streets: { ew: "世纪大道 Century Ave", ns: "东方路 Dongfang Rd", stop: "世纪大道四线换乘站 (M2/M4/M6/M9)" },
        water: null,
        highway: SH_HW_INNER, profile: SH_GLASS_PROF
      }
    ];

    const districtByCell = {};
    const districtBySubId = {};
    const allDistricts = [];
    let primaryDist = null;
    for (const sp of SH_DISTRICT_SPECS) {
      const rec = {
        col: sp.col,
        row: sp.row,
        zoneId: cfg.zoneId,
        code: sp.code,
        major: Boolean(sp.major),
        isAirport: Boolean(sp.isAirport),
        region: regId,
        ox: sp.col * TILE_W,
        oz: sp.row * TILE_H,
        cx: sp.col * TILE_W + 640,
        cz: sp.row * TILE_H + 516,
        subDistrict: sp
      };
      districtByCell[`${sp.col}_${sp.row}`] = rec;
      districtBySubId[sp.id] = rec;
      allDistricts.push(rec);
      if (sp.isPrimary) primaryDist = rec;
    }

    const cellEwRoad = {};
    const cellNsRoad = {};
    const cellHighwayEw = {};
    const cellHighwayNs = {};

    const addEW = (c0, c1, r, hw) => {
      for (let c = c0; c <= c1; c++) {
        const k = `${c}_${r}`;
        cellEwRoad[k] = true;
        if (hw && !districtByCell[k]) cellHighwayEw[k] = hw;
      }
    };
    const addNS = (c, r0, r1, hw) => {
      for (let r = r0; r <= r1; r++) {
        const k = `${c}_${r}`;
        cellNsRoad[k] = true;
        if (hw && !districtByCell[k]) cellHighwayNs[k] = hw;
      }
    };

    // 1. OUTER RING EXPRESSWAY (S20 外环高速): Perimeter c=1..8, r=0..7! (Hongqiao c=0 & PVG c=10 sit OUTSIDE S20 外环!)
    addEW(1, 8, 0, SH_HW_OUTER);
    addEW(1, 8, 7, SH_HW_OUTER);
    addNS(1, 0, 7, SH_HW_OUTER);
    addNS(8, 0, 7, SH_HW_OUTER);

    // 2. MIDDLE RING ELEVATED (中环高架): c=2..7, r=1..6! (Passes Yangpu Wujiaochang (4,1) & Zhangjiang (7,3)!)
    addEW(2, 7, 1, SH_HW_MIDDLE);
    addEW(2, 7, 6, SH_HW_MIDDLE);
    addNS(2, 1, 6, SH_HW_MIDDLE);
    addNS(7, 1, 6, SH_HW_MIDDLE);

    // 3. INNER RING ELEVATED (内环高架): c=3..6, r=2..5! (Strictly encloses The Bund (4,3) & Lujiazui 632m (5,3) inside 内环!)
    addEW(3, 6, 2, SH_HW_INNER);
    addEW(3, 6, 5, SH_HW_INNER);
    addNS(3, 2, 5, SH_HW_INNER);
    addNS(6, 2, 5, SH_HW_INNER);

    // 4. YAN'AN ELEVATED & CENTURY AVE (延安高架 / 世纪大道): Hongqiao (0,3) <-> S20 (1,3) <-> 中环 (2,3) <-> Jing'an (3,3) <-> Bund (4,3) <-> Lujiazui (5,3) <-> 内环 (6,3) <-> Zhangjiang (7,3) <-> S20 (8,3)!
    addEW(0, 8, 3, SH_HW_YANAN);
    // 5. NORTH-SOUTH ELEVATED (南北高架): S20 North (4,0) <-> Yangpu (4,1) <-> Hongkou (4,2) <-> Bund (4,3) <-> Nanpu (4,4) <-> Lupu (4,5) <-> 中环 (4,6) <-> Xupu/S20 South (4,7)!
    addNS(4, 0, 7, SH_HW_NS);
    // 6. S1 YINGBIN EXPY & SHANGHAI MAGLEV 431 km/h CORRIDOR: Longyang Rd (6,4, 内环SE) -> 中环 (7,4) -> S20 外环 (8,4) -> S1 Coastal Viaduct (9,4) -> PVG Airport (10,4, 外环外!)
    addEW(6, 10, 4, SH_HW_S1);
    // 7. Inner Connections for Xuhui (3,4) <-> Nanpu (4,4) <-> Longyang (6,4) & Lujiazui (5,3) <-> Expo (5,5)!
    addEW(3, 6, 4, SH_HW_INNER);
    addNS(5, 2, 6, SH_HW_INNER);

    // Real Geographic Huangpu River (黄浦江) & East China Sea (东海) Water Cells!
    const countrysideLakes = {
      "5_0": { name: "HUANGPU RIVER 黄浦江 • 吴淞口", color: "#0369a1" },
      "5_1": { name: "HUANGPU RIVER 黄浦江 • 杨浦大桥", color: "#0369a1" },
      "5_2": { name: "HUANGPU RIVER 黄浦江 • 陆家嘴北", color: "#0369a1" },
      "4_4": { name: "HUANGPU RIVER 黄浦江 • 南浦大桥", color: "#0369a1" },
      "4_5": { name: "HUANGPU RIVER 黄浦江 • 卢浦大桥", color: "#0369a1" },
      "4_6": { name: "HUANGPU RIVER 黄浦江 • 中环南", color: "#0369a1" },
      "4_7": { name: "HUANGPU RIVER 黄浦江 • 徐浦大桥", color: "#0369a1" },
      "9_0": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "9_1": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "9_2": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "9_3": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "9_5": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "9_6": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "9_7": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "10_0": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "10_1": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "10_2": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "10_3": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "10_5": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "10_6": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" },
      "10_7": { name: "EAST CHINA SEA 东海", color: "#0c4a6e" }
    };

    return {
      id: regId,
      cols,
      rows,
      worldW: cols * TILE_W,
      worldH: rows * TILE_H,
      grid: allDistricts,
      corridorLinks: [],
      highways: [SH_HW_INNER, SH_HW_MIDDLE, SH_HW_OUTER, SH_HW_YANAN, SH_HW_NS, SH_HW_S1],
      countrysideLakes,
      hasRoundabouts: false,
      isShanghaiMetro: true,
      metroLines: SHANGHAI_METRO_LINES,
      worldCity: cfg,
      districtByZone: { [cfg.zoneId]: primaryDist },
      districtByCell,
      districtBySubId,
      allDistricts,
      corridorAdj: {},
      cellEwRoad,
      cellNsRoad,
      cellHighwayEw,
      cellHighwayNs,
      zoneHighways: { [cfg.zoneId]: [SH_HW_INNER, SH_HW_MIDDLE, SH_HW_OUTER, SH_HW_YANAN, SH_HW_NS, SH_HW_S1] }
    };
  }

  // --- 10 SPECIAL ARENA OPEN-WORLD REGIONS (Fighter Jet Gauntlet, Tank Battle, Zombie Lawn, Nuclear Plant, Gotthard Bunker, Ski Peak, Paraglide Cliff, Hallenbad 50m Pool, Prime Tower 18F/35F) ---
  // Upgrades EVERY remaining legacy scene into a first-class 45° Isometric Open-World Map so ALL 142/142 zones run on the modern Open-World engine!
  const SPECIAL_ARENA_CONFIGS = [
    {
      zoneId: 69, kind: "air_base", width: 6800, minZ: 340, maxZ: 740, wallZ: 340,
      zoomGround: 0.86, zoomAir: 0.74, flag: "🇨🇭",
      title: "MEIRINGEN AIR BASE • F/A-18", subTitle: "3-SECTOR ALPINE GAUNTLET",
      accent: "#38bdf8", bg: "#1d4e6b"
    },
    {
      zoneId: 71, kind: "nuclear_plant", width: 2860, minZ: 380, maxZ: 710, wallZ: 380,
      zoomGround: 0.88, zoomAir: 0.82, flag: "🇨🇭",
      title: "KKW LEIBSTADT • REACTOR", subTitle: "AARGAU RHINE NUCLEAR DEFENSE",
      accent: "#eab308", bg: "#3b4a54"
    },
    {
      zoneId: 72, kind: "swiss_bunker", width: 2880, minZ: 396, maxZ: 696, wallZ: 396,
      zoomGround: 0.90, zoomAir: 0.86, flag: "🇨🇭",
      title: "GOTTHARD RÉDUIT • BUNKER", subTitle: "URI GRANITE ALPINE FORTRESS",
      accent: "#f59e0b", bg: "#1e2430"
    },
    {
      zoneId: 140, kind: "tank_battle", width: 3600, minZ: 380, maxZ: 716, wallZ: 380,
      zoomGround: 0.86, zoomAir: 0.82, flag: "🇨🇭",
      title: "THUN ARMORED PROVING GROUND", subTitle: "SWISS BATTLE CITY • PANZER 87",
      accent: "#f97316", bg: "#49693d"
    },
    {
      zoneId: 141, kind: "zombie_lawn", width: 3200, minZ: 396, maxZ: 706, wallZ: 396,
      zoomGround: 0.88, zoomAir: 0.84, flag: "🇨🇭",
      title: "ZÜRICH BOTANICAL LAWN", subTitle: "5-LANE CHALET DEFENSE",
      accent: "#22c55e", bg: "#3d6b35"
    },
    {
      zoneId: 8, kind: "ski_peak", width: 2450, minZ: 376, maxZ: 716, wallZ: 376,
      zoomGround: 0.88, zoomAir: 0.82, flag: "🇨🇭",
      title: "MOUNT TITLIS 3,020M • SKI", subTitle: "OBWALDEN GLACIER PISTE",
      accent: "#38bdf8", bg: "#c8e0f4"
    },
    {
      zoneId: 9, kind: "paraglide", width: 2450, minZ: 376, maxZ: 726, wallZ: 376,
      zoomGround: 0.86, zoomAir: 0.76, flag: "🇨🇭",
      title: "FIRST CLIFF 2,450M • FLY", subTitle: "GRINDELWALD ALPINE VALLEY",
      accent: "#0ea5e9", bg: "#1e6b8a"
    },
    {
      zoneId: 33, kind: "hallenbad", width: 2850, minZ: 396, maxZ: 700, wallZ: 396,
      zoomGround: 0.90, zoomAir: 0.88, flag: "🇨🇭",
      title: "HALLENBAD OERLIKON • 50M", subTitle: "ZÜRICH OLYMPIC AQUATIC ARENA",
      accent: "#06b6d4", bg: "#0e4d66"
    },
    {
      zoneId: 19, kind: "prime_cyber", width: 1850, minZ: 396, maxZ: 696, wallZ: 396,
      zoomGround: 0.92, zoomAir: 0.90, flag: "🇨🇭",
      title: "PRIME TOWER 18F • CYBER", subTitle: "ZÜRICH WEST SKYLINE DECK",
      accent: "#22d3ee", bg: "#0f172a"
    },
    {
      zoneId: 20, kind: "prime_clouds", width: 1850, minZ: 396, maxZ: 696, wallZ: 396,
      zoomGround: 0.90, zoomAir: 0.88, flag: "🇨🇭",
      title: "PRIME TOWER 35F • CLOUDS", subTitle: "ZÜRICH PANORAMIC OBSERVATORY",
      accent: "#fbbf24", bg: "#1e3a5f"
    }
  ];

  const SPECIAL_ARENA_BY_ZONE = {};
  function buildSpecialArenaWorldRegion(cfg) {
    const regId = `arena_${cfg.zoneId}`;
    const cols = Math.max(2, Math.ceil(cfg.width / TILE_W));
    const rows = 1;
    const dist = {
      zoneId: cfg.zoneId,
      region: regId,
      col: 0,
      row: 0,
      code: cfg.kind.toUpperCase().slice(0, 6),
      ox: 0,
      oz: 0,
      cx: Math.min(340, cfg.width * 0.2),
      cz: cfg.kind === "hallenbad" ? 454 : 556,
      isSpecialArena: true,
      arenaCfg: cfg
    };
    const districtByCell = {};
    for (let c = 0; c < cols; c++) districtByCell[`${c}_0`] = dist;
    return {
      id: regId,
      cols,
      rows,
      worldW: cfg.width,
      worldH: TILE_H,
      countrysideLakes: {},
      hasRoundabouts: false,
      isSpecialArena: true,
      arenaCfg: cfg,
      districtByZone: { [cfg.zoneId]: dist },
      districtByCell,
      allDistricts: [dist],
      corridorAdj: {},
      cellEwRoad: {},
      cellNsRoad: {},
      cellHighwayEw: {},
      cellHighwayNs: {},
      zoneHighways: {}
    };
  }

  const WORLD_REGIONS = { switzerland: SWISS_WORLD, bay_area: BAY_AREA_WORLD };
  const ALL_DISTRICT_BY_ZONE = { ...SWISS_WORLD.districtByZone, ...BAY_AREA_WORLD.districtByZone };
  for (const cfg of Object.values(WORLD_CITY_CONFIGS)) {
    const reg = cfg.zoneId === 24 ? buildShanghaiWorldRegion(cfg) : buildWorldCityRegion(cfg);
    WORLD_REGIONS[reg.id] = reg;
    ALL_DISTRICT_BY_ZONE[cfg.zoneId] = reg.districtByZone[cfg.zoneId];
    if (cfg.mountain && !MOUNTAIN_BACKDROP_BY_ZONE[cfg.zoneId]) {
      MOUNTAIN_BACKDROP_BY_ZONE[cfg.zoneId] = cfg.mountain;
    }
  }
  for (const aCfg of SPECIAL_ARENA_CONFIGS) {
    const aReg = buildSpecialArenaWorldRegion(aCfg);
    WORLD_REGIONS[aReg.id] = aReg;
    ALL_DISTRICT_BY_ZONE[aCfg.zoneId] = aReg.districtByZone[aCfg.zoneId];
    SPECIAL_ARENA_BY_ZONE[aCfg.zoneId] = aCfg;
  }

  // Physical 3D Building Entrance/Exit Portals linking EVERY Interior & Special Arena cleanly to its Host Open-World Swiss City!
  const SPECIAL_ARENA_HOST_MAP = {
    33: {
      hostZoneId: 31, isIndoor: true,
      ox: 334, oz: 732, exitOffZ: 684, side: "south",
      entryLabel: "🏊 HALLENBAD OERLIKON • 50M",
      exitLabel: "🚪 EXIT TO OERLIKON STREETS",
      exitDoorX: 145, wallZ: 396,
      accentColor: "#0284c7", carpetColor: "#0891b2"
    },
    19: {
      hostZoneId: 18, isIndoor: true,
      ox: 332, oz: 270, exitOffZ: 318, side: "north",
      entryLabel: "🏢 PRIME TOWER • FL.18 LOBBY",
      exitLabel: "🚪 EXIT TO PRIME TOWER STREET",
      exitDoorX: 110, wallZ: 396,
      accentColor: "#0ea5e9", carpetColor: "#0369a1"
    },
    20: {
      hostZoneId: 18, isIndoor: true,
      ox: 1148, oz: 732, exitOffZ: 684, side: "south",
      entryLabel: "☁️ CLOUDS TOP CAFÉ • 35F LIFT",
      exitLabel: "🚪 EXIT TO PRIME TOWER STREET",
      exitDoorX: 115, wallZ: 396,
      accentColor: "#d97706", carpetColor: "#b45309"
    },
    72: {
      hostZoneId: 56, isIndoor: true,
      ox: 334, oz: 732, exitOffZ: 684, side: "south",
      entryLabel: "🏔️ GOTTHARD RÉDUIT BUNKER",
      exitLabel: "🚪 EXIT TO ALTDORF STREETS",
      exitDoorX: 105, wallZ: 396,
      accentColor: "#d97706", carpetColor: "#78350f"
    },
    71: {
      hostZoneId: 104, isIndoor: false,
      ox: 1146, oz: 270, exitOffZ: 318, side: "north",
      entryLabel: "☢️ KKW LEIBSTADT PLANT GATE",
      exitLabel: "🚪 EXIT TO BADEN / AARGAU",
      exitDoorX: 105, wallZ: 380,
      accentColor: "#ca8a04", carpetColor: "#854d0e"
    },
    69: {
      hostZoneId: 58, isIndoor: false,
      ox: 1146, oz: 270, exitOffZ: 318, side: "north",
      entryLabel: "✈️ MEIRINGEN AIR BASE • F/A-18",
      exitLabel: "🚪 EXIT TO SARNEN / OBWALDEN",
      exitDoorX: 105, wallZ: 340,
      accentColor: "#dc2626", carpetColor: "#991b1b"
    },
    140: {
      hostZoneId: 77, isIndoor: false,
      ox: 1146, oz: 270, exitOffZ: 318, side: "north",
      entryLabel: "🛡️ THUN TANK PROVING GROUND",
      exitLabel: "🚪 EXIT TO THUN STREETS",
      exitDoorX: 85, wallZ: 380,
      accentColor: "#ea580c", carpetColor: "#9a3412"
    },
    141: {
      hostZoneId: 29, isIndoor: false,
      ox: 334, oz: 732, exitOffZ: 684, side: "south",
      entryLabel: "🌻 BOTANICAL LAWN CONSERVATORY",
      exitLabel: "🚪 EXIT TO ZOO ZÜRICH",
      exitDoorX: 70, wallZ: 396,
      accentColor: "#16a34a", carpetColor: "#15803d"
    },
    8: {
      hostZoneId: 7, isIndoor: false,
      ox: 334, oz: 732, exitOffZ: 684, side: "south",
      entryLabel: "🚡 TITLIS 3,020M SKI CABLEWAY",
      exitLabel: "🚡 EXIT TO KRIENS / LUZERN",
      exitDoorX: 140, wallZ: 376,
      accentColor: "#0284c7", carpetColor: "#0369a1"
    },
    9: {
      hostZoneId: 7, isIndoor: false,
      ox: 1148, oz: 732, exitOffZ: 684, side: "south",
      entryLabel: "🪂 FIRST CLIFF 2,450M GONDOLA",
      exitLabel: "🚡 EXIT TO KRIENS / LUZERN",
      exitDoorX: 95, wallZ: 376,
      accentColor: "#0ea5e9", carpetColor: "#0369a1"
    }
  };

  function getSwissOpenWorldHostZone(zoneId) {
    const meta = SPECIAL_ARENA_HOST_MAP[zoneId];
    return meta ? meta.hostZoneId : null;
  }

  function getSpecialArenaHostMeta(zoneId) {
    return SPECIAL_ARENA_HOST_MAP[zoneId] || null;
  }

  function getOpenWorldBuildingPortals(dist, zone) {
    if (!dist || !zone) return [];
    // 1. Inside any Interior / Special Arena -> Dedicated Exit Building Door back to its Host Swiss Open-World City!
    if (dist.isSpecialArena) {
      const meta = SPECIAL_ARENA_HOST_MAP[zone.id];
      if (!meta) return [];
      const wz = meta.wallZ || (dist.arenaCfg && dist.arenaCfg.wallZ) || 396;
      return [
        {
          id: `exit_arena_${zone.id}`,
          kind: "exit_arena",
          arenaZoneId: zone.id,
          targetZoneId: meta.hostZoneId,
          x: meta.exitDoorX,
          z: wz,
          exitX: meta.exitDoorX,
          exitZ: zone.isIndoorPool ? 454 : wz + 56,
          side: "north",
          label: meta.exitLabel,
          accentColor: meta.accentColor,
          carpetColor: meta.carpetColor
        }
      ];
    }
    // 2. On a Host Swiss Open-World City street -> Physical 3D Building Entrance Door(s) into its linked Interior / Special Arena(s)!
    const out = [];
    for (const [aidStr, meta] of Object.entries(SPECIAL_ARENA_HOST_MAP)) {
      if (meta.hostZoneId !== zone.id) continue;
      const arenaId = Number(aidStr);
      out.push({
        id: `enter_arena_${arenaId}`,
        kind: "enter_arena",
        arenaZoneId: arenaId,
        targetZoneId: arenaId,
        x: dist.ox + meta.ox,
        z: dist.oz + meta.oz,
        exitX: dist.ox + meta.ox,
        exitZ: dist.oz + meta.exitOffZ,
        side: meta.side,
        label: meta.entryLabel,
        accentColor: meta.accentColor,
        carpetColor: meta.carpetColor
      });
    }
    return out;
  }

  function isSpecialArenaZone(zoneId) {
    return Boolean(SPECIAL_ARENA_BY_ZONE[zoneId]);
  }
  function isSpecialArenaActive() {
    return Boolean(ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena);
  }
  function getSpecialArenaConfig(zoneId) {
    if (typeof zoneId === "number") return SPECIAL_ARENA_BY_ZONE[zoneId] || null;
    return ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena ? ACTIVE_WORLD.arenaCfg : null;
  }

  // Active Region Live References (default: Switzerland!)
  let ACTIVE_WORLD = SWISS_WORLD;
  let DISTRICT_BY_ZONE = SWISS_WORLD.districtByZone;
  let DISTRICT_BY_CELL = SWISS_WORLD.districtByCell;
  let ALL_DISTRICTS = SWISS_WORLD.allDistricts;
  let CORRIDOR_ADJ = SWISS_WORLD.corridorAdj;
  let CELL_EW_ROAD = SWISS_WORLD.cellEwRoad;
  let CELL_NS_ROAD = SWISS_WORLD.cellNsRoad;
  let CELL_HIGHWAY_EW = SWISS_WORLD.cellHighwayEw;
  let CELL_HIGHWAY_NS = SWISS_WORLD.cellHighwayNs;
  let ZONE_HIGHWAYS = SWISS_WORLD.zoneHighways;

  function setOpenWorldRegion(regionId) {
    const next = WORLD_REGIONS[regionId] || SWISS_WORLD;
    ACTIVE_WORLD = next;
    ACTIVE_REGION_ID = next.id;
    GRID_COLS = next.cols;
    GRID_ROWS = next.rows;
    WORLD_W = next.worldW;
    WORLD_H = next.worldH;
    DISTRICT_BY_ZONE = next.districtByZone;
    DISTRICT_BY_CELL = next.districtByCell;
    ALL_DISTRICTS = next.allDistricts;
    CORRIDOR_ADJ = next.corridorAdj;
    CELL_EW_ROAD = next.cellEwRoad;
    CELL_NS_ROAD = next.cellNsRoad;
    CELL_HIGHWAY_EW = next.cellHighwayEw;
    CELL_HIGHWAY_NS = next.cellHighwayNs;
    ZONE_HIGHWAYS = next.zoneHighways;
    COUNTRYSIDE_LAKES = next.countrysideLakes;
    return ACTIVE_REGION_ID;
  }

  function getOpenWorldRegion() {
    return ACTIVE_REGION_ID;
  }

  function getOpenWorldRegionForZone(zoneId) {
    const rec = ALL_DISTRICT_BY_ZONE[zoneId];
    return rec ? rec.region : null;
  }

  function setOpenWorldRegionForZone(zoneId) {
    const reg = getOpenWorldRegionForZone(zoneId);
    if (reg) setOpenWorldRegion(reg);
    return reg;
  }

  function sameOpenWorldRegion(zoneA, zoneB) {
    const rA = getOpenWorldRegionForZone(zoneA);
    const rB = getOpenWorldRegionForZone(zoneB);
    return Boolean(rA && rA === rB);
  }

  function getActiveOpenWorldBounds() {
    return {
      region: ACTIVE_REGION_ID,
      cols: GRID_COLS,
      rows: GRID_ROWS,
      worldW: WORLD_W,
      worldH: WORLD_H
    };
  }

  // Regional Metadata for Active Open-World Map (Switzerland, SF Bay Area, Shanghai 11-District Metro, ALL 30 Global World Cities, OR ALL 10 Special Arena Open Worlds!)
  function getOpenWorldRegionMeta(wx, wz) {
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena && ACTIVE_WORLD.arenaCfg) {
      const ac = ACTIVE_WORLD.arenaCfg;
      return {
        id: ACTIVE_REGION_ID,
        isSwiss: true,
        isBay: false,
        isWorldCity: false,
        isSpecialArena: true,
        arenaCfg: ac,
        flag: ac.flag || "🇨🇭",
        cityName: ac.title,
        mapSub: ac.subTitle,
        streetTag: ac.title,
        regionTheme: "ch",
        roadStyle: "ch",
        isImperial: false,
        speedLimit: 50,
        bikeShare: null,
        carShare: null,
        worldCity: null
      };
    }
    const wc = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
    if (wc) {
      let subDist = null;
      const isMulti = Boolean(ACTIVE_WORLD.isShanghaiMetro || ACTIVE_WORLD.isMultiDistrictCity);
      if (isMulti && typeof wx === "number" && typeof wz === "number") {
        const dCell = getExactCityCellAt(wx, wz) || getDistrictAt(wx, wz);
        if (dCell && dCell.subDistrict) subDist = dCell.subDistrict;
      }
      return {
        id: ACTIVE_REGION_ID,
        isSwiss: false,
        isBay: false,
        isWorldCity: true,
        isShanghaiMetro: Boolean(ACTIVE_WORLD.isShanghaiMetro),
        isMultiDistrictCity: isMulti,
        flag: wc.flag,
        cityName: wc.cityName,
        mapSub: subDist ? subDist.enName : wc.mapSub,
        subDistrict: subDist,
        streetTag: subDist ? `${wc.cityName} • ${subDist.shortLabel}` : `${wc.cityName} STREETS`,
        regionTheme: wc.regionTheme,
        roadStyle: wc.roadStyle,
        isImperial: Boolean(wc.isImperial),
        speedLimit: wc.speedLimit || 50,
        bikeShare: wc.bikeShare,
        carShare: wc.carShare,
        worldCity: wc
      };
    }
    if (ACTIVE_REGION_ID === "bay_area") {
      return {
        id: "bay_area",
        isSwiss: false,
        isBay: true,
        isWorldCity: false,
        flag: "🇺🇸",
        cityName: "SF BAY AREA",
        mapSub: "SILICON VALLEY",
        streetTag: "BAY AREA STREETS",
        regionTheme: "us",
        roadStyle: "us",
        isImperial: true,
        speedLimit: 35,
        bikeShare: { brand: "BAY WHEELS", kioskCol: "#0f766e", topCol: "#db2777", bikeCols: ["#2563eb", "#eab308", "#16a34a"] },
        carShare: { brand: "ZIPCAR EV", topCol: "#e2e8f0", wallCol: "#16a34a", darkCol: "#14532d" },
        worldCity: null
      };
    }
    return {
      id: "switzerland",
      isSwiss: true,
      isBay: false,
      isWorldCity: false,
      flag: "🇨🇭",
      cityName: "SWITZERLAND",
      mapSub: "SWISS MAP",
      streetTag: "SWISS STREETS",
      regionTheme: "ch",
      roadStyle: "ch",
      isImperial: false,
      speedLimit: 50,
      bikeShare: { brand: "PUBLIBIKE", kioskCol: "#0369a1", topCol: "#dc2626", bikeCols: ["#0ea5e9", "#0ea5e9", "#14b8a6"] },
      carShare: { brand: "MOBILITY", topCol: "#ef4444", wallCol: "#dc2626", darkCol: "#991b1b" },
      worldCity: null
    };
  }

  function getHighwayAt(wx, wz, roadLayer = null) {
    const col = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(wx / TILE_W)));
    const row = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(wz / TILE_H)));
    const cellKey = `${col}_${row}`;
    const lx = wx - col * TILE_W;
    const lz = wz - row * TILE_H;
    const dist = DISTRICT_BY_CELL[cellKey];
    const hwEW = CELL_HIGHWAY_EW[cellKey];
    const hwNS = CELL_HIGHWAY_NS[cellKey];
    const rw = getLocalRoadWidthSpec(ACTIVE_REGION_ID);
    if (!dist) {
      // Walking on ground level (roadLayer === 0) UNDERNEATH an elevated viaduct is NOT on the Autobahn!
      if (roadLayer === 0 && isElevatedViaductCell(col, row) && getOpenWorldRoadElevation(wx, wz) >= 16) {
        return null;
      }
      if (hwEW && lz >= rw.viaEwZ0 && lz <= rw.viaEwZ1) return { ...hwEW, axis: "x", isOpenAutobahn: true };
      if (hwNS && lx >= rw.viaNsX0 && lx <= rw.viaNsX1) return { ...hwNS, axis: "z", isOpenAutobahn: true };
      return null;
    }
    const zHws = ZONE_HIGHWAYS[dist.zoneId];
    if (!zHws || zHws.length === 0) return null;
    if (lz >= 515 && lz <= 658) return { ...(hwEW || zHws[0]), axis: "x", isOpenAutobahn: false };
    if (lx >= 650 && lx <= 782) return { ...(hwNS || zHws[0]), axis: "z", isOpenAutobahn: false };
    return null;
  }

  // Authentic Swiss High-Alps Highway Tunnel cells (A2 Gotthard, A13 San Bernardino, A8 Alpine):
  // STRICTLY ground-level (wy = 0) & ONLY inside mountainous Swiss Alps — NEVER floating on viaducts or in non-mountain cities!
  function isHighwayTunnelCell(c, r) {
    if (ACTIVE_REGION_ID !== "switzerland") return false;
    if (c < 0 || c >= GRID_COLS || r < 0 || r >= GRID_ROWS) return false;
    const ck = `${c}_${r}`;
    if (DISTRICT_BY_CELL[ck] || COUNTRYSIDE_LAKES[ck]) return false;
    const hwEW = CELL_HIGHWAY_EW[ck];
    const hwNS = CELL_HIGHWAY_NS[ck];
    const isHighAlps = r >= 8 || (c >= 15 && r >= 6) || (c >= 7 && c <= 14 && r >= 7);
    if (hwEW && isHighAlps && (hwEW.code === "A2" || hwEW.code === "A13" || hwEW.code === "A8")) return true;
    if (hwNS && ((hwNS.code === "A2" && r >= 9) || (hwNS.code === "A13" && r >= 8))) return true;
    return false;
  }

  // Returns true when Shanghai cell (c, r) carries a REAL Elevated Rail / Maglev Viaduct (高架轨交桥 / 磁浮高架梁)!
  // In real Shanghai, Metro NEVER runs at street level like a tram:
  //   - ELEVATED VIADUCTS (wy = 56): Maglev 431 (Longyang 6,4 <-> PVG 10,4), Line 16 / Outer Line 2 Pudong (6..8,3 & 6,3..4),
  //     and Line 3 / Line 4 Shared Elevated Northern Loop (Hongkou 4,2 <-> Yangpu 4,1 <-> North Inner Ring 3..6,2)!
  //   - COMPLETELY UNDERGROUND (wy < 0): ALL central city lines (The Bund, Lujiazui, Jing'an, Xuhui, Expo, Hongqiao & Huangpu River tunnels)!
  function isShanghaiElevatedRailCorridor(c, r, axis) {
    if (!ACTIVE_WORLD || !ACTIVE_WORLD.isShanghaiMetro) return false;
    if (c < 0 || c >= GRID_COLS || r < 0 || r >= GRID_ROWS) return false;
    if (axis === "x") {
      if (r === 4 && c >= 6 && c <= 10) return true; // Maglev 431 Elevated Guideway (Longyang <-> PVG)
      if (r === 3 && c >= 6 && c <= 8) return true;  // Pudong Elevated Line 16 / Outer M2 (Inner Ring <-> Zhangjiang <-> S20)
      if (r === 2 && c >= 3 && c <= 6) return true;  // Line 3 / Line 4 Elevated Northern Corridor (North Hongkou)
      return false;
    }
    if (axis === "z") {
      if (c === 4 && r >= 0 && r <= 2) return true;  // Line 3 (明珠线) Elevated Hongkou <-> Yangpu Viaduct
      if (c === 6 && r >= 3 && r <= 4) return true;  // Line 16 Elevated Connector (Zhangjiang/Inner Ring <-> Longyang)
      return false;
    }
    return isShanghaiElevatedRailCorridor(c, r, "x") || isShanghaiElevatedRailCorridor(c, r, "z");
  }

  // Returns { mode: "elevated" | "underground", altY } for any Shanghai Metro / Maglev train (NEVER ground level 0!).
  function getShanghaiMetroElevationAt(wx, wz, tr) {
    if (!ACTIVE_WORLD || !ACTIVE_WORLD.isShanghaiMetro) return null;
    if (!tr || tr.kind !== "train") return null;
    if (tr.subKind === "maglev" || tr.metroLevel === "elevated") {
      return { mode: "elevated", altY: SH_METRO_VIADUCT_H };
    }
    const c = Math.max(0, Math.min(GRID_COLS - 1, Math.floor((wx || 0) / TILE_W)));
    const r = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor((wz || 0) / TILE_H)));
    if (tr._isExpressPlayer && isShanghaiElevatedRailCorridor(c, r, tr.axis || "x")) {
      return { mode: "elevated", altY: SH_METRO_VIADUCT_H };
    }
    return { mode: "underground", altY: -24 };
  }

  // Returns true when countryside grid cell (c, r) carries a 3D Elevated High Bridge (高架桥: Swiss Autobahn / Bay Area Freeway)!
  // Highway Tunnel cells drop via smooth 220px ramps onto exact ground level (wy = 0) before entering the mountainside portal!
  function isElevatedViaductCell(c, r) {
    if (c < 0 || c >= GRID_COLS || r < 0 || r >= GRID_ROWS) return false;
    const ck = `${c}_${r}`;
    if (isHighwayTunnelCell(c, r)) return false;
    return !DISTRICT_BY_CELL[ck] && Boolean(CELL_HIGHWAY_EW[ck] || CELL_HIGHWAY_NS[ck]);
  }

  // Exact Road & Viaduct Connectivity per Cell — eliminates dead-end asphalt/rail stubs into empty lawns and drives smooth ramps!
  function getCellRoadConnections(c, r) {
    if (c < 0 || c >= GRID_COLS || r < 0 || r >= GRID_ROWS) {
      return {
        isCity: false, hasEW: false, hasNS: false, isElevated: false,
        connW: false, connE: false, connN: false, connS: false,
        rampW: false, rampE: false, rampN: false, rampS: false
      };
    }
    const ck = `${c}_${r}`;
    const isCity = Boolean(DISTRICT_BY_CELL[ck]);
    const hasEW = Boolean(isCity || CELL_EW_ROAD[ck]);
    const hasNS = Boolean(isCity || CELL_NS_ROAD[ck]);
    const isElevated = isElevatedViaductCell(c, r);

    const wKey = `${c - 1}_${r}`;
    const eKey = `${c + 1}_${r}`;
    const nKey = `${c}_${r - 1}`;
    const sKey = `${c}_${r + 1}`;

    const connW = hasEW && c > 0 && Boolean(DISTRICT_BY_CELL[wKey] || CELL_EW_ROAD[wKey]);
    const connE = hasEW && c + 1 < GRID_COLS && Boolean(DISTRICT_BY_CELL[eKey] || CELL_EW_ROAD[eKey]);
    const connN = hasNS && r > 0 && Boolean(DISTRICT_BY_CELL[nKey] || CELL_NS_ROAD[nKey]);
    const connS = hasNS && r + 1 < GRID_ROWS && Boolean(DISTRICT_BY_CELL[sKey] || CELL_NS_ROAD[sKey]);

    // Smooth 220px concrete on/off ramp on any connected arm of an elevated viaduct cell whose neighbor is ground-level (city or Kantonsstrasse)!
    const rampW = isElevated && connW && !isElevatedViaductCell(c - 1, r);
    const rampE = isElevated && connE && !isElevatedViaductCell(c + 1, r);
    const rampN = isElevated && connN && !isElevatedViaductCell(c, r - 1);
    const rampS = isElevated && connS && !isElevatedViaductCell(c, r + 1);

    return { isCity, hasEW, hasNS, isElevated, connW, connE, connN, connS, rampW, rampE, rampN, rampS };
  }

  // Exact Heavy-Rail Graph Topology at Junction J(c, r) = (c * TILE_W + 34, r * TILE_H + 34):
  // Determines connected W/E/N/S rail arms, collision-safe curve radii (R = 148 in open countryside, 56..112 near city blocks),
  // and exact straight-track tangent trim distances so L-corners & T-junction stems sweep into natural railway curves with ZERO unnatural 90° crosses!
  function getCellRailTopology(c, r, zones) {
    const empty = {
      isCityRail: false,
      armW: false, armE: false, armN: false, armS: false,
      contE: false, contS: false,
      hasTurnES: false, hasTurnWS: false, hasTurnEN: false, hasTurnWN: false,
      rES: 148, rWS: 148, rEN: 148, rWN: 148,
      trimW: 0, trimE: 0, trimN: 0, trimS: 0
    };
    if (c < 0 || c >= GRID_COLS || r < 0 || r >= GRID_ROWS) return empty;
    const cellEw = (cc, rr) => {
      if (cc < 0 || cc >= GRID_COLS || rr < 0 || rr >= GRID_ROWS) return false;
      const k = `${cc}_${rr}`;
      const d = DISTRICT_BY_CELL[k];
      if (d) return zones && zones[d.zoneId] ? hasSbbHeavyRail(zones[d.zoneId]) : true;
      return Boolean(CELL_EW_ROAD[k]);
    };
    const cellNs = (cc, rr) => {
      if (cc < 0 || cc >= GRID_COLS || rr < 0 || rr >= GRID_ROWS) return false;
      const k = `${cc}_${rr}`;
      const d = DISTRICT_BY_CELL[k];
      if (d) return zones && zones[d.zoneId] ? hasSbbHeavyRail(zones[d.zoneId]) : true;
      return Boolean(CELL_NS_ROAD[k]);
    };
    const ck = `${c}_${r}`;
    const dCur = DISTRICT_BY_CELL[ck];
    const isCityRail = Boolean(dCur && (!zones || !zones[dCur.zoneId] || hasSbbHeavyRail(zones[dCur.zoneId])));
    const hasEwHere = cellEw(c, r);
    const hasNsHere = cellNs(c, r);

    const armW = hasEwHere && cellEw(c - 1, r);
    const contE = hasEwHere && cellEw(c + 1, r);
    const armE = isCityRail || contE;
    const armN = hasNsHere && cellNs(c, r - 1);
    const armS = hasNsHere && cellNs(c, r + 1);
    const contS = armS;

    const hasTurnES = armE && armS;
    const hasTurnWS = armW && armS;
    const hasTurnEN = armE && armN;
    const hasTurnWN = armW && armN;

    const hasBlockSE = Boolean(dCur);
    const hasBlockSW = Boolean(DISTRICT_BY_CELL[`${c - 1}_${r}`]);
    const dN = DISTRICT_BY_CELL[`${c}_${r - 1}`];
    const hasBlockNE = Boolean(
      dN && zones && zones[dN.zoneId] && !isAirportDistrictCell(dN, zones[dN.zoneId]) && !getDistrictWaterInfo(zones[dN.zoneId], dN)
    );
    const dNW = DISTRICT_BY_CELL[`${c - 1}_${r - 1}`];
    const hasBlockNW = Boolean(
      dNW && zones && zones[dNW.zoneId] && !isAirportDistrictCell(dNW, zones[dNW.zoneId]) && !getDistrictWaterInfo(zones[dNW.zoneId], dNW)
    );
    const rES = hasBlockSE ? 136 : 228;
    const rWS = hasBlockSW ? 136 : 228;
    const rEN = hasBlockNE ? 136 : 228;
    const rWN = hasBlockNW ? 152 : 228;

    // Trim straight arms cleanly back to curve tangent points at every L-corner and every T-junction branch stem!
    let trimE = 0;
    if (armE && !armW) {
      if (armN || armS) trimE = Math.max(hasTurnES ? rES : 0, hasTurnEN ? rEN : 0);
      else trimE = 32; // Isolated terminus station starts neatly at platform west buffer
    }
    const trimW = armW && !armE && (armN || armS) ? Math.max(hasTurnWS ? rWS : 0, hasTurnWN ? rWN : 0) : 0;
    const trimS = armS && !armN && (armE || armW) ? Math.max(hasTurnES ? rES : 0, hasTurnWS ? rWS : 0) : 0;
    const trimN = armN && !armS && (armE || armW) ? Math.max(hasTurnEN ? rEN : 0, hasTurnWN ? rWN : 0) : 0;

    return {
      isCityRail,
      armW, armE, armN, armS,
      contE, contS,
      hasTurnES, hasTurnWS, hasTurnEN, hasTurnWN,
      rES, rWS, rEN, rWN,
      trimW, trimE, trimN, trimS
    };
  }

  // Exact Continuous 3D Roadway Surface Elevation (wy = 0 in cities/ground roads, smooth 0..44 ramp over 220px, flat wy = 44 on Elevated High Bridges!)
  function getOpenWorldRoadElevation(wx, wz) {
    const c = Math.floor(wx / TILE_W);
    const r = Math.floor(wz / TILE_H);
    if (c < 0 || c >= GRID_COLS || r < 0 || r >= GRID_ROWS) return 0;
    if (!isElevatedViaductCell(c, r)) return 0;
    const lx = wx - c * TILE_W;
    const lz = wz - r * TILE_H;
    const conn = getCellRoadConnections(c, r);
    const rw = getLocalRoadWidthSpec(ACTIVE_REGION_ID);
    const vx0 = rw.viaNsX0;
    const vx1 = rw.viaNsX1;
    const vz0 = rw.viaEwZ0;
    const vz1 = rw.viaEwZ1;

    // Central Elevated Viaduct Interchange Hub [vx0..vx1] x [vz0..vz1]
    if (lx >= vx0 && lx <= vx1 && lz >= vz0 && lz <= vz1) {
      return VIADUCT_DECK_H;
    }
    // Connected West Arm [0..vx0] x [vz0..vz1]
    if (conn.connW && lx >= 0 && lx < vx0 && lz >= vz0 && lz <= vz1) {
      return conn.rampW && lx < VIADUCT_RAMP_LEN ? VIADUCT_DECK_H * (lx / VIADUCT_RAMP_LEN) : VIADUCT_DECK_H;
    }
    // Connected East Arm [vx1..1280] x [vz0..vz1]
    if (conn.connE && lx > vx1 && lx <= TILE_W && lz >= vz0 && lz <= vz1) {
      const d = TILE_W - lx;
      return conn.rampE && d < VIADUCT_RAMP_LEN ? VIADUCT_DECK_H * (d / VIADUCT_RAMP_LEN) : VIADUCT_DECK_H;
    }
    // Connected North Arm [vx0..vx1] x [0..vz0]
    if (conn.connN && lz >= 0 && lz < vz0 && lx >= vx0 && lx <= vx1) {
      return conn.rampN && lz < VIADUCT_RAMP_LEN ? VIADUCT_DECK_H * (lz / VIADUCT_RAMP_LEN) : VIADUCT_DECK_H;
    }
    // Connected South Arm [vx0..vx1] x [vz1..1040]
    if (conn.connS && lz > vz1 && lz <= TILE_H && lx >= vx0 && lx <= vx1) {
      const d = TILE_H - lz;
      return conn.rampS && d < VIADUCT_RAMP_LEN ? VIADUCT_DECK_H * (d / VIADUCT_RAMP_LEN) : VIADUCT_DECK_H;
    }
    return 0;
  }

  // Exact world coordinates of every reinforced concrete bridge pier (桥墩) supporting an elevated viaduct cell (c, r)!
  function getViaductPierPositions(c, r) {
    if (!isElevatedViaductCell(c, r)) return [];
    const ox = c * TILE_W;
    const oz = r * TILE_H;
    const conn = getCellRoadConnections(c, r);
    const rwVia = getLocalRoadWidthSpec(ACTIVE_REGION_ID);
    const pierX0 = rwVia.viaNsX0 + 48;
    const pierX1 = rwVia.viaNsX1 - 48;
    const pierZ0 = rwVia.viaEwZ0 + 44;
    const pierZ1 = rwVia.viaEwZ1 - 44;
    const pts = [];
    if (conn.connN) {
      for (const pz of conn.rampN ? [oz + 245] : [oz + 96, oz + 230]) {
        pts.push({ x: ox + pierX0, z: pz }, { x: ox + pierX1, z: pz });
      }
    }
    if (conn.connE) {
      for (const px of conn.rampE ? [ox + 940] : [ox + 950, ox + 1160]) {
        pts.push({ x: px, z: oz + pierZ0 }, { x: px, z: oz + pierZ1 });
      }
    }
    pts.push(
      { x: ox + pierX0, z: oz + pierZ0 },
      { x: ox + pierX1, z: oz + pierZ0 },
      { x: ox + pierX0, z: oz + pierZ1 },
      { x: ox + pierX1, z: oz + pierZ1 }
    );
    if (conn.connW) {
      for (const px of conn.rampW ? [ox + 335] : [ox + 125, ox + 320]) {
        pts.push({ x: px, z: oz + pierZ0 }, { x: px, z: oz + pierZ1 });
      }
    }
    if (conn.connS) {
      for (const pz of conn.rampS ? [oz + 775] : [oz + 790, oz + 955]) {
        pts.push({ x: ox + pierX0, z: pz }, { x: ox + pierX1, z: pz });
      }
    }
    return pts;
  }

  // True 2-Layer High-Bridge (高架桥) Movement Physics:
  //   - Ground Layer (roadLayer === 0): Walks cleanly UNDERNEATH 44px elevated bridge decks between concrete piers (wy = 0);
  //     can ONLY ascend onto the bridge via sloped concrete on-ramps (smooth 0 -> 44 climb)!
  //   - Viaduct Layer (roadLayer === 1): Drives/walks ON TOP of the elevated deck (wy = 44), solidly contained by concrete
  //     crash-barrier parapets so entities NEVER step sideways off a 44px bridge — must descend via sloped off-ramps!
  function resolveViaductLayerMovement(prevX, prevZ, nextX, nextZ, prevLayer = 0, pad = 20, opts = null) {
    const o = opts || {};
    let rx = nextX;
    let rz = nextZ;
    const prevElev = getOpenWorldRoadElevation(prevX, prevZ);
    const nextElev = getOpenWorldRoadElevation(rx, rz);

    // Explicit teleport/spawn snap (e.g., placing a vehicle directly on a highway cell)
    if (o.forceSnapLayer || Math.hypot(rx - prevX, rz - prevZ) > 120) {
      const snappedLayer = nextElev >= 18 ? 1 : 0;
      return { x: rx, z: rz, roadLayer: snappedLayer, wy: snappedLayer === 1 ? nextElev : 0, underViaduct: false, blockedByParapet: false };
    }

    if (prevLayer === 1) {
      // Currently ON TOP of the elevated high bridge deck (wy > 0)
      if (nextElev === 0 && prevElev >= 14) {
        // Attempting to walk/drive sideways through the solid 44px concrete bridge parapet -> slide along the barrier!
        const tryX = getOpenWorldRoadElevation(rx, prevZ);
        const tryZ = getOpenWorldRoadElevation(prevX, rz);
        if (tryX > 0) {
          rz = prevZ;
        } else if (tryZ > 0) {
          rx = prevX;
        } else {
          rx = prevX;
          rz = prevZ;
        }
        const finalElev = getOpenWorldRoadElevation(rx, rz);
        return { x: rx, z: rz, roadLayer: 1, wy: Math.max(14, finalElev), underViaduct: false, blockedByParapet: true };
      }
      // Smoothly traversing deck or descending a sloped concrete off-ramp down to ground level (wy <= 4)
      if (nextElev <= 4) {
        return { x: rx, z: rz, roadLayer: 0, wy: 0, underViaduct: false, blockedByParapet: false };
      }
      return { x: rx, z: rz, roadLayer: 1, wy: nextElev, underViaduct: false, blockedByParapet: false };
    }

    // Currently ON GROUND LEVEL (roadLayer === 0)
    // 1. Entering a sloped concrete on-ramp mouth cleanly (gradual elevation step <= 12px from ground)!
    if (nextElev > 0 && nextElev <= 18 && prevElev <= 18 && Math.abs(nextElev - prevElev) <= 12) {
      const climbedLayer = nextElev >= 10 ? 1 : 0;
      return { x: rx, z: rz, roadLayer: climbedLayer, wy: nextElev, underViaduct: false, blockedByParapet: false };
    }

    // 2. Walking LATERALLY beneath a full-height elevated high-bridge span (nextElev >= 18, NOT via ramp mouth):
    //    NEVER teleport up 44px onto the bridge! Stay at ground level (wy = 0) walking UNDERNEATH between concrete piers!
    if (nextElev >= 18) {
      const c0 = Math.max(0, Math.floor((rx - 80) / TILE_W));
      const c1 = Math.min(GRID_COLS - 1, Math.floor((rx + 80) / TILE_W));
      const r0 = Math.max(0, Math.floor((rz - 80) / TILE_H));
      const r1 = Math.min(GRID_ROWS - 1, Math.floor((rz + 80) / TILE_H));
      const pierHalf = 19 + Math.min(14, pad * 0.5);
      for (let rr = r0; rr <= r1; rr++) {
        for (let cc = c0; cc <= c1; cc++) {
          const piers = getViaductPierPositions(cc, rr);
          for (const pr of piers) {
            const minX = pr.x - pierHalf;
            const maxX = pr.x + pierHalf;
            const minZ = pr.z - pierHalf;
            const maxZ = pr.z + pierHalf;
            if (rx > minX && rx < maxX && rz > minZ && rz < maxZ) {
              const penL = Math.abs(rx - minX);
              const penR = Math.abs(maxX - rx);
              const penT = Math.abs(rz - minZ);
              const penB = Math.abs(maxZ - rz);
              const m = Math.min(penL, penR, penT, penB);
              if (m === penL) rx = minX;
              else if (m === penR) rx = maxX;
              else if (m === penT) rz = minZ;
              else rz = maxZ;
            }
          }
        }
      }
      return { x: rx, z: rz, roadLayer: 0, wy: 0, underViaduct: true, blockedByParapet: false };
    }

    return { x: rx, z: rz, roadLayer: 0, wy: 0, underViaduct: false, blockedByParapet: false };
  }

  function isOpenWorldZone(zoneId) {
    return Boolean(ALL_DISTRICT_BY_ZONE[zoneId]);
  }

  function getDistrictByZoneId(zoneId) {
    return ALL_DISTRICT_BY_ZONE[zoneId] || null;
  }

  // Exact city tile lookup (returns null when hero/vehicle is in Swiss countryside between cities!)
  function getExactCityCellAt(wx, wz) {
    const col = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(wx / TILE_W)));
    const row = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(wz / TILE_H)));
    return DISTRICT_BY_CELL[`${col}_${row}`] || null;
  }

  // Region lookup: exact city if inside a city cell, otherwise nearest Swiss city on the real map!
  function getDistrictAt(wx, wz) {
    const exact = getExactCityCellAt(wx, wz);
    if (exact) return exact;
    let best = ALL_DISTRICTS[0];
    let bestD2 = Infinity;
    for (const d of ALL_DISTRICTS) {
      const dx = wx - d.cx;
      const dz = wz - d.cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        best = d;
      }
    }
    return best;
  }

  // Build an Orthogonal, 100% Building-Free Corridor Waypoint Route between ANY Two Hubs in the Same Open-World Region (Switzerland OR SF Bay Area)!
  function buildOpenWorldRouteWaypoints(fromDist, toDist, vehicleKind) {
    if (!fromDist || !toDist) return [];
    const region = WORLD_REGIONS[fromDist.region] || ACTIVE_WORLD;
    const rDistByZone = region.districtByZone;
    const rAdj = region.corridorAdj;
    const isRail = vehicleKind === "train";
    const stopX = (d) => d.ox + (isRail ? STATION_DOOR_OX : 640);
    const laneX = (col, dirZ) => col * TILE_W + getLaneOffsetForKind(vehicleKind, "z", dirZ);
    const laneZ = (row, dirX) => row * TILE_H + getLaneOffsetForKind(vehicleKind, "x", dirX);

    // 1. BFS shortest path across real regional highway & rail corridor links
    let hopDists = null;
    if (region.isShanghaiMetro) {
      const ly = region.districtBySubId && region.districtBySubId.longyang;
      if (fromDist.col === toDist.col && fromDist.row === toDist.row) {
        hopDists = [fromDist];
      } else if (ly && fromDist.col === 10 && toDist.col !== 10 && toDist !== ly) {
        hopDists = [fromDist, ly, toDist];
      } else if (ly && toDist.col === 10 && fromDist.col !== 10 && fromDist !== ly) {
        hopDists = [fromDist, ly, toDist];
      } else {
        hopDists = [fromDist, toDist];
      }
    } else if (region.isMultiDistrictCity) {
      const primary = region.districtByZone && region.districtByZone[region.worldCity && region.worldCity.zoneId];
      if (fromDist.col === toDist.col && fromDist.row === toDist.row) {
        hopDists = [fromDist];
      } else if (primary && fromDist !== primary && toDist !== primary && (fromDist.isAirport || toDist.isAirport)) {
        hopDists = [fromDist, primary, toDist];
      } else {
        hopDists = [fromDist, toDist];
      }
    }
    let nodeIds = [fromDist.zoneId, toDist.zoneId];
    if (!hopDists) {
      if (fromDist.zoneId === toDist.zoneId) {
        nodeIds = [fromDist.zoneId];
      } else {
        const visited = new Set([fromDist.zoneId]);
        const parent = {};
        const queue = [fromDist.zoneId];
        let found = false;
        while (queue.length > 0) {
          const cur = queue.shift();
          if (cur === toDist.zoneId) {
            found = true;
            break;
          }
          const nbrs = rAdj[cur] || [];
          // Prefer neighbors closer to destination in geographic grid distance
          const sorted = nbrs.slice().sort((a, b) => {
            const da = rDistByZone[a];
            const db = rDistByZone[b];
            const ha = Math.abs(da.col - toDist.col) + Math.abs(da.row - toDist.row);
            const hb = Math.abs(db.col - toDist.col) + Math.abs(db.row - toDist.row);
            return ha - hb;
          });
          for (const nb of sorted) {
            if (isRail && region.id === "switzerland" && NON_SBB_ZONES.has(nb) && nb !== toDist.zoneId) continue;
            if ((vehicleKind === "car" || vehicleKind === "bus") && nb === 1 && nb !== toDist.zoneId) continue;
            if (!visited.has(nb)) {
              visited.add(nb);
              parent[nb] = cur;
              queue.push(nb);
            }
          }
        }
        if (found) {
          const rev = [];
          let c = toDist.zoneId;
          while (c !== undefined) {
            rev.push(c);
            c = parent[c];
          }
          nodeIds = rev.reverse();
        }
      }
      hopDists = nodeIds.map((id) => rDistByZone[id]).filter(Boolean);
    }

    // 2. Convert city hops into strictly orthogonal lane-locked waypoints (guaranteed NEVER to touch a building!)
    const rawPts = [];
    const pushPt = (x, z) => {
      const prev = rawPts[rawPts.length - 1];
      if (prev && Math.abs(prev.x - x) < 2 && Math.abs(prev.z - z) < 2) return;
      rawPts.push({ x, z });
    };

    let curDirX = toDist.col >= fromDist.col ? 1 : -1;
    let curX = stopX(fromDist);
    let curZ = laneZ(fromDist.row, curDirX);
    pushPt(curX, curZ);

    for (let i = 0; i < hopDists.length - 1; i++) {
      const dA = hopDists[i];
      const dB = hopDists[i + 1];
      if (!dA || !dB) continue;
      const stepDirX = dB.col >= dA.col ? 1 : -1;
      const stepDirZ = dB.row >= dA.row ? 1 : -1;

      if (dA.row === dB.row) {
        // Pure East-West highway / rail corridor hop
        const targetZ = laneZ(dB.row, stepDirX);
        if (Math.abs(curZ - targetZ) > 2) {
          pushPt(curX, targetZ);
          curZ = targetZ;
        }
        const nextX = i === hopDists.length - 2 ? stopX(dB) : laneX(dB.col, stepDirZ);
        pushPt(nextX, curZ);
        curX = nextX;
      } else if (dA.col === dB.col) {
        // Pure North-South highway / rail corridor hop (e.g. Zürich HB -> Oerlikon -> Flughafen Zürich!)
        const nsX = laneX(dA.col, stepDirZ);
        if (Math.abs(curX - nsX) > 2) {
          pushPt(nsX, curZ);
          curX = nsX;
        }
        const nextZ = laneZ(dB.row, stepDirX);
        pushPt(curX, nextZ);
        curZ = nextZ;
      } else {
        // Orthogonal L-hop along corridor: horizontal along dA.row to dB.col, then vertical along dB.col to dB.row
        const rowZ = laneZ(dA.row, stepDirX);
        if (Math.abs(curZ - rowZ) > 2) {
          pushPt(curX, rowZ);
          curZ = rowZ;
        }
        const turnX = laneX(dB.col, stepDirZ);
        pushPt(turnX, curZ);
        curX = turnX;
        const destZ = laneZ(dB.row, stepDirX);
        pushPt(curX, destZ);
        curZ = destZ;
      }
    }

    // Final pull-in to exact destination stop plaza / SBB station platform!
    const finalDirX = toDist.col >= fromDist.col ? 1 : -1;
    const finalZ = laneZ(toDist.row, finalDirX);
    const finalX = stopX(toDist);
    if (Math.abs(curZ - finalZ) > 2) pushPt(curX, finalZ);
    pushPt(finalX, finalZ);

    // 3. Simplify collinear middle points so straight multi-cell highway runs are silky smooth!
    const clean = [];
    for (const pt of rawPts) {
      while (clean.length >= 2) {
        const a = clean[clean.length - 2];
        const b = clean[clean.length - 1];
        const sameX = Math.abs(a.x - b.x) < 2 && Math.abs(b.x - pt.x) < 2;
        const sameZ = Math.abs(a.z - b.z) < 2 && Math.abs(b.z - pt.z) < 2;
        if (sameX || sameZ) clean.pop();
        else break;
      }
      clean.push(pt);
    }

    // 4. For heavy-rail trains AND street trams, replace every sharp 90° corner vertex with a smooth circular curve arc
    //    matching our swept curved tracks (R = 126px for city tram intersections, R = 128px countryside / 52px city for heavy rail — ZERO building clipping!)
    const isTramRoute = vehicleKind === "tram";
    if ((isRail || isTramRoute) && clean.length >= 3) {
      const curved = [clean[0]];
      for (let i = 1; i < clean.length - 1; i++) {
        const prev = clean[i - 1];
        const cur = clean[i];
        const next = clean[i + 1];
        const dx1 = cur.x - prev.x;
        const dz1 = cur.z - prev.z;
        const dx2 = next.x - cur.x;
        const dz2 = next.z - cur.z;
        const len1 = Math.hypot(dx1, dz1);
        const len2 = Math.hypot(dx2, dz2);
        const isPerp =
          len1 > 32 &&
          len2 > 32 &&
          ((Math.abs(dx1) > 2 && Math.abs(dz1) < 2 && Math.abs(dx2) < 2 && Math.abs(dz2) > 2) ||
            (Math.abs(dx1) < 2 && Math.abs(dz1) > 2 && Math.abs(dx2) > 2 && Math.abs(dz2) < 2));
        if (!isPerp) {
          curved.push(cur);
          continue;
        }
        const ux1 = dx1 / len1;
        const uz1 = dz1 / len1;
        const ux2 = dx2 / len2;
        const uz2 = dz2 / len2;
        let maxR = 128;
        if (isTramRoute) {
          // Matches our sweeping R = 128px curved street tram turnouts centered in the building-free intersection [424..856] x [270..736]!
          maxR = 126;
        } else {
          // Pick matching heavy-rail corner radius: huge 210px sweep in open countryside, sweeping 124px curve in cities!
          const cCol = Math.floor((cur.x + 20) / TILE_W);
          const cRow = Math.floor((cur.z + 20) / TILE_H);
          const nearCity =
            Boolean(DISTRICT_BY_CELL[`${cCol}_${cRow}`]) ||
            Boolean(DISTRICT_BY_CELL[`${cCol - 1}_${cRow}`]) ||
            Boolean(DISTRICT_BY_CELL[`${cCol}_${cRow - 1}`]);
          maxR = nearCity ? 124 : 210;
        }
        const turnR = Math.min(maxR, len1 * 0.44, len2 * 0.44);
        if (turnR < 22) {
          curved.push(cur);
          continue;
        }
        // Circular arc center C = (cur - turnR*u1) + turnR*u2; arc from P_in = cur - turnR*u1 to P_out = cur + turnR*u2
        const pinX = cur.x - ux1 * turnR;
        const pinZ = cur.z - uz1 * turnR;
        const cxArc = pinX + ux2 * turnR;
        const czArc = pinZ + uz2 * turnR;
        const a0 = Math.atan2(pinZ - czArc, pinX - cxArc);
        const poutX = cur.x + ux2 * turnR;
        const poutZ = cur.z + uz2 * turnR;
        let a1 = Math.atan2(poutZ - czArc, poutX - cxArc);
        let dA = a1 - a0;
        while (dA > Math.PI) dA -= Math.PI * 2;
        while (dA < -Math.PI) dA += Math.PI * 2;
        const arcSteps = 8;
        for (let s = 0; s <= arcSteps; s++) {
          const ang = a0 + (dA * s) / arcSteps;
          curved.push({
            x: cxArc + Math.cos(ang) * turnR,
            z: czArc + Math.sin(ang) * turnR,
            curved: s > 0 && s < arcSteps
          });
        }
      }
      curved.push(clean[clean.length - 1]);
      return curved;
    }

    return clean;
  }

  // Returns true for ANY open-air Airport district across Switzerland (ZRH/BSL/GVA), Bay Area (SFO/SJC), Shanghai (PVG/SHA) & ALL 30 World City Airports!
  function isAirportDistrictCell(dist, zone) {
    if (!dist || !zone) return false;
    if (dist.subDistrict) return Boolean(dist.subDistrict.isAirport);
    return Boolean(dist.isAirport || zone.id === 4 || zone.id === 12 || zone.id === 15 || zone.id === 22 || zone.id === 139);
  }

  // Authentic Runway Numbers per Airport for giant multi-tile runways & markings!
  function getAirportRunwayTag(zone, dist) {
    const id = zone ? zone.id : -1;
    const subId = dist && dist.subDistrict ? dist.subDistrict.id : "";
    if (id === 4) return { left: "16", right: "34", label: "RWY 16 / 34 • ZÜRICH-KLOTEN INT'L (ZRH)" };
    if (id === 12) return { left: "15", right: "33", label: "RWY 15 / 33 • EUROAIRPORT (BSL)" };
    if (id === 15) return { left: "04", right: "22", label: "RWY 04 / 22 • GENÈVE INT'L (GVA)" };
    if (id === 22) return { left: "28L", right: "10R", label: "RWY 28L / 28R • SAN FRANCISCO (SFO)" };
    if (id === 139) return { left: "30L", right: "12R", label: "RWY 30L / 30R • SAN JOSE (SJC)" };
    if (subId === "pvg" || id === 24) return { left: "17R", right: "35L", label: "RWY 17R / 35L • PUDONG INT'L (PVG)" };
    if (subId === "hongqiao") return { left: "18L", right: "36R", label: "RWY 18L / 36R • HONGQIAO (SHA)" };
    if (id === 117) return { left: "01L", right: "19R", label: "RWY 01L / 19R • OSLO GARDERMOEN (OSL)" };
    const code = (dist && dist.code) || (zone && zone.shortName ? zone.shortName.slice(0, 4).toUpperCase() : "INTL");
    return { left: "09L", right: "27R", label: `RWY 09L / 27R • ${code} INT'L AIRPORT` };
  }

  // Multi-Tile Open-Air Airport Airfield Expansion!
  // Any empty non-district, non-lake cell directly adjacent to an Airport District automatically becomes part of that
  // Airport's GIANT Open-Air Runway, Parallel Taxiway, Hangar & Remote Widebody Jet Apron Complex (2,560px–3,840px wide!)
  function getAirportAirfieldExpansion(c, r, zones) {
    if (c < 0 || c >= GRID_COLS || r < 0 || r >= GRID_ROWS) return null;
    const ck = `${c}_${r}`;
    if (DISTRICT_BY_CELL[ck] || COUNTRYSIDE_LAKES[ck]) return null;
    const dirs = [
      [c - 1, r, "east"],
      [c + 1, r, "west"],
      [c, r - 1, "south"],
      [c, r + 1, "north"]
    ];
    for (const [nc, nr, side] of dirs) {
      if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) continue;
      const nd = DISTRICT_BY_CELL[`${nc}_${nr}`];
      if (!nd) continue;
      const nz = zones && zones[nd.zoneId];
      if (nz && isAirportDistrictCell(nd, nz)) {
        const country = (window.ZCR && window.ZCR.getZoneCountryCode ? window.ZCR.getZoneCountryCode(nz) : nz.country) || "CH";
        return {
          parentDist: nd,
          parentZone: nz,
          side,
          country,
          rwy: getAirportRunwayTag(nz, nd)
        };
      }
    }
    return null;
  }

  // REAL-WORLD CITY & DISTRICT BUILDING HEIGHT PROFILES!
  // Reflects actual urban skylines: supertall CBDs (Dubai, NYC Midtown/Wall St, HK Central, Shanghai Lujiazui,
  // Paris La Défense, London Canary Wharf, Beijing Guomao, Seoul Jamsil/Gangnam) soar to 250–326px,
  // modern CBDs (Tokyo Shinjuku, Singapore Marina Bay, SF Downtown, Toronto, Sydney, Basel Roche, Zürich Prime) reach 198–268px,
  // classic European capitals (Paris Haussmann 6-story, London Westminster, Berlin Traufhöhe, Vienna Ring, Swiss Altstadt) stay 124–156px,
  // while low-rise Silicon Valley tech campuses, Amsterdam canal houses, historic Rome, Dublin, Reykjavík & Alpine villages stay 86–124px!
  function getCityRealBuildingHeightProfile(zone, dist) {
    const isAir = isAirportDistrictCell(dist, zone);
    if (isAir) {
      return { nw: 88, ne: 118, sw: 88, se: 96, tier: "airport", approxMeters: 16, roofOverride: "flat" };
    }
    const zid = zone ? zone.id : -1;
    const subId = dist && dist.subDistrict ? String(dist.subDistrict.id || "") : "";

    // 1. DUBAI (Z130): World's tallest skyline (Burj Khalifa 828m / Dubai Marina / DIFC) vs Heritage Deira Creek
    if (zid === 130) {
      if (subId === "downtown_dxb" || subId === "marina" || subId === "difc" || subId === "") {
        return { nw: 280, ne: 292, sw: 312, se: 326, tier: "supertall", approxMeters: 390, roofOverride: "flat" };
      }
      if (subId === "deira" || subId === "creek") {
        return { nw: 146, ne: 158, sw: 150, se: 162, tier: "midrise", approxMeters: 36, roofOverride: "flat" };
      }
      return { nw: 224, ne: 238, sw: 254, se: 268, tier: "highrise", approxMeters: 210, roofOverride: "flat" };
    }

    // 2. NEW YORK CITY (Z131): Manhattan Supertalls vs SoHo Cast-Iron Lofts & Outer Boroughs
    if (zid === 131) {
      if (["midtown", "times_sq", "wall_st", "grand_central", "hudson_yards", ""].includes(subId)) {
        return { nw: 268, ne: 278, sw: 296, se: 310, tier: "supertall", approxMeters: 340, roofOverride: "flat" };
      }
      if (subId === "soho") {
        return { nw: 142, ne: 152, sw: 140, se: 150, tier: "midrise", approxMeters: 28, roofOverride: "flat" };
      }
      return { nw: 192, ne: 204, sw: 202, se: 214, tier: "highrise", approxMeters: 135, roofOverride: "flat" };
    }

    // 3. HONG KONG (Z125): World's densest vertical supertall skyline vs Victoria Peak hillside villas
    if (zid === 125) {
      if (subId === "peak") {
        return { nw: 108, ne: 120, sw: 104, se: 114, tier: "lowrise", approxMeters: 16, roofOverride: null };
      }
      if (["central", "west_kowloon", "causeway", "wan_chai", "tst", ""].includes(subId)) {
        return { nw: 264, ne: 274, sw: 292, se: 304, tier: "supertall", approxMeters: 320, roofOverride: "flat" };
      }
      return { nw: 224, ne: 236, sw: 246, se: 258, tier: "highrise", approxMeters: 190, roofOverride: "flat" };
    }

    // 4. SHANGHAI (Z24): Lujiazui Supertalls (632m) vs Modern CBD vs Art Deco Bund vs Low-Rise Xuhui Concession!
    if (zid === 24) {
      if (subId === "lujiazui") {
        return { nw: 274, ne: 286, sw: 304, se: 318, tier: "supertall", approxMeters: 420, roofOverride: "flat" };
      }
      if (subId === "xuhui") {
        return { nw: 118, ne: 130, sw: 116, se: 128, tier: "lowrise", approxMeters: 18, roofOverride: null };
      }
      if (subId === "bund") {
        return { nw: 158, ne: 170, sw: 160, se: 174, tier: "midrise", approxMeters: 48, roofOverride: "flat" };
      }
      return { nw: 214, ne: 228, sw: 234, se: 248, tier: "highrise", approxMeters: 195, roofOverride: "flat" };
    }

    // 5. PARIS (Z21): Strict 6-story Haussmann Center (24m) vs Towering La Défense Glass Skyscrapers (231m)!
    if (zid === 21) {
      if (subId === "la_defense") {
        return { nw: 252, ne: 264, sw: 274, se: 286, tier: "supertall", approxMeters: 230, roofOverride: "flat" };
      }
      if (subId === "montparnasse") {
        return { nw: 176, ne: 198, sw: 166, se: 188, tier: "highrise", approxMeters: 110, roofOverride: "flat" };
      }
      return { nw: 134, ne: 142, sw: 132, se: 138, tier: "midrise", approxMeters: 24, roofOverride: null };
    }

    // 6. LONDON (Z36): Canary Wharf & City Skyscrapers (310m) vs Classic Westminster / Soho / Kensington (28m)!
    if (zid === 36) {
      if (subId === "canary_wharf" || subId === "city_lon") {
        return { nw: 248, ne: 260, sw: 272, se: 284, tier: "supertall", approxMeters: 245, roofOverride: "flat" };
      }
      return { nw: 142, ne: 154, sw: 138, se: 150, tier: "midrise", approxMeters: 28, roofOverride: null };
    }

    // 7. TOKYO (Z26): Shinjuku/Marunouchi/Shibuya/Roppongi High-Rises vs Historic Low-Rise Asakusa/Ueno!
    if (zid === 26) {
      if (subId === "asakusa" || subId === "ueno") {
        return { nw: 118, ne: 132, sw: 114, se: 126, tier: "lowrise", approxMeters: 18, roofOverride: null };
      }
      if (subId === "akihabara") {
        return { nw: 192, ne: 204, sw: 202, se: 216, tier: "highrise", approxMeters: 120, roofOverride: "flat" };
      }
      return { nw: 234, ne: 246, sw: 258, se: 270, tier: "highrise", approxMeters: 225, roofOverride: "flat" };
    }

    // 8. SINGAPORE (Z25): Marina Bay / Raffles / Orchard Skyscrapers vs 3-Story Heritage Chinatown Shophouses!
    if (zid === 25) {
      if (subId === "chinatown" || subId === "sentosa") {
        return { nw: 112, ne: 124, sw: 108, se: 118, tier: "lowrise", approxMeters: 16, roofOverride: null };
      }
      return { nw: 236, ne: 248, sw: 258, se: 270, tier: "highrise", approxMeters: 240, roofOverride: "flat" };
    }

    // 9. SEOUL (Z39): Lotte World Tower Jamsil (555m) / Gangnam / Yeouido vs Historic Gwanghwamun / Hongdae!
    if (zid === 39) {
      if (["jamsil", "gangnam", "yeouido", "seoul_sta", ""].includes(subId)) {
        return { nw: 238, ne: 250, sw: 264, se: 278, tier: "supertall", approxMeters: 280, roofOverride: "flat" };
      }
      return { nw: 152, ne: 164, sw: 154, se: 168, tier: "midrise", approxMeters: 42, roofOverride: "flat" };
    }

    // 10. BEIJING (Z124): Guomao CBD Supertalls (China Zun 528m) vs Strict Historic Central Axis (Tiananmen/Tiantan)!
    if (zid === 124) {
      if (subId === "guomao") {
        return { nw: 254, ne: 266, sw: 282, se: 294, tier: "supertall", approxMeters: 320, roofOverride: "flat" };
      }
      if (["tiananmen", "xidan", "tiantan", "summer_palace"].includes(subId)) {
        return { nw: 126, ne: 138, sw: 122, se: 134, tier: "midrise", approxMeters: 24, roofOverride: null };
      }
      return { nw: 196, ne: 210, sw: 214, se: 226, tier: "highrise", approxMeters: 145, roofOverride: "flat" };
    }

    // 11. SAN FRANCISCO vs SILICON VALLEY CAMPUSES!
    if (zid === 132 || zid === 134) {
      // SF Embarcadero / SoMa / Salesforce Tower (326m)
      return { nw: 236, ne: 248, sw: 258, se: 270, tier: "highrise", approxMeters: 240, roofOverride: "flat" };
    }
    if (zid === 133) {
      // SF Mission & Dogpatch Frontier AI Labs
      return { nw: 156, ne: 168, sw: 154, se: 164, tier: "midrise", approxMeters: 36, roofOverride: "flat" };
    }
    if ([23, 135, 136, 137, 138].includes(zid)) {
      // Authentic Low-Rise 2–4 Story Silicon Valley Tech Campuses (Apple Park, Googleplex, Stanford, Sand Hill Rd, NVIDIA!)
      return { nw: 96, ne: 106, sw: 92, se: 102, tier: "lowrise", approxMeters: 14, roofOverride: "flat" };
    }

    // 12. TORONTO (Z37), VANCOUVER (Z38), SYDNEY (Z27), AUCKLAND (Z126)
    if (zid === 37) {
      if (["financial", "union_to", "harbourfront", "bloor_yonge", ""].includes(subId)) {
        return { nw: 232, ne: 244, sw: 256, se: 268, tier: "highrise", approxMeters: 240, roofOverride: "flat" };
      }
      return { nw: 146, ne: 158, sw: 142, se: 154, tier: "midrise", approxMeters: 34, roofOverride: null };
    }
    if (zid === 38) {
      if (["stanley_park", "kitsilano", "north_van"].includes(subId)) {
        return { nw: 116, ne: 128, sw: 112, se: 122, tier: "lowrise", approxMeters: 18, roofOverride: null };
      }
      return { nw: 204, ne: 218, sw: 222, se: 234, tier: "highrise", approxMeters: 165, roofOverride: "flat" };
    }
    if (zid === 27) {
      if (subId === "bondi" || subId === "surry_hills") {
        return { nw: 116, ne: 128, sw: 112, se: 122, tier: "lowrise", approxMeters: 18, roofOverride: null };
      }
      return { nw: 218, ne: 230, sw: 240, se: 252, tier: "highrise", approxMeters: 200, roofOverride: "flat" };
    }
    if (zid === 126) {
      if (["britomart", "newmarket", "viaduct", ""].includes(subId)) {
        return { nw: 196, ne: 210, sw: 214, se: 226, tier: "highrise", approxMeters: 155, roofOverride: "flat" };
      }
      return { nw: 106, ne: 118, sw: 102, se: 112, tier: "lowrise", approxMeters: 14, roofOverride: null };
    }

    // 13. EUROPEAN METROPOLISES WITH DISTINCT MODERN TOWER DISTRICTS vs HISTORIC CENTERS
    if (zid === 112) {
      // Milan: Porta Nuova (UniCredit 231m) vs Historic Duomo / Brera / Navigli
      return subId === "porta_nuova"
        ? { nw: 216, ne: 228, sw: 236, se: 248, tier: "highrise", approxMeters: 195, roofOverride: "flat" }
        : { nw: 136, ne: 148, sw: 134, se: 144, tier: "midrise", approxMeters: 26, roofOverride: null };
    }
    if (zid === 111) {
      // Rome: Strict dome-preserving low historic center vs EUR
      return subId === "eur"
        ? { nw: 158, ne: 170, sw: 160, se: 172, tier: "midrise", approxMeters: 42, roofOverride: "flat" }
        : { nw: 118, ne: 130, sw: 116, se: 126, tier: "lowrise", approxMeters: 20, roofOverride: null };
    }
    if (zid === 113) {
      // Berlin: Potsdamer Platz / Alexanderplatz vs Classic 22m Traufhöhe
      return subId === "potsdamer" || subId === "alexanderplatz"
        ? { nw: 196, ne: 208, sw: 212, se: 224, tier: "highrise", approxMeters: 135, roofOverride: "flat" }
        : { nw: 134, ne: 146, sw: 132, se: 142, tier: "midrise", approxMeters: 23, roofOverride: null };
    }
    if (zid === 35) {
      // Munich: Frauenkirche height preservation (classic Bavarian mid-rise)
      return { nw: 128, ne: 140, sw: 126, se: 136, tier: "midrise", approxMeters: 22, roofOverride: null };
    }
    if (zid === 114) {
      // Madrid: Chamartín Cuatro Torres (250m) vs Classic Sol / Retiro / Salamanca
      return subId === "chamartin"
        ? { nw: 224, ne: 236, sw: 246, se: 258, tier: "highrise", approxMeters: 225, roofOverride: "flat" }
        : { nw: 140, ne: 152, sw: 138, se: 148, tier: "midrise", approxMeters: 28, roofOverride: null };
    }
    if (zid === 115) {
      // Barcelona: Barceloneta / Poblenou modern towers vs Eixample 6-story blocks
      return subId === "barceloneta" || subId === "poblenou"
        ? { nw: 184, ne: 196, sw: 194, se: 206, tier: "highrise", approxMeters: 125, roofOverride: "flat" }
        : { nw: 138, ne: 148, sw: 136, se: 146, tier: "midrise", approxMeters: 25, roofOverride: null };
    }
    if (zid === 127) {
      // Amsterdam: Zuidas Financial Mile vs 4-Story Historic Canal Ring Gable Houses!
      return subId === "zuidas"
        ? { nw: 204, ne: 216, sw: 222, se: 234, tier: "highrise", approxMeters: 130, roofOverride: "flat" }
        : { nw: 112, ne: 122, sw: 108, se: 118, tier: "lowrise", approxMeters: 16, roofOverride: null };
    }
    if (zid === 123) {
      // Vienna: Donau City (DC Tower 250m) vs Imperial Ringstrasse
      return subId === "donaucity"
        ? { nw: 214, ne: 226, sw: 234, se: 246, tier: "highrise", approxMeters: 200, roofOverride: "flat" }
        : { nw: 138, ne: 150, sw: 136, se: 146, tier: "midrise", approxMeters: 26, roofOverride: null };
    }
    if (zid === 129) {
      // Brussels: Nord Manhattan Quarter & EU Quarter vs Grand Place
      return subId === "nord" || subId === "eu_quarter"
        ? { nw: 192, ne: 206, sw: 208, se: 220, tier: "highrise", approxMeters: 125, roofOverride: "flat" }
        : { nw: 130, ne: 142, sw: 128, se: 138, tier: "midrise", approxMeters: 24, roofOverride: null };
    }
    if (zid === 128) {
      // Luxembourg: Kirchberg EU Plateau vs Old Town Ville Haute / Grund
      return subId === "kirchberg" || subId === "cloche_dor"
        ? { nw: 174, ne: 186, sw: 182, se: 194, tier: "highrise", approxMeters: 85, roofOverride: "flat" }
        : { nw: 120, ne: 132, sw: 118, se: 128, tier: "lowrise", approxMeters: 20, roofOverride: null };
    }
    if (zid === 116) {
      // Lisbon: Oriente Parque das Nações vs Historic Baixa / Alfama
      return subId === "oriente"
        ? { nw: 172, ne: 184, sw: 180, se: 192, tier: "highrise", approxMeters: 90, roofOverride: "flat" }
        : { nw: 114, ne: 126, sw: 112, se: 122, tier: "lowrise", approxMeters: 17, roofOverride: null };
    }
    if (zid === 121) {
      // Dublin: Silicon Docks vs Low-Rise Georgian Center
      return subId === "docklands"
        ? { nw: 156, ne: 168, sw: 162, se: 174, tier: "midrise", approxMeters: 52, roofOverride: "flat" }
        : { nw: 112, ne: 124, sw: 110, se: 120, tier: "lowrise", approxMeters: 16, roofOverride: null };
    }

    // 14. NORDIC CAPITALS: Oslo Barcode, Stockholm, Copenhagen Ørestad, Helsinki Pasila, Low-Rise Reykjavík!
    if (zid === 117) {
      if (subId === "bjorvika") return { nw: 178, ne: 190, sw: 188, se: 200, tier: "highrise", approxMeters: 75, roofOverride: "flat" };
      if (subId === "holmenkollen") return { nw: 98, ne: 110, sw: 94, se: 104, tier: "lowrise", approxMeters: 12, roofOverride: null };
      return { nw: 124, ne: 136, sw: 120, se: 132, tier: "midrise", approxMeters: 22, roofOverride: null };
    }
    if (zid === 118) {
      return { nw: 132, ne: 144, sw: 128, se: 140, tier: "midrise", approxMeters: 24, roofOverride: null };
    }
    if (zid === 119) {
      return subId === "orestad"
        ? { nw: 168, ne: 180, sw: 174, se: 186, tier: "midrise", approxMeters: 70, roofOverride: "flat" }
        : { nw: 120, ne: 132, sw: 118, se: 128, tier: "lowrise", approxMeters: 20, roofOverride: null };
    }
    if (zid === 122) {
      return subId === "pasila"
        ? { nw: 174, ne: 186, sw: 182, se: 194, tier: "highrise", approxMeters: 95, roofOverride: "flat" }
        : { nw: 126, ne: 138, sw: 124, se: 134, tier: "midrise", approxMeters: 22, roofOverride: null };
    }
    if (zid === 120) {
      // Reykjavík: Authentic 2–3 story colorful corrugated Nordic houses!
      return { nw: 88, ne: 100, sw: 86, se: 96, tier: "lowrise", approxMeters: 11, roofOverride: null };
    }

    // 15. SWITZERLAND: Basel Roche Towers (205m!), Zürich Prime Tower (126m!) vs Swiss Cities (24m) vs Alpine Villages (12m)!
    if (zid === 11) {
      // Roche Basel Bau 1 & Bau 2 (Tallest skyscrapers in Switzerland — 205m!)
      return { nw: 226, ne: 240, sw: 244, se: 258, tier: "highrise", approxMeters: 205, roofOverride: "flat" };
    }
    if (zid === 18 || zid === 2 || zid === 31) {
      // Zürich Prime Tower / Hardbrücke (126m) & Zürich West / Oerlikon Business Towers
      return { nw: 196, ne: 210, sw: 212, se: 226, tier: "highrise", approxMeters: 126, roofOverride: "flat" };
    }
    if (
      zone &&
      (zone.theme === "alps" ||
        zone.theme === "glacier" ||
        zone.theme === "village" ||
        zone.theme === "forest" ||
        zone.music === "alps" ||
        [52, 53, 54, 57, 63, 64, 65, 66, 68, 74, 75, 77, 78, 79, 80, 81, 86, 94, 95, 101].includes(zid))
    ) {
      return { nw: 98, ne: 110, sw: 94, se: 104, tier: "lowrise", approxMeters: 12, roofOverride: null };
    }
    return { nw: 134, ne: 146, sw: 132, se: 142, tier: "midrise", approxMeters: 24, roofOverride: null };
  }

  // Returns the solid 3D City Block footprints inside a given district (4 grand corner blocks, cleanly clear of the segregated [6..62] SBB Heavy-Rail Corridor!)
  // - Rail cities pull NW block north edge cleanly to oz+114 so sweeping R=136px curved rail turnouts sit in 100% unobstructed view!
  // - Open-Air Airport districts NEVER enclose the southern apron — SW & SE blocks are replaced by a MASSIVE open-air Gate Apron + International Runway!
  function getDistrictCityBlocks(dist, zone) {
    if (!dist || !zone || dist.isSpecialArena) return [];
    const ox = dist.ox;
    const oz = dist.oz;
    const blocks = [];
    const isAir = isAirportDistrictCell(dist, zone);
    const isRailC = !isAir && hasSbbHeavyRail(zone);
    const hProf = getCityRealBuildingHeightProfile(zone, dist);

    // NW Block (holds vaulted shop entrance at ox+245, oz+270; slimmer on open-air airports & shifted slightly south on rail cities for open curved tracks!)
    const nwZ = isAir ? oz + 122 : isRailC ? oz + 114 : oz + 66;
    const nwD = oz + 270 - nwZ;
    blocks.push({
      id: `${dist.col}_${dist.row}_nw`,
      x: ox + 66,
      z: nwZ,
      w: 358,
      d: nwD,
      h: hProf.nw,
      tier: hProf.tier,
      approxMeters: hProf.approxMeters,
      roofOverride: hProf.roofOverride,
      corner: "nw",
      hasDoor: true
    });
    // NE Block (holds Iconic City Landmark & Flight Terminal / Station entrance at ox+976, oz+270; backs directly onto Rail Platform!)
    blocks.push({
      id: `${dist.col}_${dist.row}_ne`,
      x: ox + 856,
      z: isAir ? oz + 96 : oz + 66,
      w: 388,
      d: isAir ? 174 : 204,
      h: hProf.ne,
      tier: hProf.tier,
      approxMeters: hProf.approxMeters,
      roofOverride: hProf.roofOverride,
      corner: "ne",
      hasLandmark: true,
      hasStop: true
    });

    // South Blocks (skip on Open-Air Airports AND waterfront lakes/rivers so parked airliners & open tarmac are 100% visible!)
    if (!isAir && !getDistrictWaterInfo(zone, dist)) {
      blocks.push({
        id: `${dist.col}_${dist.row}_sw`,
        x: ox + 66,
        z: oz + 736,
        w: 358,
        d: 256,
        h: hProf.sw,
        tier: hProf.tier,
        approxMeters: hProf.approxMeters,
        roofOverride: hProf.roofOverride,
        corner: "sw",
        isSouth: true
      });
      blocks.push({
        id: `${dist.col}_${dist.row}_se`,
        x: ox + 856,
        z: oz + 736,
        w: 388,
        d: 256,
        h: hProf.se,
        tier: hProf.tier,
        approxMeters: hProf.approxMeters,
        roofOverride: hProf.roofOverride,
        corner: "se",
        isSouth: true
      });
    }
    return blocks;
  }

  // Returns ALL enterable Open-World Shop / Boutique Doors for a district tile.
  // - Standard districts: single shop entrance at (ox + SHOP_DOOR_OX, oz + SHOP_DOOR_OZ).
  // - Zürich Bahnhofstrasse (Zone 1): ALL 5 iconic luxury flagship boutiques along both sides of the promenade!
  function getOpenWorldShopDoors(dist, zone) {
    if (!dist || !zone || !zone.doors || zone.doors.length === 0) return [];
    if (dist.isSpecialArena) {
      const wz = (dist.arenaCfg && dist.arenaCfg.wallZ) || 396;
      return zone.doors.map((d) => ({
        ...d,
        x: d.x,
        z: wz,
        exitX: d.x,
        exitZ: zone.isIndoorPool ? 454 : wz + 56,
        side: "north"
      }));
    }
    const ox = dist.ox;
    const oz = dist.oz;
    if (zone.id === 1) {
      const findDoor = (sid, fallbackIdx) =>
        zone.doors.find((d) => d.shopId === sid) || zone.doors[fallbackIdx] || zone.doors[0];
      const dSprungli = findDoor("sprungli", 0);
      const dWatches = findDoor("swiss_watch_boutique", 2);
      const dCouture = findDoor("bahnhof_couture", 1);
      const dJewelry = findDoor("bahnhof_joaillerie", 4);
      const dOrell = findDoor("orell", 3);
      return [
        { ...dSprungli, x: ox + SHOP_DOOR_OX, z: oz + SHOP_DOOR_OZ, exitX: ox + SHOP_DOOR_OX, exitZ: oz + SHOP_DOOR_OZ + 48, side: "north" },
        { ...dWatches, x: ox + 1146, z: oz + SHOP_DOOR_OZ, exitX: ox + 1146, exitZ: oz + SHOP_DOOR_OZ + 48, side: "north" },
        { ...dCouture, x: ox + 334, z: oz + 732, exitX: ox + 334, exitZ: oz + 684, side: "south" },
        { ...dJewelry, x: ox + 852, z: oz + 845, exitX: ox + 802, exitZ: oz + 845, side: "west" },
        { ...dOrell, x: ox + 1148, z: oz + 732, exitX: ox + 1148, exitZ: oz + 684, side: "south" }
      ];
    }
    if (dist.subDistrict && dist.subDistrict.shopDoor) {
      const sd = dist.subDistrict.shopDoor;
      return [
        {
          shopId: sd.shopId,
          label: sd.label,
          awning: sd.awning || "#0284c7",
          x: ox + SHOP_DOOR_OX,
          z: oz + SHOP_DOOR_OZ,
          exitX: ox + SHOP_DOOR_OX,
          exitZ: oz + SHOP_DOOR_OZ + 48,
          side: "north"
        }
      ];
    }
    return [
      { ...zone.doors[0], x: ox + SHOP_DOOR_OX, z: oz + SHOP_DOOR_OZ, exitX: ox + SHOP_DOOR_OX, exitZ: oz + SHOP_DOOR_OZ + 48, side: "north" }
    ];
  }

  // Returns the solid 3D Swiss Street Furniture Colliders (Roundabout Central Islands + Traffic Island Raised Curb Wings + Tram Guard Island) for any cell!
  // Note: Leaves the exact 34px level yellow pedestrian refuge cut-through OPEN in the center of each Verkehrsinsel so pedestrians cross safely while curb wings & Inselpfosten bollards block solidly in every direction!
  function getCellStreetObstacles(c, r, zones) {
    const boxes = [];
    const circles = [];
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena) return { boxes, circles };
    const cellKey = `${c}_${r}`;
    const ox = c * TILE_W;
    const oz = r * TILE_H;
    const dist = DISTRICT_BY_CELL[cellKey];

    const addPedIslandWings = (cx, cz, axis, len, wid) => {
      const gap = 34;
      const wingLen = Math.max(18, (len - gap) * 0.5);
      const wingOff = gap * 0.5 + wingLen * 0.5;
      if (axis === "z") {
        boxes.push({ x: cx - wid * 0.5, z: cz - wingOff - wingLen * 0.5, w: wid, d: wingLen, kind: "traffic_island" });
        boxes.push({ x: cx - wid * 0.5, z: cz + wingOff - wingLen * 0.5, w: wid, d: wingLen, kind: "traffic_island" });
      } else {
        boxes.push({ x: cx - wingOff - wingLen * 0.5, z: cz - wid * 0.5, w: wingLen, d: wid, kind: "traffic_island" });
        boxes.push({ x: cx + wingOff - wingLen * 0.5, z: cz - wid * 0.5, w: wingLen, d: wid, kind: "traffic_island" });
      }
    };

    if (dist) {
      const zone = zones && zones[dist.zoneId];
      if (!zone || isPedestrianTramBoulevard(zone) || isAirportDistrictCell(dist, zone)) return { boxes, circles };
      // 1. Solid 3D Swiss Roundabout Central Island (Kreisel Mittelinsel, r=21) — ONLY in Switzerland (Bay Area uses classic 4-way signalized California intersections!)
      if (ACTIVE_WORLD.hasRoundabouts) {
        circles.push({ x: ox + 716, z: oz + 586, r: 21, kind: "roundabout" });
      }
      // 2. Solid West & East Boulevard Raised Pedestrian Traffic Island Curb Wings (with 34px refuge gap open!)
      addPedIslandWings(ox + 382, oz + 586, "x", 86, 18);
      addPedIslandWings(ox + 892, oz + 586, "x", 86, 18);
      // 3. Solid North (and inland South) Cross-Street Traffic Island Curb Wings
      addPedIslandWings(ox + 716, oz + 252, "z", 74, 16);
      if (!getDistrictWaterInfo(zone, dist)) {
        addPedIslandWings(ox + 716, oz + 748, "z", 74, 16);
      }
      // 4. Solid Transit Boarding Safety Island + pedestrian guardrail
      boxes.push({ x: ox + 972, z: oz + 517, w: 92, d: 10, kind: "tram_guard" });
      return { boxes, circles };
    }

    // Rural 4-way Swiss Kantonsstrasse Roundabout & Traffic Islands (non-lake, non-Autobahn)
    if (ACTIVE_WORLD.hasRoundabouts && !COUNTRYSIDE_LAKES[cellKey] && CELL_EW_ROAD[cellKey] && CELL_NS_ROAD[cellKey] && !CELL_HIGHWAY_EW[cellKey] && !CELL_HIGHWAY_NS[cellKey]) {
      circles.push({ x: ox + 716, z: oz + 586, r: 22, kind: "roundabout" });
      addPedIslandWings(ox + 382, oz + 586, "x", 82, 16);
      addPedIslandWings(ox + 892, oz + 586, "x", 82, 16);
    }
    return { boxes, circles };
  }

  // Smooth Sliding AABB + Circular Collision Around All Nearby 3D City Blocks, Traffic Islands (Verkehrsinseln) & Roundabouts (Kreisel)!
  function resolveOpenWorldBuildingCollision(prevX, prevZ, nextX, nextZ, zones, pad = 24, opts = null) {
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena && ACTIVE_WORLD.arenaCfg) {
      const ac = ACTIVE_WORLD.arenaCfg;
      return {
        x: Math.max(48, Math.min(ac.width - 48, nextX)),
        z: Math.max(ac.minZ, Math.min(ac.maxZ, nextZ))
      };
    }
    let rx = Math.max(55, Math.min(WORLD_W - 55, nextX));
    let rz = Math.max(55, Math.min(WORLD_H - 55, nextZ));
    const airY = opts && typeof opts.airY === "number" ? opts.airY : 0;

    const col0 = Math.max(0, Math.floor((rx - 460) / TILE_W));
    const col1 = Math.min(GRID_COLS - 1, Math.floor((rx + 460) / TILE_W));
    const row0 = Math.max(0, Math.floor((rz - 460) / TILE_H));
    const row1 = Math.min(GRID_ROWS - 1, Math.floor((rz + 460) / TILE_H));

    const resolveBox = (minX, maxX, minZ, maxZ) => {
      if (rx > minX && rx < maxX && rz > minZ && rz < maxZ) {
        // Respect entry axis using prevX/prevZ so fast movement never tunnels through thin traffic islands!
        const wasOutX = prevX <= minX + 0.5 || prevX >= maxX - 0.5;
        const wasOutZ = prevZ <= minZ + 0.5 || prevZ >= maxZ - 0.5;
        const penL = Math.abs(rx - minX);
        const penR = Math.abs(maxX - rx);
        const penT = Math.abs(rz - minZ);
        const penB = Math.abs(maxZ - rz);
        if (wasOutX && !wasOutZ) {
          rx = prevX <= minX + 0.5 ? minX : maxX;
        } else if (wasOutZ && !wasOutX) {
          rz = prevZ <= minZ + 0.5 ? minZ : maxZ;
        } else {
          const m = Math.min(penL, penR, penT, penB);
          if (m === penL) rx = minX;
          else if (m === penR) rx = maxX;
          else if (m === penT) rz = minZ;
          else rz = maxZ;
        }
      }
    };

    // Street furniture radius stays slightly tighter than building wall pad so pedestrians pass smoothly through the 34px zebra refuge cut-through!
    const furnPad = Math.max(8, Math.min(pad * 0.52, 12));
    const roundPad = Math.max(10, Math.min(pad * 0.65, 16));

    for (let r = row0; r <= row1; r++) {
      for (let c = col0; c <= col1; c++) {
        const dist = DISTRICT_BY_CELL[`${c}_${r}`];
        if (dist) {
          const zone = zones[dist.zoneId];
          const blocks = getDistrictCityBlocks(dist, zone);
          for (const b of blocks) {
            resolveBox(b.x - pad, b.x + b.w + pad, b.z - pad, b.z + b.d + pad);
          }
        }
        // Solid 3D Swiss Traffic Islands, Bollards & Roundabout Central Islands (jumping high >= 22 clears low curbs!)
        if (airY < 22) {
          const obs = getCellStreetObstacles(c, r, zones);
          for (const bx of obs.boxes) {
            resolveBox(bx.x - furnPad, bx.x + bx.w + furnPad, bx.z - furnPad, bx.z + bx.d + furnPad);
          }
          for (const ci of obs.circles) {
            const dx = rx - ci.x;
            const dz = rz - ci.z;
            const d = Math.hypot(dx, dz);
            const minR = ci.r + roundPad;
            if (d < minR) {
              if (d < 0.001) {
                // Push back toward approach side
                const pdx = prevX - ci.x;
                const pdz = prevZ - ci.z;
                const pd = Math.hypot(pdx, pdz) || 1;
                rx = ci.x + (pdx / pd) * minR;
                rz = ci.z + (pdz / pd) * minR;
              } else {
                rx = ci.x + (dx / d) * minR;
                rz = ci.z + (dz / d) * minR;
              }
            }
          }
        }
      }
    }
    return { x: rx, z: rz };
  }

  // Solid 360° Rotated OBB Collision Against Harmless Swiss Civilian Cars/Vans/Cyclists & Live Street Trams/Buses/Taxis!
  // Prevents heroes, self-driven Mobility cars, and enemies from walking/ghosting straight through road vehicles!
  function resolveOpenWorldVehicleCollision(prevX, prevZ, nextX, nextZ, civVehicles, trams, pad = 16, opts = null) {
    let rx = nextX;
    let rz = nextZ;
    const airY = opts && typeof opts.airY === "number" ? opts.airY : 0;
    const entityWy = opts && typeof opts.entityWy === "number" ? opts.entityWy : null;
    const ignoreTramId = opts ? opts.ignoreTramId : null;

    // 1. Solid 360° Oriented Bounding Boxes for Harmless Swiss Civilian Cars, Delivery Vans & Cyclists!
    if (airY < 36 && Array.isArray(civVehicles)) {
      for (const v of civVehicles) {
        if (!v) continue;
        // True 2-layer separation: ground walkers (wy=0) underneath a 44px high bridge NEVER collide with elevated cars above!
        if (entityWy !== null && Math.abs((v.altY || 0) - entityWy) >= 22) continue;
        if (Math.abs(rx - v.x) > 135 || Math.abs(rz - v.z) > 135) continue;
        if (v.kind === "cyclist") {
          const dx = rx - v.x;
          const dz = rz - v.z;
          const d = Math.hypot(dx, dz);
          const minR = 14 + pad * 0.55;
          if (d < minR) {
            const nx = d > 0.001 ? dx / d : prevX >= v.x ? 1 : -1;
            const nz = d > 0.001 ? dz / d : 0;
            rx = v.x + nx * minR;
            rz = v.z + nz * minR;
          }
          continue;
        }
        const isVan = typeof v.kind === "string" && v.kind.startsWith("van_");
        const len = isVan ? 104 : v.kind === "compact" ? 78 : 90;
        const wid = isVan ? 36 : 32;
        const ang =
          typeof v.angle === "number"
            ? v.angle
            : v.axis === "x"
            ? v.dir >= 0 ? 0 : Math.PI
            : v.dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        const fx = Math.cos(ang);
        const fz = Math.sin(ang);
        const rvx = -fz;
        const rvz = fx;

        const dx = rx - v.x;
        const dz = rz - v.z;
        let localF = dx * fx + dz * fz;
        let localR = dx * rvx + dz * rvz;
        const halfF = len * 0.5 + pad;
        const halfR = wid * 0.5 + pad;

        if (Math.abs(localF) < halfF && Math.abs(localR) < halfR) {
          const pdx = prevX - v.x;
          const pdz = prevZ - v.z;
          const prevF = pdx * fx + pdz * fz;
          const prevR = pdx * rvx + pdz * rvz;
          const wasOutF = Math.abs(prevF) >= halfF - 0.5;
          const wasOutR = Math.abs(prevR) >= halfR - 0.5;
          const penF = halfF - Math.abs(localF);
          const penR = halfR - Math.abs(localR);
          if (wasOutF && !wasOutR) {
            localF = prevF >= 0 ? halfF : -halfF;
          } else if (wasOutR && !wasOutF) {
            localR = prevR >= 0 ? halfR : -halfR;
          } else if (penR <= penF) {
            localR = localR >= 0 ? halfR : -halfR;
          } else {
            localF = localF >= 0 ? halfF : -halfF;
          }
          rx = v.x + fx * localF + rvx * localR;
          rz = v.z + fz * localF + rvz * localR;
        }
      }
    }

    // 2. Solid 3D Hull Collision for Live Street Trams, Buses & Yellow Swiss Taxis!
    if (airY < 68 && Array.isArray(trams)) {
      const tPad = Math.min(pad, 14);
      for (const tr of trams) {
        if (!tr || tr.id === ignoreTramId || tr.kind === "train" || tr.kind === "ebike") continue;
        const fp = getVehicleFootprint(tr);
        const halfX = fp.halfX + tPad;
        const halfZ = (tr.axis === "x" ? (tr.kind === "car" ? 18 : 21) : fp.halfZ) + tPad;
        const hx = tr.axis === "x" ? halfX : (tr.kind === "car" ? 18 : 21) + tPad;
        const hz = tr.axis === "x" ? halfZ : fp.halfZ + tPad;
        const minX = tr.x - hx;
        const maxX = tr.x + hx;
        const minZ = tr.z - hz;
        const maxZ = tr.z + hz;
        if (rx > minX && rx < maxX && rz > minZ && rz < maxZ) {
          const wasOutX = prevX <= minX + 0.5 || prevX >= maxX - 0.5;
          const wasOutZ = prevZ <= minZ + 0.5 || prevZ >= maxZ - 0.5;
          const penL = Math.abs(rx - minX);
          const penR = Math.abs(maxX - rx);
          const penT = Math.abs(rz - minZ);
          const penB = Math.abs(maxZ - rz);
          if (wasOutX && !wasOutZ) {
            rx = prevX <= minX + 0.5 ? minX : maxX;
          } else if (wasOutZ && !wasOutX) {
            rz = prevZ <= minZ + 0.5 ? minZ : maxZ;
          } else {
            const m = Math.min(penL, penR, penT, penB);
            if (m === penL) rx = minX;
            else if (m === penR) rx = maxX;
            else if (m === penT) rz = minZ;
            else rz = maxZ;
          }
        }
      }
    }

    return { x: rx, z: rz };
  }

  // Check if a point in Open World is inside open Swiss lake/river water (100% exact match with rendered lakes & dry 3D bridges!)
  function isOpenWorldWater(wx, wz, zones) {
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena && ACTIVE_WORLD.arenaCfg) {
      if (ACTIVE_WORLD.arenaCfg.zoneId === 33) return wz >= 492;
      return false;
    }
    const col = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(wx / TILE_W)));
    const row = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(wz / TILE_H)));
    const cellKey = `${col}_${row}`;
    const lx = wx - col * TILE_W;
    const lz = wz - row * TILE_H;
    const dist = DISTRICT_BY_CELL[cellKey];

    if (dist) {
      const zone = zones && zones[dist.zoneId];
      if (!getDistrictWaterInfo(zone, dist)) return false;
      // On open-air waterfront airports (SFO / PVG), the massive reclaimed gate apron & runway (lz < 988) are 100% dry concrete tarmac!
      if (isAirportDistrictCell(dist, zone)) return lz >= 988;
      // Wide central 3D Swiss Lake/River Bridge (lx 424..856) is ALWAYS dry elevated roadway in BOTH directions!
      if (lx >= 424 && lx <= 856) return false;
      // 3D Wooden Swiss Ferry Pier (lx 146..218, lz 722..810) is ALSO solid dry timber walkway!
      if (lx >= 146 && lx <= 218 && lz >= 722 && lz <= 810) return false;
      return lz >= 722;
    }

    // Natural Countryside Swiss Lakes (Lac Léman, Neuchâtel, Thunersee, Bodensee, Vierwaldstättersee, Zürichsee!)
    const lake = COUNTRYSIDE_LAKES[cellKey];
    if (!lake) return false;
    // Outer pebble shore rim is dry land
    if (lx < 36 || lx > TILE_W - 36 || lz < 34 || lz > TILE_H - 34) return false;
    // Elevated 3D Swiss Viaducts, Autobahns & Road Bridges crossing the lake are 100% dry!
    if (CELL_EW_ROAD[cellKey] && ((lz >= 294 && lz <= 714) || lz <= 68)) return false;
    if (CELL_NS_ROAD[cellKey] && ((lx >= 446 && lx <= 834) || lx <= 68)) return false;
    // Scenic Swiss Timber Lake Footbridge across countryside lakes without a road corridor
    if (!CELL_EW_ROAD[cellKey] && !CELL_NS_ROAD[cellKey] && lx >= 560 && lx <= 720) return false;
    return true;
  }

  // --- REAL CITY-AUTHENTIC FLEET (SWITZERLAND 91-HUB + SF BAY AREA + SHANGHAI 11-DISTRICT METRO + ALL 30 GLOBAL WORLD CITIES!) ---
  function createOpenWorldTrams(regionId) {
    const reg = regionId || ACTIVE_REGION_ID || "switzerland";
    const targetWorld = WORLD_REGIONS[reg];
    if (targetWorld && targetWorld.isSpecialArena) return [];
    if (targetWorld && targetWorld.isShanghaiMetro) {
      // === SHANGHAI METROPOLITAN MULTI-MODAL TRANSIT FLEET ===
      // Real Shanghai Grade Separation:
      //   - ELEVATED CONCRETE VIADUCTS (metroLevel="elevated", wy=56): Maglev 431 (Longyang<->PVG), Line 3 明珠线 (Hongkou<->Yangpu), Line 4 North Loop & Line 16 Pudong (Zhangjiang)!
      //   - COMPLETELY UNDERGROUND (metroLevel="underground"): Downtown Metro Lines M1, M2, M7, M8, M10, M14, M18 (NEVER rolling on the street like a tram!)
      //   - SURFACE STREET TRANSIT: Bus 71 Trolleybus, Pudong Airport Express Bus, Dazhong & Qiangsheng Taxis!
      const shFleet = [
        // 1. SHANGHAI MAGLEV (上海磁浮 • 431 km/h • ELEVATED GUIDEWAY VIADUCT!): Pudong Int'l Airport PVG (10,4) <-> Longyang Rd Maglev Hub (6,4)!
        {
          id: "sh_maglev",
          kind: "train",
          subKind: "maglev",
          metroLevel: "elevated",
          agency: "MAGLEV",
          network: "SH",
          lineNum: "431",
          name: "SHANGHAI MAGLEV 磁浮 431 km/h (高架)",
          livery: "#0284c7",
          liveryDark: "#0c4a6e",
          upper: "#f8fafc",
          zvvBadge: "#06b6d4",
          axis: "x",
          x: 10 * TILE_W + STATION_DOOR_OX,
          z: 4 * TILE_H + LANE_EW.trainW,
          minPos: 6 * TILE_W + STATION_DOOR_OX,
          maxPos: 10 * TILE_W + STATION_DOOR_OX,
          dir: -1,
          speed: 10.8,
          waitTimer: 45,
          atStationStop: true,
          bellCooldown: 0
        },
        // 1b. SHANGHAI METRO LINE 3 (上海地铁3号线 • 明珠线高架黄线 • ELEVATED VIADUCT!): Hongkou (4,2) <-> Yangpu (4,1) <-> Baoshan North (4,0)!
        {
          id: "sh_metro_3",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "elevated",
          agency: "SH-METRO",
          network: "M3",
          lineNum: "M3",
          name: "SHANGHAI METRO LINE 3 地铁3号线(高架)",
          livery: "#eab308",
          liveryDark: "#854d0e",
          upper: "#e2e8f0",
          zvvBadge: "#eab308",
          axis: "z",
          x: 4 * TILE_W + LANE_NS.trainS,
          z: 2 * TILE_H + 300,
          minPos: 0 * TILE_H + 220,
          maxPos: 2 * TILE_H + 860,
          dir: -1,
          speed: 6.4,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 1c. SHANGHAI METRO LINE 16 (上海地铁16号线 • 浦东高架快线 • ELEVATED VIADUCT!): East Inner Ring (6,3) <-> Zhangjiang (7,3) <-> S20 (8,3)!
        {
          id: "sh_metro_16",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "elevated",
          agency: "SH-METRO",
          network: "M16",
          lineNum: "M16",
          name: "SHANGHAI METRO LINE 16 地铁16号线(高架)",
          livery: "#14b8a6",
          liveryDark: "#115e59",
          upper: "#e2e8f0",
          zvvBadge: "#14b8a6",
          axis: "x",
          x: 7 * TILE_W + STATION_DOOR_OX,
          z: 3 * TILE_H + LANE_EW.trainE,
          minPos: 6 * TILE_W + 220,
          maxPos: 8 * TILE_W + 960,
          dir: 1,
          speed: 6.8,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 2. SHANGHAI METRO LINE 2 (上海地铁2号线 • 绿色横贯地下动脉): Hongqiao (0,3) <-> Jing'an (3,3) <-> The Bund (4,3) <-> Lujiazui (5,3) <-> Zhangjiang (7,3)!
        {
          id: "sh_metro_2",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "underground",
          agency: "SH-METRO",
          network: "M2",
          lineNum: "M2",
          name: "SHANGHAI METRO LINE 2 地铁2号线",
          livery: "#16a34a",
          liveryDark: "#14532d",
          upper: "#e2e8f0",
          zvvBadge: "#16a34a",
          axis: "x",
          x: 5 * TILE_W + STATION_DOOR_OX,
          z: 3 * TILE_H + LANE_EW.trainE,
          minPos: 0 * TILE_W + STATION_DOOR_OX,
          maxPos: 7 * TILE_W + STATION_DOOR_OX,
          dir: -1,
          speed: 6.8,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 3. SHANGHAI METRO LINE 1 (上海地铁1号线 • 红色南北地下动脉): Yangpu (4,1) <-> Hongkou (4,2) <-> The Bund (4,3) <-> Nanpu/Lupu (4,6)!
        {
          id: "sh_metro_1",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "underground",
          agency: "SH-METRO",
          network: "M1",
          lineNum: "M1",
          name: "SHANGHAI METRO LINE 1 地铁1号线",
          livery: "#dc2626",
          liveryDark: "#7f1d1d",
          upper: "#e2e8f0",
          zvvBadge: "#dc2626",
          axis: "z",
          x: 4 * TILE_W + LANE_NS.trainS,
          z: 3 * TILE_H + 300,
          minPos: 1 * TILE_H + 220,
          maxPos: 6 * TILE_H + 820,
          dir: 1,
          speed: 6.4,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 4. SHANGHAI METRO LINE 8 (上海地铁8号线 • 天蓝色地下线)
        {
          id: "sh_metro_8",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "underground",
          agency: "SH-METRO",
          network: "M8",
          lineNum: "M8",
          name: "SHANGHAI METRO LINE 8 地铁8号线",
          livery: "#0ea5e9",
          liveryDark: "#0369a1",
          upper: "#e2e8f0",
          zvvBadge: "#0ea5e9",
          axis: "z",
          x: 5 * TILE_W + LANE_NS.trainS,
          z: 5 * TILE_H + 340,
          minPos: 2 * TILE_H + 220,
          maxPos: 6 * TILE_H + 820,
          dir: -1,
          speed: 6.4,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 4b. SHANGHAI METRO LINE 10 (上海地铁10号线 • 淡紫色地下线)
        {
          id: "sh_metro_10",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "underground",
          agency: "SH-METRO",
          network: "M10",
          lineNum: "M10",
          name: "SHANGHAI METRO LINE 10 地铁10号线",
          livery: "#c084fc",
          liveryDark: "#6b21a8",
          upper: "#e2e8f0",
          zvvBadge: "#c084fc",
          axis: "z",
          x: 5 * TILE_W + LANE_NS.trainN,
          z: 3 * TILE_H + 540,
          minPos: 2 * TILE_H + 220,
          maxPos: 6 * TILE_H + 820,
          dir: -1,
          speed: 6.4,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 4c. SHANGHAI METRO LINE 7 (上海地铁7号线 • 活力橙色地下线)
        {
          id: "sh_metro_7",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "underground",
          agency: "SH-METRO",
          network: "M7",
          lineNum: "M7",
          name: "SHANGHAI METRO LINE 7 地铁7号线",
          livery: "#f97316",
          liveryDark: "#9a3412",
          upper: "#e2e8f0",
          zvvBadge: "#f97316",
          axis: "x",
          x: 3 * TILE_W + STATION_DOOR_OX,
          z: 4 * TILE_H + LANE_EW.trainE,
          minPos: 3 * TILE_W + 240,
          maxPos: 6 * TILE_W + STATION_DOOR_OX,
          dir: 1,
          speed: 6.5,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 4d. SHANGHAI METRO LINE 14 (上海地铁14号线 • 橄榄金地下快线)
        {
          id: "sh_metro_14",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "underground",
          agency: "SH-METRO",
          network: "M14",
          lineNum: "M14",
          name: "SHANGHAI METRO LINE 14 地铁14号线",
          livery: "#854d0e",
          liveryDark: "#422006",
          upper: "#e2e8f0",
          zvvBadge: "#854d0e",
          axis: "x",
          x: 3 * TILE_W + 320,
          z: 3 * TILE_H + LANE_EW.trainW,
          minPos: 3 * TILE_W + 240,
          maxPos: 7 * TILE_W + STATION_DOOR_OX,
          dir: 1,
          speed: 6.6,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 4e. SHANGHAI METRO LINE 18 (上海地铁18号线 • 暖铜色地下线)
        {
          id: "sh_metro_18",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "underground",
          agency: "SH-METRO",
          network: "M18",
          lineNum: "M18",
          name: "SHANGHAI METRO LINE 18 地铁18号线",
          livery: "#d97706",
          liveryDark: "#78350f",
          upper: "#e2e8f0",
          zvvBadge: "#d97706",
          axis: "z",
          x: 6 * TILE_W + LANE_NS.trainS,
          z: 4 * TILE_H + 300,
          minPos: 2 * TILE_H + 220,
          maxPos: 5 * TILE_H + 820,
          dir: -1,
          speed: 6.4,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 4f. SHANGHAI METRO LINE 4 CIRCLE (上海地铁4号线环线 • 皇室紫北内环高架段 — shares elevated corridor with Line 3!)
        {
          id: "sh_metro_4",
          kind: "train",
          subKind: "sh_metro",
          metroLevel: "elevated",
          agency: "SH-METRO",
          network: "M4",
          lineNum: "M4",
          name: "SHANGHAI METRO LINE 4 地铁4号线(高架)",
          livery: "#7e22ce",
          liveryDark: "#4c1d95",
          upper: "#e2e8f0",
          zvvBadge: "#7e22ce",
          axis: "x",
          x: 4 * TILE_W + STATION_DOOR_OX,
          z: 2 * TILE_H + LANE_EW.trainW,
          minPos: 3 * TILE_W + 240,
          maxPos: 6 * TILE_W + 960,
          dir: 1,
          speed: 6.3,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 5. SHANGHAI BUS 71 TROLLEYBUS (上海71路中运量无轨电车): Hongqiao (0,3) <-> Jing'an (3,3) <-> The Bund (4,3)!
        {
          id: "sh_bus_71",
          kind: "bus",
          isTrolley: true,
          agency: "SH-BUS",
          network: "SH",
          lineNum: "71",
          name: "SHANGHAI BUS 71路 中运量",
          livery: "#dc2626",
          liveryDark: "#7f1d1d",
          upper: "#f8fafc",
          stripe: "#facc15",
          zvvBadge: "#dc2626",
          axis: "x",
          x: 4 * TILE_W + 420,
          z: 3 * TILE_H + LANE_EW.busW,
          minPos: 0 * TILE_W + 260,
          maxPos: 4 * TILE_W + 1040,
          dir: -1,
          speed: 4.2,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 6. PUDONG AIRPORT SHUTTLE BUS (浦东机场一线): PVG (10,4, 外环外) <-> Longyang Rd (6,4)!
        {
          id: "sh_bus_pvg",
          kind: "bus",
          agency: "SH-BUS",
          network: "SH",
          lineNum: "机场1",
          name: "PVG AIRPORT BUS 机场一线",
          livery: "#0284c7",
          liveryDark: "#0c4a6e",
          upper: "#f8fafc",
          stripe: "#38bdf8",
          zvvBadge: "#0284c7",
          axis: "x",
          x: 10 * TILE_W + 420,
          z: 4 * TILE_H + LANE_EW.busW,
          minPos: 6 * TILE_W + 240,
          maxPos: 10 * TILE_W + 1040,
          dir: -1,
          speed: 4.5,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 7. SHANGHAI DAZHONG TURQUOISE TAXI (上海大众出租车): Yangpu (4,1) <-> Hongkou (4,2) <-> The Bund (4,3) <-> South!
        {
          id: "sh_taxi_dazhong",
          kind: "car",
          subKind: "taxi",
          agency: "DAZHONG",
          network: "SH",
          lineNum: "TAXI",
          name: "SHANGHAI DAZHONG TAXI 大众",
          livery: "#06b6d4",
          liveryDark: "#0e7490",
          upper: "#06b6d4",
          zvvBadge: "#06b6d4",
          axis: "z",
          x: 4 * TILE_W + LANE_NS.carS,
          z: 3 * TILE_H + 260,
          minPos: 1 * TILE_H + 220,
          maxPos: 6 * TILE_H + 820,
          dir: 1,
          speed: 5.0,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 8. SHANGHAI QIANGSHENG GOLDEN TAXI (上海强生出租车): Lujiazui (5,3) <-> Expo (5,5)!
        {
          id: "sh_taxi_qiangsheng",
          kind: "car",
          subKind: "taxi",
          agency: "QIANGSHENG",
          network: "SH",
          lineNum: "TAXI",
          name: "SHANGHAI QIANGSHENG TAXI 强生",
          livery: "#facc15",
          liveryDark: "#ca8a04",
          upper: "#facc15",
          zvvBadge: "#eab308",
          axis: "z",
          x: 5 * TILE_W + LANE_NS.carN,
          z: 3 * TILE_H + 620,
          minPos: 2 * TILE_H + 220,
          maxPos: 6 * TILE_H + 820,
          dir: -1,
          speed: 5.0,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        }
      ];
      return shFleet;
    }
    if (targetWorld && targetWorld.worldCity) {
      const cfg = targetWorld.worldCity;
      const t = cfg.transit;
      const d = (targetWorld.districtByZone && targetWorld.districtByZone[cfg.zoneId]) || targetWorld.allDistricts[0];
      const rCols = targetWorld.cols || 3;
      const rRows = targetWorld.rows || 3;
      const rMaxX = rCols * TILE_W - 220;
      const rMaxZ = rRows * TILE_H - 220;
      const metroLines = Array.isArray(targetWorld.metroLines) ? targetWorld.metroLines : [];
      const lineA = metroLines[1] || metroLines[0] || null;
      const lineB = metroLines[2] || metroLines[0] || null;
      const fleet = [
        // 1. Real Local Airport Express / High-Speed Metro Train gliding along the city's primary rail corridor!
        {
          id: `${reg}_rail`,
          kind: "train",
          subKind: targetWorld.isMultiDistrictCity ? "city_metro" : undefined,
          agency: t.agency,
          network: t.network,
          lineNum: (metroLines[0] && metroLines[0].num) || "EXP",
          name: (metroLines[0] && metroLines[0].name) || t.trainName,
          livery: t.trainCol,
          liveryDark: t.trainDark,
          upper: t.trainUpper || "#f8fafc",
          zvvBadge: (metroLines[0] && metroLines[0].color) || t.trainCol,
          axis: "x",
          x: d.ox + STATION_DOOR_OX,
          z: d.oz + LANE_EW.trainE,
          minPos: 220,
          maxPos: rMaxX,
          dir: 1,
          speed: 6.8,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 2. Real Local City Bus cruising Downtown & the Metropolitan Corridors!
        {
          id: `${reg}_bus_ew`,
          kind: "bus",
          agency: t.agency,
          network: t.network,
          lineNum: cfg.code,
          name: t.busName,
          livery: t.busCol,
          liveryDark: t.busDark,
          upper: t.busUpper || "#f8fafc",
          stripe: t.busStripe || "#facc15",
          zvvBadge: t.busCol,
          axis: "x",
          x: d.ox + 340,
          z: d.oz + LANE_EW.busE,
          minPos: 260,
          maxPos: rMaxX - 40,
          dir: 1,
          speed: 4.1,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 3. Authentic Local City Taxi (London Black Cab, NYC Yellow Cab, HK Red Taxi, Tokyo Taxi, Oslo EV Taxi, etc.!)
        {
          id: `${reg}_taxi`,
          kind: "car",
          subKind: "taxi",
          agency: t.agency,
          network: t.network,
          lineNum: "TAXI",
          name: t.taxiName,
          livery: t.taxiCol || "#facc15",
          liveryDark: t.taxiDark || "#ca8a04",
          upper: t.taxiCol || "#facc15",
          zvvBadge: t.taxiCol || "#eab308",
          axis: "z",
          x: d.ox + LANE_NS.carS,
          z: d.oz + 260,
          minPos: 220,
          maxPos: rMaxZ,
          dir: 1,
          speed: 4.6,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        }
      ];
      // Multi-district real-geography world cities also spawn live N-S & parallel E-W Metro lines!
      if (targetWorld.isMultiDistrictCity && lineA) {
        fleet.push({
          id: `${reg}_metro_ns`,
          kind: "train",
          subKind: "city_metro",
          agency: t.agency,
          network: t.network,
          lineNum: lineA.num || "M1",
          name: lineA.name || t.trainName,
          livery: lineA.color || t.trainCol,
          liveryDark: t.trainDark || "#0f172a",
          upper: "#f8fafc",
          zvvBadge: lineA.color || t.trainCol,
          axis: "z",
          x: d.ox + LANE_NS.trainS,
          z: d.oz + 320,
          minPos: 220,
          maxPos: rMaxZ,
          dir: 1,
          speed: 6.2,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        });
      }
      if (targetWorld.isMultiDistrictCity && lineB && lineB !== lineA) {
        fleet.push({
          id: `${reg}_metro_ew2`,
          kind: "train",
          subKind: "city_metro",
          agency: t.agency,
          network: t.network,
          lineNum: lineB.num || "M2",
          name: lineB.name || t.trainName,
          livery: lineB.color || t.trainCol,
          liveryDark: t.trainDark || "#0f172a",
          upper: "#f8fafc",
          zvvBadge: lineB.color || t.trainCol,
          axis: "x",
          x: Math.max(300, d.ox - 420),
          z: d.oz + LANE_EW.trainW,
          minPos: 220,
          maxPos: rMaxX,
          dir: -1,
          speed: 6.0,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        });
      }
      // 4. Real Street Tram / Light Rail ONLY in authentic tram cities (HK Ding Ding, Paris RATP, Lisbon 28, Amsterdam GVB, Berlin BVG, Munich MVG, Vienna, Milan, Toronto TTC, Sydney, Oslo, Helsinki, Stockholm, Brussels, Luxembourg, Dublin!)
      if (cfg.hasTram && t.tramName) {
        fleet.push({
          id: `${reg}_tram`,
          kind: "tram",
          agency: t.agency,
          network: t.network,
          lineNum: "T1",
          name: t.tramName,
          livery: t.tramCol || "#0284c7",
          liveryDark: t.tramDark || "#0369a1",
          upper: t.tramUpper || "#f8fafc",
          zvvBadge: t.tramCol || "#0284c7",
          axis: "x",
          x: d.ox + 820,
          z: d.oz + LANE_EW.tramW,
          minPos: 220,
          maxPos: rMaxX,
          dir: -1,
          speed: 3.6,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        });
      }
      return fleet;
    }
    if (reg === "bay_area") {
      const B = (id) => BAY_AREA_WORLD.districtByZone[id];
      const bayFleet = [
        // 1. CALTRAIN ELECTRIC STADLER KISS PENINSULA EXPRESS (SF 4th & King -> Dogpatch -> Millbrae/SFO -> Palo Alto!)
        {
          id: "caltrain_peninsula",
          kind: "train",
          agency: "Caltrain",
          network: "BAY",
          lineNum: "LTD",
          name: "CALTRAIN ELECTRIC KISS",
          livery: "#dc2626",
          liveryDark: "#991b1b",
          upper: "#f8fafc",
          zvvBadge: "#dc2626",
          axis: "z",
          x: B(22).ox + LANE_NS.trainS,
          z: B(133).oz + 320,
          minPos: B(134).oz + 180,
          maxPos: B(136).oz + 860,
          dir: 1,
          speed: 6.4,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 2. CALTRAIN ELECTRIC SILICON VALLEY LINE (Menlo Park -> Palo Alto -> Mountain View!)
        {
          id: "caltrain_sv",
          kind: "train",
          agency: "Caltrain",
          network: "BAY",
          lineNum: "L4",
          name: "CALTRAIN • SILICON VALLEY",
          livery: "#dc2626",
          liveryDark: "#991b1b",
          upper: "#f8fafc",
          zvvBadge: "#dc2626",
          axis: "x",
          x: B(136).ox + STATION_DOOR_OX,
          z: B(136).oz + LANE_EW.trainE,
          minPos: B(135).ox + 220,
          maxPos: B(137).ox + 1040,
          dir: 1,
          speed: 6.1,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 3. BART FLEET OF THE FUTURE (SF Embarcadero <-> SF SoMa / Powell!)
        {
          id: "bart_sfo",
          kind: "train",
          agency: "BART",
          network: "BAY",
          lineNum: "RED",
          name: "BART • SFO / SF",
          livery: "#0284c7",
          liveryDark: "#0369a1",
          upper: "#e2e8f0",
          zvvBadge: "#0284c7",
          axis: "x",
          x: B(132).ox + 420,
          z: B(132).oz + LANE_EW.trainE,
          minPos: B(132).ox + 220,
          maxPos: B(134).ox + 1040,
          dir: 1,
          speed: 6.0,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 4. ICONIC SAN FRANCISCO HERITAGE CABLE CAR (Embarcadero / Golden Gate <-> SoMa Market St!)
        {
          id: "sf_cablecar",
          kind: "tram",
          subKind: "cablecar",
          agency: "MUNI",
          network: "SFMTA",
          lineNum: "PM",
          name: "SF CABLE CAR • POWELL",
          livery: "#991b1b",
          liveryDark: "#450a0a",
          upper: "#fef3c7",
          zvvBadge: "#b91c1c",
          axis: "x",
          x: B(132).ox + 340,
          z: B(132).oz + LANE_EW.tramE,
          minPos: B(132).ox + 220,
          maxPos: B(134).ox + 1040,
          dir: 1,
          speed: 3.8,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 5. SF MUNI METRO LRV (SoMa 4th & King <-> Mission / Dogpatch Frontier AI Labs!)
        {
          id: "sf_muni_ns",
          kind: "tram",
          agency: "MUNI",
          network: "SFMTA",
          lineNum: "T",
          name: "SF MUNI METRO T-LINE",
          livery: "#dc2626",
          liveryDark: "#991b1b",
          upper: "#e2e8f0",
          zvvBadge: "#dc2626",
          axis: "z",
          x: B(134).ox + LANE_NS.tramS,
          z: B(134).oz + 740,
          minPos: B(134).oz + 248,
          maxPos: B(133).oz + 860,
          dir: 1,
          speed: 4.2,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 6. SILICON VALLEY VTA LIGHT RAIL ORANGE LINE (Mountain View Googleplex <-> Santa Clara NVIDIA!)
        {
          id: "vta_orange",
          kind: "tram",
          agency: "VTA",
          network: "SV",
          lineNum: "ORG",
          name: "VTA LIGHT RAIL • ORANGE",
          livery: "#0284c7",
          liveryDark: "#0c4a6e",
          upper: "#f1f5f9",
          zvvBadge: "#ea580c",
          axis: "z",
          x: B(137).ox + LANE_NS.tramS,
          z: B(137).oz + 720,
          minPos: B(137).oz + 248,
          maxPos: B(138).oz + 860,
          dir: 1,
          speed: 4.3,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 7. SILICON VALLEY TECH COMMUTER DOUBLE-DECKER SHUTTLE ("GBus 101" — SF Mission <-> SFO <-> Palo Alto!)
        {
          id: "gbus_101",
          kind: "bus",
          agency: "GBus",
          network: "US-101",
          lineNum: "101",
          name: "SILICON VALLEY GBUS 101",
          livery: "#f8fafc",
          liveryDark: "#64748b",
          upper: "#ffffff",
          stripe: "#2563eb",
          zvvBadge: "#16a34a",
          axis: "z",
          x: B(22).ox + LANE_NS.busS,
          z: B(133).oz + 360,
          minPos: B(133).oz + 220,
          maxPos: B(136).oz + 840,
          dir: 1,
          speed: 4.4,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 8. SAMTRANS EL CAMINO REAL EXPRESS BUS (Menlo Park Sand Hill Rd <-> Palo Alto <-> Mountain View!)
        {
          id: "samtrans_sv",
          kind: "bus",
          agency: "SamTrans",
          network: "BAY",
          lineNum: "ECR",
          name: "SAMTRANS ECR • EL CAMINO",
          livery: "#1d4ed8",
          liveryDark: "#1e3a8a",
          upper: "#f8fafc",
          stripe: "#dc2626",
          zvvBadge: "#1d4ed8",
          axis: "x",
          x: B(136).ox + 340,
          z: B(136).oz + LANE_EW.busE,
          minPos: B(135).ox + 220,
          maxPos: B(137).ox + 1040,
          dir: 1,
          speed: 4.1,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 9. VTA RAPID 522 SILICON VALLEY BUS (Cupertino Apple Park <-> Santa Clara NVIDIA!)
        {
          id: "vta_bus_sv",
          kind: "bus",
          agency: "VTA",
          network: "SV",
          lineNum: "522",
          name: "VTA RAPID 522",
          livery: "#0369a1",
          liveryDark: "#0c4a6e",
          upper: "#f0f9ff",
          stripe: "#38bdf8",
          zvvBadge: "#0284c7",
          axis: "x",
          x: B(23).ox + 360,
          z: B(23).oz + LANE_EW.busE,
          minPos: B(23).ox + 220,
          maxPos: B(138).ox + 1040,
          dir: 1,
          speed: 4.1,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 10. WAYMO AUTONOMOUS ROBOTAXI — SAN FRANCISCO (White Jaguar I-PACE EV + Spinning Rooftop LiDAR!)
        {
          id: "waymo_sf",
          kind: "car",
          subKind: "waymo",
          agency: "WAYMO",
          network: "SF",
          name: "WAYMO AUTONOMOUS EV",
          livery: "#f8fafc",
          liveryDark: "#94a3b8",
          upper: "#ffffff",
          zvvBadge: "#0d9488",
          axis: "x",
          x: B(132).ox + 880,
          z: B(132).oz + LANE_EW.carW,
          minPos: B(132).ox + 220,
          maxPos: B(134).ox + 1040,
          dir: -1,
          speed: 4.5,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 11. WAYMO AUTONOMOUS ROBOTAXI — SFO & US-101 PENINSULA!
        {
          id: "waymo_sfo",
          kind: "car",
          subKind: "waymo",
          agency: "WAYMO",
          network: "SFO",
          name: "WAYMO • SFO / US-101",
          livery: "#f8fafc",
          liveryDark: "#94a3b8",
          upper: "#ffffff",
          zvvBadge: "#0d9488",
          axis: "z",
          x: B(22).ox + LANE_NS.carS,
          z: B(22).oz + 260,
          minPos: B(22).oz + 220,
          maxPos: B(136).oz + 840,
          dir: 1,
          speed: 4.6,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        },
        // 12. WAYMO AUTONOMOUS ROBOTAXI — SILICON VALLEY (a16z Sand Hill -> Palo Alto -> Mountain View!)
        {
          id: "waymo_sv",
          kind: "car",
          subKind: "waymo",
          agency: "WAYMO",
          network: "SV",
          name: "WAYMO • SILICON VALLEY",
          livery: "#f8fafc",
          liveryDark: "#94a3b8",
          upper: "#ffffff",
          zvvBadge: "#0d9488",
          axis: "x",
          x: B(137).ox + 820,
          z: B(137).oz + LANE_EW.carW,
          minPos: B(135).ox + 220,
          maxPos: B(137).ox + 1040,
          dir: -1,
          speed: 4.5,
          waitTimer: 0,
          atStationStop: false,
          bellCooldown: 0
        }
      ];
      for (const v of bayFleet) {
        const laneOff = getLaneOffsetForKind(v.kind, v.axis, v.dir);
        if (v.axis === "x") {
          const r = Math.max(0, Math.min(BAY_GRID_ROWS - 1, Math.floor(v.z / TILE_H)));
          v.z = r * TILE_H + laneOff;
        } else {
          const c = Math.max(0, Math.min(BAY_GRID_COLS - 1, Math.floor(v.x / TILE_W)));
          v.x = c * TILE_W + laneOff;
        }
      }
      return bayFleet;
    }

    const D = (id) => SWISS_WORLD.districtByZone[id];
    const fleet = [
      // 1. ZÜRICH VBZ TRAM 4 (Prime Tower/Hardbrücke -> Landesmuseum -> Zürich HB -> Grossmünster -> Stadelhofen!)
      {
        id: "vbz_4",
        kind: "tram",
        agency: "VBZ",
        network: "ZVV",
        lineNum: "4",
        name: "VBZ TRAM 4",
        livery: "#005bbb",
        liveryDark: "#003d82",
        upper: "#f8fafc",
        zvvBadge: "#1d4ed8",
        axis: "x",
        x: D(0).ox + 340,
        z: D(0).oz + LANE_EW.tram,
        minPos: D(18).ox + 220,
        maxPos: D(28).ox + 1040,
        dir: 1,
        speed: 4.4,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 2. ZÜRICH VBZ TRAM 11 (Zürich HB -> Car-Free Bahnhofstrasse!)
      {
        id: "vbz_11",
        kind: "tram",
        agency: "VBZ",
        network: "ZVV",
        lineNum: "11",
        name: "VBZ TRAM 11",
        livery: "#005bbb",
        liveryDark: "#003d82",
        upper: "#f8fafc",
        zvvBadge: "#15803d",
        axis: "z",
        x: D(0).ox + LANE_NS.tram,
        z: D(0).oz + 740,
        minPos: D(0).oz + 248,
        maxPos: D(1).oz + 860,
        dir: 1,
        speed: 4.2,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 3. ZÜRICH VBZ / VBG TRAM 10 • GLATTALBAHN (Flughafen Zürich ZRH <-> Bhf. Oerlikon <-> USZ / UZH Irchel!)
      {
        id: "vbz_10",
        kind: "tram",
        agency: "VBG",
        network: "ZVV",
        lineNum: "10",
        name: "VBG / VBZ TRAM 10 • ZRH",
        livery: "#005bbb",
        liveryDark: "#003d82",
        upper: "#f8fafc",
        zvvBadge: "#db2777",
        axis: "z",
        x: D(4).ox + LANE_NS.tram,
        z: D(31).oz + 540,
        minPos: D(4).oz + 220,
        maxPos: D(44).oz + 760,
        dir: 1,
        speed: 4.3,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 4. ZÜRICH VBZ TRAM 6 • ZOO (USZ / UZH Irchel <-> ETH Polyterrasse <-> Zoo Zürich!)
      {
        id: "vbz_6",
        kind: "tram",
        agency: "VBZ",
        network: "ZVV",
        lineNum: "6",
        name: "VBZ TRAM 6 • ZOO",
        livery: "#005bbb",
        liveryDark: "#003d82",
        upper: "#f8fafc",
        zvvBadge: "#b45309",
        axis: "x",
        x: D(5).ox + 560,
        z: D(5).oz + LANE_EW.tram,
        minPos: D(44).ox + 220,
        maxPos: D(29).ox + 1040,
        dir: 1,
        speed: 4.1,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 4b. ZÜRICH VBZ TRAM 2 / 4 • LAKEFRONT (Bahnhofstrasse <-> Bürkliplatz <-> Zürich Opernhaus!)
      {
        id: "vbz_2_oper",
        kind: "tram",
        agency: "VBZ",
        network: "ZVV",
        lineNum: "2",
        name: "VBZ TRAM 2 • SEE",
        livery: "#005bbb",
        liveryDark: "#003d82",
        upper: "#f8fafc",
        zvvBadge: "#dc2626",
        axis: "x",
        x: D(3).ox + 600,
        z: D(3).oz + LANE_EW.tram,
        minPos: D(1).ox + 220,
        maxPos: D(41).ox + 1040,
        dir: 1,
        speed: 4.1,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 5. ZÜRICH VBZ TROLLEYBUS 31 / ETH LINK (ETH Hönggerberg <-> Google Zürich <-> Landesmuseum!)
      {
        id: "vbz_31",
        kind: "bus",
        agency: "VBZ",
        network: "ZVV",
        lineNum: "31",
        isTrolley: true,
        name: "VBZ TROLLEYBUS 31",
        livery: "#005bbb",
        liveryDark: "#003d82",
        upper: "#f8fafc",
        stripe: "#facc15",
        zvvBadge: "#1e40af",
        axis: "z",
        x: D(2).ox + LANE_NS.bus,
        z: D(2).oz + 520,
        minPos: D(43).oz + 220,
        maxPos: D(42).oz + 840,
        dir: 1,
        speed: 4.0,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 6. VBG GLATTALBUS 768 (Bhf. Oerlikon <-> Flughafen Zürich ZRH — NEVER direct from HB!)
      {
        id: "vbg_768",
        kind: "bus",
        agency: "VBG",
        network: "ZVV",
        lineNum: "768",
        name: "VBG GLATTALBUS 768",
        livery: "#0284c7",
        liveryDark: "#0369a1",
        upper: "#f8fafc",
        stripe: "#facc15",
        zvvBadge: "#0284c7",
        axis: "z",
        x: D(4).ox + LANE_NS.bus,
        z: D(4).oz + 460,
        minPos: D(4).oz + 220,
        maxPos: D(31).oz + 820,
        dir: 1,
        speed: 4.1,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 7. ZÜRICH SBB S-BAHN AIRPORT LINE: SBB S2 / S16 / IR36 (Segregated SBB Rail + Weinberg Tunnel under Irchel: ZRH <-> Oerlikon <-> Zürich HB!)
      {
        id: "sbb_airport",
        kind: "train",
        agency: "SBB",
        network: "ZVV",
        lineNum: "S16",
        name: "SBB S16 / ZVV • ZRH",
        livery: "#dc2626",
        liveryDark: "#991b1b",
        upper: "#f8fafc",
        zvvBadge: "#005bbb",
        axis: "z",
        x: D(0).ox + LANE_NS.train,
        z: D(31).oz + 340,
        minPos: D(4).oz + 160,
        maxPos: D(0).oz + 260,
        dir: -1,
        speed: 6.4,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 8. NATIONAL SBB HEAVY RAIL: Double-Decker SBB IC1 / IC5 Express (Neuchâtel <-> Bern <-> Hardbrücke <-> Zürich HB <-> Stadelhofen!)
      {
        id: "sbb_north",
        kind: "train",
        agency: "SBB",
        network: "CFF FFS",
        lineNum: "IC1",
        name: "SBB IC1 / IC5 EXPRESS",
        livery: "#dc2626",
        liveryDark: "#991b1b",
        upper: "#f8fafc",
        axis: "x",
        x: D(0).ox + STATION_DOOR_OX,
        z: D(0).oz + LANE_EW.train,
        minPos: D(51).ox + 320,
        maxPos: D(28).ox + 1040,
        dir: 1,
        speed: 6.2,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 9. NATIONAL SBB GOTTHARD RAIL: SBB IC2 / EC Gotthard Express (Schwyz <-> Flüelen <-> Altdorf <-> Bellinzona <-> Lugano!)
      {
        id: "sbb_gotthard",
        kind: "train",
        agency: "SBB",
        network: "CFF FFS",
        lineNum: "IC2",
        name: "SBB IC2 GOTTHARD",
        livery: "#dc2626",
        liveryDark: "#991b1b",
        upper: "#f8fafc",
        axis: "z",
        x: D(55).ox + LANE_NS.train,
        z: D(56).oz + 460,
        minPos: D(55).oz + 220,
        maxPos: D(16).oz + 860,
        dir: 1,
        speed: 6.0,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 10. BASEL: Iconic Emerald-Green BVB Tram 8 (Basel Münster <-> Basel SBB <-> Roche Basel!)
      {
        id: "bvb_west",
        kind: "tram",
        agency: "BVB",
        network: "TNW",
        lineNum: "8",
        name: "BVB TRAM 8",
        livery: "#15803d",
        liveryDark: "#14532d",
        upper: "#dcfce7",
        zvvBadge: "#15803d",
        axis: "x",
        x: D(10).ox + 520,
        z: D(10).oz + LANE_EW.tram,
        minPos: D(98).ox + 220,
        maxPos: D(11).ox + 1060,
        dir: 1,
        speed: 4.0,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 11. BERN: Iconic Crimson-Red BERNMOBIL Tram 9 (Bern HB <-> Bern Bärenpark!)
      {
        id: "bernmobil_bern",
        kind: "tram",
        agency: "BERNMOBIL",
        network: "LIBERO",
        lineNum: "9",
        name: "BERNMOBIL TRAM 9",
        livery: "#b91c1c",
        liveryDark: "#7f1d1d",
        upper: "#fef2f2",
        zvvBadge: "#b91c1c",
        axis: "x",
        x: D(45).ox + 620,
        z: D(45).oz + LANE_EW.tram,
        minPos: D(45).ox + 220,
        maxPos: D(76).ox + 1060,
        dir: 1,
        speed: 4.0,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 12. GENÈVE: Iconic Orange-White TPG Tram 15 / 18 (CERN <-> GVA <-> Genève Cornavin <-> Jet d'Eau!)
      {
        id: "tpg_geneva",
        kind: "tram",
        agency: "tpg",
        network: "UNIRESO",
        lineNum: "15",
        name: "TPG TRAM 15 / 18",
        livery: "#ea580c",
        liveryDark: "#9a3412",
        upper: "#fff7ed",
        zvvBadge: "#ea580c",
        axis: "x",
        x: D(13).ox + 560,
        z: D(13).oz + LANE_EW.tram,
        minPos: D(14).ox + 220,
        maxPos: D(107).ox + 1060,
        dir: 1,
        speed: 4.0,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 13. LUZERN: Blue-White VBL Trolleybus 1 (Luzern HB <-> Luzern Verkehrshaus — NO fake tram in Luzern!)
      {
        id: "vbl_luzern",
        kind: "bus",
        agency: "VBL",
        network: "PASSEPARTOUT",
        lineNum: "1",
        isTrolley: true,
        name: "VBL TROLLEYBUS 1",
        livery: "#0284c7",
        liveryDark: "#0369a1",
        upper: "#f0f9ff",
        stripe: "#38bdf8",
        zvvBadge: "#0284c7",
        axis: "x",
        x: D(6).ox + 640,
        z: D(6).oz + LANE_EW.bus,
        minPos: D(6).ox + 180,
        maxPos: D(91).ox + 1080,
        dir: 1,
        speed: 3.9,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 14. ZUG: Blue-White ZVB Bus 601 (Zug Bahnhof <-> Zugersee / Baar — NO fake tram in Zug!)
      {
        id: "zvb_zug",
        kind: "bus",
        agency: "ZVB",
        network: "ZUG",
        lineNum: "601",
        name: "ZVB BUS 601",
        livery: "#0369a1",
        liveryDark: "#0c4a6e",
        upper: "#f8fafc",
        stripe: "#38bdf8",
        zvvBadge: "#0369a1",
        axis: "x",
        x: D(54).ox + 640,
        z: D(54).oz + LANE_EW.bus,
        minPos: D(54).ox + 180,
        maxPos: D(86).ox + 1080,
        dir: -1,
        speed: 3.9,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 15. ST. GALLEN: Green-White VBSG Trolleybus 1 (St. Gallen HB <-> St. Gallen Abbey!)
      {
        id: "vbsg_stgallen",
        kind: "bus",
        agency: "VBSG",
        network: "OSTWIND",
        lineNum: "1",
        isTrolley: true,
        name: "VBSG TROLLEYBUS 1",
        livery: "#15803d",
        liveryDark: "#166534",
        upper: "#f0fdf4",
        stripe: "#4ade80",
        zvvBadge: "#15803d",
        axis: "x",
        x: D(61).ox + 640,
        z: D(61).oz + LANE_EW.bus,
        minPos: D(61).ox + 180,
        maxPos: D(87).ox + 1080,
        dir: -1,
        speed: 3.9,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 16. LUGANO (TICINO): Blue-Yellow TPL Bus 2 (Lugano Stazione <-> Lago di Lugano!)
      {
        id: "tpl_lugano",
        kind: "bus",
        agency: "TPL",
        network: "ARCOBALENO",
        lineNum: "2",
        name: "TPL BUS 2",
        livery: "#0284c7",
        liveryDark: "#1e3a8a",
        upper: "#fef08a",
        stripe: "#eab308",
        zvvBadge: "#0284c7",
        axis: "x",
        x: D(16).ox + 640,
        z: D(16).oz + LANE_EW.bus,
        minPos: D(16).ox + 180,
        maxPos: D(17).ox + 1080,
        dir: -1,
        speed: 3.9,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 17. SWISS POSTAUTO YELLOW BUS 140 (Regional Swiss Mittelland Bus Lane!)
      {
        id: "postauto_ew",
        kind: "bus",
        agency: "PostAuto",
        network: "CH",
        lineNum: "140",
        name: "POSTAUTO BUS 140",
        livery: "#facc15",
        liveryDark: "#a16207",
        upper: "#fef08a",
        stripe: "#dc2626",
        zvvBadge: "#eab308",
        axis: "x",
        x: D(0).ox + 940,
        z: D(0).oz + LANE_EW.bus,
        minPos: D(45).ox + 220,
        maxPos: D(28).ox + 1020,
        dir: -1,
        speed: 4.2,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      },
      // 18. YELLOW SWISS TAXI (Chauffeured Swiss Taxi on Zürich E-W CAR Lane — PubliBike & Mobility are self-driven rentals at docks/bays!)
      {
        id: "taxi_ew",
        kind: "car",
        subKind: "taxi",
        agency: "TAXI",
        network: "ZH",
        name: "SWISS TAXI",
        livery: "#facc15",
        liveryDark: "#ca8a04",
        upper: "#fef9c3",
        axis: "x",
        x: D(0).ox + 460,
        z: D(0).oz + LANE_EW.carW,
        minPos: D(18).ox + 180,
        maxPos: D(28).ox + 1040,
        dir: -1,
        speed: 5.2,
        waitTimer: 0,
        atStationStop: false,
        bellCooldown: 0
      }
    ];
    // Align every ambient train, tram, bus, car & e-bike onto its exact directional parallel track / sub-lane!
    for (const v of fleet) {
      if (v.axis === "x") {
        const row = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(v.z / TILE_H)));
        v.z = row * TILE_H + getLaneOffsetForKind(v.kind, "x", v.dir);
      } else {
        const col = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(v.x / TILE_W)));
        v.x = col * TILE_W + getLaneOffsetForKind(v.kind, "z", v.dir);
      }
    }
    return fleet;
  }

  // --- SWISS STREET SAFETY & ANTI-COLLISION ENGINE (PARALLEL DOUBLE-TRACKS + ZERO RUNNING OVER PEOPLE + ZERO CRASHES!) ---
  function getVehicleFootprint(tr) {
    const k = (tr && tr.kind) || "tram";
    const isX = !tr || tr.axis === "x";
    let halfLen = 196;
    let halfWid = 14;
    let brakeAhead = 74;
    let prio = 4;
    if (k === "train") {
      halfLen = 264;
      halfWid = 13;
      brakeAhead = 72;
      prio = 5;
    } else if (k === "bus") {
      halfLen = 88;
      halfWid = 12;
      brakeAhead = 68;
      prio = 3;
    } else if (k === "car") {
      halfLen = 56;
      halfWid = 12;
      brakeAhead = 58;
      prio = 2;
    } else if (k === "ebike") {
      halfLen = 28;
      halfWid = 10;
      brakeAhead = 46;
      prio = 1;
    }
    return {
      halfLen,
      halfWid,
      halfX: isX ? halfLen : halfWid,
      halfZ: isX ? halfWid : halfLen,
      brakeAhead,
      prio
    };
  }

  function hasPersonInVehiclePath(tr, moveAxis, moveDir, player, enemies, summons, isPlayerOnThis, allowNudgeEnemy) {
    // Shanghai Metro & Maglev are 100% grade-separated (either high on 56px elevated viaduct bridges OR completely underground!) — NEVER stop for street walkers!
    if (getShanghaiMetroElevationAt(tr.x, tr.z, tr)) return false;
    const fp = getVehicleFootprint(tr);
    const latMargin = fp.halfWid + 18;
    const trElev = tr.kind === "train" ? 0 : getOpenWorldRoadElevation(tr.x, tr.z);
    const checkPerson = (px, pz, py, pWy, npcRef, nudgeThreshold) => {
      if ((py || 0) >= 28) return false;
      // Separate vertical layers: elevated bridge traffic never brakes for ground walkers 44px below (and vice versa!)
      if (Math.abs(trElev - (pWy || 0)) >= 22) return false;
      const fwd = moveAxis === "x" ? (px - tr.x) * moveDir : (pz - tr.z) * moveDir;
      const lat = moveAxis === "x" ? Math.abs(pz - tr.z) : Math.abs(px - tr.x);
      if (fwd >= -fp.halfLen - 6 && fwd <= fp.halfLen + fp.brakeAhead && lat <= latMargin) {
        if (npcRef && (tr.personYieldTicks || 0) > nudgeThreshold) {
          // Gently step idling AI enemies/summons laterally off the rails/bus lane so trams/trains/buses NEVER freeze permanently!
          const stepSign = moveAxis === "x" ? (npcRef.z >= tr.z ? 1 : -1) : (npcRef.x >= tr.x ? 1 : -1);
          if (moveAxis === "x") npcRef.z += stepSign * 16;
          else npcRef.x += stepSign * 16;
        }
        return true;
      }
      return false;
    };

    if (player && !isPlayerOnThis && !player.hiddenInTram && !player.ridingTramId) {
      if (checkPerson(player.x, player.z, player.y, player.roadWy || 0, null, 999999)) return true;
    }
    const enemyNudgeAfter = allowNudgeEnemy ? 28 : 48;
    if (Array.isArray(enemies)) {
      for (const e of enemies) {
        if (!e || e.state === "ko" || e.hp <= 0 || e.isAerial) continue;
        if (checkPerson(e.x, e.z, e.y, e.roadWy || 0, e, enemyNudgeAfter)) return true;
      }
    }
    if (Array.isArray(summons) && !isPlayerOnThis) {
      for (const sm of summons) {
        if (!sm || sm.timer <= 0 || sm.isFlyingAlly) continue;
        if (checkPerson(sm.x, sm.z, sm.y, sm.roadWy || 0, sm, 48)) return true;
      }
    }
    return false;
  }

  function hasVehicleConflict(tr, trIdx, moveAxis, moveDir, stepDist, allTrams) {
    // Active deadlock-release grace allows a stalled vehicle to cleanly clear the crossing without re-locking!
    if ((tr.clearCrossingGrace || 0) > 0) return false;
    const fpA = getVehicleFootprint(tr);
    const shElA = getShanghaiMetroElevationAt(tr.x, tr.z, tr);
    const elevA = shElA ? shElA.altY : tr.kind === "train" ? 0 : getOpenWorldRoadElevation(tr.x, tr.z);
    const nx = tr.x + (moveAxis === "x" ? moveDir * stepDist : 0);
    const nz = tr.z + (moveAxis === "z" ? moveDir * stepDist : 0);
    const pad = 16;

    // Lookahead bounding box extending brakeAhead in front of tr's nose
    const minAX = nx - fpA.halfX - pad - (moveAxis === "x" && moveDir < 0 ? fpA.brakeAhead : 0);
    const maxAX = nx + fpA.halfX + pad + (moveAxis === "x" && moveDir > 0 ? fpA.brakeAhead : 0);
    const minAZ = nz - fpA.halfZ - pad - (moveAxis === "z" && moveDir < 0 ? fpA.brakeAhead : 0);
    const maxAZ = nz + fpA.halfZ + pad + (moveAxis === "z" && moveDir > 0 ? fpA.brakeAhead : 0);

    for (let oi = 0; oi < allTrams.length; oi++) {
      const other = allTrams[oi];
      if (!other || other.id === tr.id) continue;
      // Heavy-rail trains run on segregated corridors and NEVER block or collide with street trams/buses/cars!
      if ((tr.kind === "train") !== (other.kind === "train")) continue;
      // Separate vertical layers (high bridge vs ground road vs underground subway tunnel) never conflict!
      const shElB = getShanghaiMetroElevationAt(other.x, other.z, other);
      const elevB = shElB ? shElB.altY : other.kind === "train" ? 0 : getOpenWorldRoadElevation(other.x, other.z);
      if (Math.abs(elevA - elevB) >= 22) continue;

      // Same-axis vehicles on SEPARATE parallel double-tracks (trainW vs trainE, tramW vs tramE, busW vs busE, carW vs carE) glide cleanly past each other with ZERO stops!
      if (other.axis === moveAxis) {
        const lateralGap = moveAxis === "x" ? Math.abs(other.z - tr.z) : Math.abs(other.x - tr.x);
        if (lateralGap >= 20) continue;
      }
      const fpB = getVehicleFootprint(other);
      const minBX = other.x - fpB.halfX - 10;
      const maxBX = other.x + fpB.halfX + 10;
      const minBZ = other.z - fpB.halfZ - 10;
      const maxBZ = other.z + fpB.halfZ + 10;

      // Only yield to vehicles that are actually ahead (or overlapping our path), never strictly behind our tail!
      const relFwd = moveAxis === "x" ? (other.x - tr.x) * moveDir : (other.z - tr.z) * moveDir;
      if (relFwd < -(fpA.halfLen + fpB.halfLen * 0.5)) continue;

      const overlapsLookahead = maxAX > minBX && minAX < maxBX && maxAZ > minBZ && minAZ < maxBZ;
      if (!overlapsLookahead) continue;

      // Strict priority tie-breaker when BOTH vehicles are genuinely mutually stalled (NEVER plow through a moving vehicle!)
      const iHavePriority = fpA.prio > fpB.prio || (fpA.prio === fpB.prio && trIdx < oi);
      const bothMutuallyStalled = Boolean(
        (tr.vehYieldTicks || 0) >= 6 && other.blockedByVehicle && (other.vehYieldTicks || 0) >= 6
      );
      const otherInOurLane =
        moveAxis === "x"
          ? Math.abs(other.z - tr.z) < fpA.halfZ + fpB.halfZ - 2
          : Math.abs(other.x - tr.x) < fpA.halfX + fpB.halfX - 2;

      // Check whether the other vehicle is ALREADY physically touching our immediate body footprint (crisp 2px margin!)
      const immediateOverlap =
        nx + fpA.halfX + 2 > other.x - fpB.halfX &&
        nx - fpA.halfX - 2 < other.x + fpB.halfX &&
        nz + fpA.halfZ + 2 > other.z - fpB.halfZ &&
        nz - fpA.halfZ - 2 < other.z + fpB.halfZ;

      if (immediateOverlap) {
        if (bothMutuallyStalled && iHavePriority) {
          tr.clearCrossingGrace = 36;
          continue;
        }
        const otherAlreadyInside = relFwd > 10 && otherInOurLane;
        if (otherAlreadyInside || !iHavePriority) {
          return true;
        }
        continue;
      }

      // Crossing / Following Lookahead:
      // 1. Same axis ahead -> trailing vehicle brakes smoothly behind leading vehicle (with head-on & stalled-leader anti-deadlock!)
      if (other.axis === moveAxis) {
        if (relFwd > 0) {
          if (other.dir === -moveDir) {
            // Head-on on same single track: lower-priority ambient vehicle shifts to its opposite parallel track & reverses!
            if (!tr._isExpressPlayer && (tr.vehYieldTicks || 0) > 14) {
              tr.dir = -tr.dir;
              const tileCoord = moveAxis === "x" ? Math.floor(tr.z / TILE_H) * TILE_H : Math.floor(tr.x / TILE_W) * TILE_W;
              const oppOff = getLaneOffsetForKind(tr.kind, moveAxis, tr.dir);
              if (moveAxis === "x") tr.z = tileCoord + oppOff;
              else tr.x = tileCoord + oppOff;
              tr.vehYieldTicks = 0;
              return false;
            }
            if (!other._isExpressPlayer && tr._isExpressPlayer) {
              other.dir = moveDir;
              other.waitTimer = 0;
              if (moveAxis === "x") other.x += moveDir * 28;
              else other.z += moveDir * 28;
            }
          } else if ((tr.vehYieldTicks || 0) > 36 && (other.waitTimer || 0) > 8 && !other._isExpressPlayer) {
            // If leading ambient vehicle is idling at a station while another vehicle waits behind it, nudge departure cleanly!
            other.waitTimer = 4;
          }
          return true;
        }
        continue;
      }
      // 2. Perpendicular 4-way crossing -> yield if other is occupying our centerline OR has higher Swiss right-of-way (Tram > Bus > Car > E-Bike);
      //    break any mutual stall smoothly by granting continuous crossing clearance to the higher-priority vehicle!
      if (otherInOurLane) {
        if (bothMutuallyStalled && iHavePriority) {
          tr.clearCrossingGrace = 36;
          continue;
        }
        return true;
      }
      if (!iHavePriority) {
        return true;
      }
    }
    return false;
  }

  function updateOpenWorldTrams(trams, player, audio, expressRide, enemies, summons) {
    if (!Array.isArray(trams)) return;
    // Dynamic plaza stops across the entire 13x9 Swiss grid (ONLY pause at actual Swiss city cells, cruise nonstop through countryside!)
    const ewStops = [];
    const railEwStops = [];
    for (let c = 0; c < GRID_COLS; c++) {
      ewStops.push(c * TILE_W + STATION_DOOR_OX);
      railEwStops.push(c * TILE_W + STATION_DOOR_OX);
    }
    const nsStops = [];
    const railNsStops = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      // Dry North-West sidewalk Haltestelle stop (oz + 248) so every N-S tram/bus halts on dry street curb, NEVER on a lake bridge!
      nsStops.push(r * TILE_H + 248);
      railNsStops.push(r * TILE_H + LANE_EW.train);
    }

    for (let ti = 0; ti < trams.length; ti++) {
      const tr = trams[ti];
      if (tr.bellCooldown > 0) tr.bellCooldown--;
      if ((tr.clearCrossingGrace || 0) > 0) tr.clearCrossingGrace--;
      tr.blockedByPerson = false;
      tr.blockedByVehicle = false;
      const prevTrX = tr.x;
      const prevTrZ = tr.z;
      const isPlayerOnThis = Boolean(player && player.ridingTramId === tr.id);
      tr._isExpressPlayer = Boolean(isPlayerOnThis && expressRide && expressRide.tramId === tr.id);

      // Helper: Smoothly track 360° heading angle + curved breadcrumb trail for articulated tram/train curve bending!
      const getAxisStraightH = () => (tr.axis === "x" ? (tr.dir >= 0 ? 0 : Math.PI) : (tr.dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5));
      const recordMotionHeadingAndTrail = () => {
        const straightH = getAxisStraightH();
        if (!tr._isExpressPlayer) {
          // Ambient straight-corridor vehicles ALWAYS stay aligned to their axis (never skewed by terminus return-track lane shift!)
          tr.heading = straightH;
          tr.trail = [{ x: tr.x, z: tr.z, h: straightH }];
          return;
        }
        const mdx = tr.x - prevTrX;
        const mdz = tr.z - prevTrZ;
        const mdist = Math.hypot(mdx, mdz);
        if (mdist > 0.25) {
          const targetH = Math.atan2(mdz, mdx);
          const lastPt = Array.isArray(tr.trail) && tr.trail.length > 0 ? tr.trail[tr.trail.length - 1] : null;
          const trailStale = Boolean(lastPt && Math.hypot(tr.x - lastPt.x, tr.z - lastPt.z) > 110);
          if (typeof tr.heading !== "number" || mdist > 90 || trailStale) {
            tr.heading = targetH;
            tr.trail = [{ x: tr.x, z: tr.z, h: targetH }];
          } else {
            let dh = targetH - tr.heading;
            while (dh > Math.PI) dh -= Math.PI * 2;
            while (dh < -Math.PI) dh += Math.PI * 2;
            const maxStep = 0.24;
            tr.heading += Math.max(-maxStep, Math.min(maxStep, dh));
            if (!Array.isArray(tr.trail)) tr.trail = [];
            if (!lastPt || Math.hypot(tr.x - lastPt.x, tr.z - lastPt.z) >= 10) {
              tr.trail.push({ x: tr.x, z: tr.z, h: tr.heading });
              if (tr.trail.length > 52) tr.trail.shift();
            }
          }
        } else if (typeof tr.heading !== "number") {
          tr.heading = straightH;
        }
      };

      // Chartered Point-to-Point Real Ride along Real Swiss Highway & SBB Corridor Waypoints!
      if (isPlayerOnThis && expressRide && expressRide.tramId === tr.id) {
        const longTripBoost = expressRide.routeDist && expressRide.routeDist > 3400 ? 1.48 : 1.0;
        const baseSpd =
          tr.kind === "train"
            ? expressRide.isScenicLongRail
              ? 15.2 * (expressRide.routeDist > 5200 ? 1.32 : 1.08)
              : 18.5 * longTripBoost
            : (tr.kind === "car" ? 16.0 : tr.kind === "ebike" ? 12.0 : 15.0) * longTripBoost;
        const speedByKind = baseSpd;

        let moveAxis = tr.axis;
        let moveDir = tr.dir;
        let stepDist = 0;
        let finishAction = null;

        if (Array.isArray(expressRide.waypoints) && expressRide.waypoints.length > 0) {
          if (typeof expressRide.wpIndex !== "number") expressRide.wpIndex = 0;
          // Advance past already-reached waypoints
          while (expressRide.wpIndex < expressRide.waypoints.length) {
            const wp = expressRide.waypoints[expressRide.wpIndex];
            const dWp = Math.hypot(wp.x - tr.x, wp.z - tr.z);
            if (dWp <= speedByKind + 2) {
              expressRide.traveledDist = (expressRide.traveledDist || 0) + dWp;
              tr.x = wp.x;
              tr.z = wp.z;
              expressRide.wpIndex++;
            } else {
              break;
            }
          }
          if (expressRide.wpIndex >= expressRide.waypoints.length) {
            tr.x = expressRide.targetX;
            tr.z = expressRide.targetZ;
            tr.waitTimer = 140;
            tr.atStationStop = tr.kind === "tram" || tr.kind === "bus" || tr.kind === "train";
            expressRide.arrived = true;
          } else {
            const wp = expressRide.waypoints[expressRide.wpIndex];
            const dx = wp.x - tr.x;
            const dz = wp.z - tr.z;
            const distWp = Math.hypot(dx, dz);
            if (wp.curved && distWp > 0.5) {
              // Smooth circular-arc curve glide along curved railway turnouts!
              moveAxis = Math.abs(dx) >= Math.abs(dz) ? "x" : "z";
              moveDir = (moveAxis === "x" ? dx : dz) >= 0 ? 1 : -1;
              stepDist = Math.min(distWp, speedByKind);
              const ux = dx / distWp;
              const uz = dz / distWp;
              finishAction = () => {
                tr.axis = moveAxis;
                tr.dir = moveDir;
                tr.x += ux * stepDist;
                tr.z += uz * stepDist;
              };
            } else if (Math.abs(dx) >= Math.abs(dz)) {
              moveAxis = "x";
              moveDir = dx >= 0 ? 1 : -1;
              stepDist = Math.min(Math.abs(dx), speedByKind);
              finishAction = () => {
                tr.axis = "x";
                tr.dir = moveDir;
                tr.x += moveDir * stepDist;
                if (Math.abs(dz) <= 12) tr.z = wp.z;
              };
            } else {
              moveAxis = "z";
              moveDir = dz >= 0 ? 1 : -1;
              stepDist = Math.min(Math.abs(dz), speedByKind);
              finishAction = () => {
                tr.axis = "z";
                tr.dir = moveDir;
                tr.z += moveDir * stepDist;
                if (Math.abs(dx) <= 12) tr.x = wp.x;
              };
            }
          }
        } else {
          // Legacy 2-leg fallback
          const turnX = expressRide.turnX !== undefined ? expressRide.turnX : expressRide.targetX;
          const turnZ = expressRide.turnZ !== undefined ? expressRide.turnZ : tr.z;
          if (!expressRide.phase) expressRide.phase = "leg_x";
          if (expressRide.phase === "leg_x") {
            const dx = turnX - tr.x;
            tr.z = turnZ;
            if (Math.abs(dx) <= 16) {
              tr.x = turnX;
              expressRide.phase = "leg_z";
            } else {
              moveAxis = "x";
              moveDir = dx >= 0 ? 1 : -1;
              stepDist = Math.min(Math.abs(dx), speedByKind);
              finishAction = () => {
                tr.axis = "x";
                tr.dir = moveDir;
                tr.x += moveDir * stepDist;
              };
            }
          } else {
            const dz = expressRide.targetZ - tr.z;
            if (Math.abs(dz) <= 16) {
              tr.z = expressRide.targetZ;
              const dxFinal = expressRide.targetX - tr.x;
              if (Math.abs(dxFinal) <= 16) {
                tr.x = expressRide.targetX;
                tr.waitTimer = 110;
                expressRide.arrived = true;
              } else {
                moveAxis = "x";
                moveDir = dxFinal >= 0 ? 1 : -1;
                stepDist = Math.min(Math.abs(dxFinal), speedByKind);
                finishAction = () => {
                  tr.axis = "x";
                  tr.dir = moveDir;
                  tr.x += moveDir * stepDist;
                };
              }
            } else {
              moveAxis = "z";
              moveDir = dz >= 0 ? 1 : -1;
              stepDist = Math.min(Math.abs(dz), speedByKind);
              finishAction = () => {
                tr.axis = "z";
                tr.dir = moveDir;
                tr.z += moveDir * stepDist;
              };
            }
          }
        }

        if (finishAction && stepDist > 0) {
          tr.axis = moveAxis;
          tr.dir = moveDir;
          if (hasPersonInVehiclePath(tr, moveAxis, moveDir, player, enemies, summons, true, true)) {
            tr.blockedByPerson = true;
            tr.personYieldTicks = (tr.personYieldTicks || 0) + 1;
            if (tr.bellCooldown <= 0 && audio && audio.sfxTramBell) {
              audio.sfxTramBell();
              tr.bellCooldown = 90;
            }
            continue;
          }
          tr.personYieldTicks = 0;
          if (hasVehicleConflict(tr, ti, moveAxis, moveDir, stepDist, trams)) {
            tr.blockedByVehicle = true;
            tr.vehYieldTicks = (tr.vehYieldTicks || 0) + 1;
            // If an ambient vehicle stalls ahead of a chartered player express ride for >0.35s, dispatch it smoothly past the crossing!
            if (tr.vehYieldTicks > 20) {
              for (const other of trams) {
                if (!other || other.id === tr.id || other._isExpressPlayer) continue;
                if (Math.hypot(other.x - tr.x, other.z - tr.z) < 520) {
                  other.waitTimer = 0;
                  if (other.axis === "x") other.x += (other.dir || 1) * 42;
                  else other.z += (other.dir || 1) * 42;
                }
              }
            }
            continue;
          }
          tr.vehYieldTicks = 0;
          finishAction();
          recordMotionHeadingAndTrail();
          expressRide.traveledDist = (expressRide.traveledDist || 0) + stepDist;
        }
        continue;
      }

      if (tr.waitTimer > 0) {
        tr.waitTimer--;
        if (tr.waitTimer <= 0) tr.atStationStop = false;
        if (!tr._isExpressPlayer) tr.heading = getAxisStraightH();
        continue;
      }
      // Once rolling (or yielding mid-street to traffic/pedestrians), vehicle is NOT stopped at a Haltestelle!
      tr.atStationStop = false;

      const spd = isPlayerOnThis ? tr.speed * 2.15 : tr.speed;
      const isRailTrain = tr.kind === "train";
      const worldCap = tr.axis === "x" ? WORLD_W - 260 : WORLD_H - 260;
      const minAxisPos = typeof tr.minPos === "number" ? tr.minPos : 220;
      const maxAxisPos = typeof tr.maxPos === "number" ? Math.min(worldCap, tr.maxPos) : worldCap;
      const axisStops = isRailTrain ? (tr.axis === "x" ? railEwStops : railNsStops) : tr.axis === "x" ? ewStops : nsStops;
      const shouldStopAtPlazas = tr.kind === "tram" || tr.kind === "train" || tr.kind === "bus";

      // SAFETY CHECK 1: NEVER run over ANY standing/walking person (Player, Ally, or Enemy)!
      if (hasPersonInVehiclePath(tr, tr.axis, tr.dir, player, enemies, summons, isPlayerOnThis, isPlayerOnThis)) {
        tr.blockedByPerson = true;
        tr.personYieldTicks = (tr.personYieldTicks || 0) + 1;
        if (player && Math.hypot(player.x - tr.x, player.z - tr.z) < 520 && tr.bellCooldown <= 0 && audio && audio.sfxTramBell) {
          audio.sfxTramBell();
          tr.bellCooldown = 140;
        }
        continue;
      }
      tr.personYieldTicks = 0;

      // SAFETY CHECK 2: NEVER collide with or overlap another tram, bus, car, train, or e-bike — AND never deadlock permanently!
      if (hasVehicleConflict(tr, ti, tr.axis, tr.dir, spd, trams)) {
        tr.blockedByVehicle = true;
        tr.vehYieldTicks = (tr.vehYieldTicks || 0) + 1;
        // Anti-Deadlock Watchdog: NEVER plow into a moving vehicle!
        // Only intervene if a blocking ambient vehicle is ITSELF stopped (waitTimer > 0 or mutually blockedByVehicle) for >= 45 ticks -> dispatch the BLOCKER smoothly out of the crossing!
        if (tr.vehYieldTicks >= 45) {
          for (let oi = 0; oi < trams.length; oi++) {
            const other = trams[oi];
            if (!other || other.id === tr.id || other._isExpressPlayer) continue;
            if ((tr.kind === "train") !== (other.kind === "train")) continue;
            if (Math.hypot(other.x - tr.x, other.z - tr.z) < 420) {
              if ((other.waitTimer || 0) > 6) {
                other.waitTimer = 0;
                other.atStationStop = false;
              }
              if (other.blockedByVehicle && (other.vehYieldTicks || 0) >= 24) {
                // True mutual deadlock -> release the higher-priority / lower-index vehicle cleanly!
                const fpA = getVehicleFootprint(tr);
                const fpB = getVehicleFootprint(other);
                const winner = fpA.prio > fpB.prio || (fpA.prio === fpB.prio && ti < oi) ? tr : other;
                winner.clearCrossingGrace = 56;
                winner.waitTimer = 0;
                winner.vehYieldTicks = 0;
                winner.blockedByVehicle = false;
              }
            }
          }
        }
        if (tr.blockedByVehicle) continue;
      }
      tr.vehYieldTicks = 0;

      if (tr.axis === "x") {
        const prev = tr.x;
        tr.x += tr.dir * spd;
        if (tr.x >= maxAxisPos) {
          tr.x = maxAxisPos;
          tr.dir = -1;
          const curRow = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(tr.z / TILE_H)));
          tr.z = curRow * TILE_H + getLaneOffsetForKind(tr.kind, "x", tr.dir);
          const atCityTerm = Boolean(shouldStopAtPlazas && getExactCityCellAt(tr.x, tr.z));
          tr.atStationStop = atCityTerm;
          tr.waitTimer = atCityTerm ? 150 : shouldStopAtPlazas ? 105 : 24;
        } else if (tr.x <= minAxisPos) {
          tr.x = minAxisPos;
          tr.dir = 1;
          const curRow = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(tr.z / TILE_H)));
          tr.z = curRow * TILE_H + getLaneOffsetForKind(tr.kind, "x", tr.dir);
          const atCityTerm = Boolean(shouldStopAtPlazas && getExactCityCellAt(tr.x, tr.z));
          tr.atStationStop = atCityTerm;
          tr.waitTimer = atCityTerm ? 150 : shouldStopAtPlazas ? 105 : 24;
        } else if (shouldStopAtPlazas) {
          const curRow = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(tr.z / TILE_H)));
          for (let ci = 0; ci < axisStops.length; ci++) {
            const st = axisStops[ci];
            if (!DISTRICT_BY_CELL[`${ci}_${curRow}`]) continue;
            if ((prev < st && tr.x >= st) || (prev > st && tr.x <= st)) {
              tr.x = st;
              tr.atStationStop = true;
              tr.waitTimer = isPlayerOnThis ? 48 : 185;
              if (player && Math.hypot(player.x - tr.x, player.z - tr.z) < 620 && tr.bellCooldown <= 0 && audio && audio.sfxTramBell) {
                audio.sfxTramBell();
                tr.bellCooldown = 180;
              }
              break;
            }
          }
        }
      } else {
        const prev = tr.z;
        tr.z += tr.dir * spd;
        if (tr.z >= maxAxisPos) {
          tr.z = maxAxisPos;
          tr.dir = -1;
          const curCol = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(tr.x / TILE_W)));
          tr.x = curCol * TILE_W + getLaneOffsetForKind(tr.kind, "z", tr.dir);
          const atCityTerm = Boolean(shouldStopAtPlazas && getExactCityCellAt(tr.x, tr.z));
          tr.atStationStop = atCityTerm;
          tr.waitTimer = atCityTerm ? 150 : shouldStopAtPlazas ? 105 : 24;
        } else if (tr.z <= minAxisPos) {
          tr.z = minAxisPos;
          tr.dir = 1;
          const curCol = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(tr.x / TILE_W)));
          tr.x = curCol * TILE_W + getLaneOffsetForKind(tr.kind, "z", tr.dir);
          const atCityTerm = Boolean(shouldStopAtPlazas && getExactCityCellAt(tr.x, tr.z));
          tr.atStationStop = atCityTerm;
          tr.waitTimer = atCityTerm ? 150 : shouldStopAtPlazas ? 105 : 24;
        } else if (shouldStopAtPlazas) {
          const curCol = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(tr.x / TILE_W)));
          for (let ri = 0; ri < axisStops.length; ri++) {
            const st = axisStops[ri];
            if (!DISTRICT_BY_CELL[`${curCol}_${ri}`]) continue;
            if ((prev < st && tr.z >= st) || (prev > st && tr.z <= st)) {
              tr.z = st;
              tr.atStationStop = true;
              tr.waitTimer = isPlayerOnThis ? 48 : 185;
              if (player && Math.hypot(player.x - tr.x, player.z - tr.z) < 620 && tr.bellCooldown <= 0 && audio && audio.sfxTramBell) {
                audio.sfxTramBell();
                tr.bellCooldown = 180;
              }
              break;
            }
          }
        }
      }
      recordMotionHeadingAndTrail();
    }
  }

  // Helper: Draw a sleek flush dark-framed Swiss window band (real VBZ Cobra/Flexity, SBB IC2000 & PostAuto flush glazing!)
  function drawVehicleWindowRow(ctx, Z, c, isX, yBot, yTop, count, fillCol, camX, camZ, darkRibbon = false) {
    const pad = 10;
    const span = (isX ? c.lx : c.lz) - pad * 2;
    const gap = 5;
    const winW = Math.max(8, (span - gap * (count - 1)) / count);
    // Optional continuous dark-anthracite flush window ribbon behind panes (authentic SBB IC2000 / VBZ Cobra / PostAuto!)
    if (darkRibbon) {
      const r0 = isX ? Z.projectIso(c.x + 5, c.z + c.lz + 0.4, yTop + 1.5, camX, camZ) : Z.projectIso(c.x - 0.4, c.z + 5, yTop + 1.5, camX, camZ);
      const r1 = isX ? Z.projectIso(c.x + c.lx - 5, c.z + c.lz + 0.4, yTop + 1.5, camX, camZ) : Z.projectIso(c.x - 0.4, c.z + c.lz - 5, yTop + 1.5, camX, camZ);
      const r2 = isX ? Z.projectIso(c.x + c.lx - 5, c.z + c.lz + 0.4, yBot - 1.5, camX, camZ) : Z.projectIso(c.x - 0.4, c.z + c.lz - 5, yBot - 1.5, camX, camZ);
      const r3 = isX ? Z.projectIso(c.x + 5, c.z + c.lz + 0.4, yBot - 1.5, camX, camZ) : Z.projectIso(c.x - 0.4, c.z + 5, yBot - 1.5, camX, camZ);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(r0.sx, r0.sy); ctx.lineTo(r1.sx, r1.sy); ctx.lineTo(r2.sx, r2.sy); ctx.lineTo(r3.sx, r3.sy);
      ctx.closePath();
      ctx.fillStyle = "#0f172a";
      ctx.fill();
      ctx.restore();
    }
    for (let wi = 0; wi < count; wi++) {
      const off = pad + wi * (winW + gap);
      let w0, w1, w2, w3;
      if (isX) {
        w0 = Z.projectIso(c.x + off, c.z + c.lz + 0.7, yTop, camX, camZ);
        w1 = Z.projectIso(c.x + off + winW, c.z + c.lz + 0.7, yTop, camX, camZ);
        w2 = Z.projectIso(c.x + off + winW, c.z + c.lz + 0.7, yBot, camX, camZ);
        w3 = Z.projectIso(c.x + off, c.z + c.lz + 0.7, yBot, camX, camZ);
      } else {
        w0 = Z.projectIso(c.x - 0.7, c.z + off, yTop, camX, camZ);
        w1 = Z.projectIso(c.x - 0.7, c.z + off + winW, yTop, camX, camZ);
        w2 = Z.projectIso(c.x - 0.7, c.z + off + winW, yBot, camX, camZ);
        w3 = Z.projectIso(c.x - 0.7, c.z + off, yBot, camX, camZ);
      }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w0.sx, w0.sy); ctx.lineTo(w1.sx, w1.sy); ctx.lineTo(w2.sx, w2.sy); ctx.lineTo(w3.sx, w3.sy);
      ctx.closePath();
      ctx.fillStyle = fillCol;
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Helper: Paint official Swiss transit company & network logos directly onto the 3D hull flank (SBB <+>, ZVV, VBZ, VBG, PostAuto 📯, BVB, BERNMOBIL, tpg, VBL, ZVB, VBSG, TPL!)
  function drawSwissVehicleLogoOnHull(ctx, Z, c, isX, wy, tr, camX, camZ) {
    if (!Z.drawCrispText) return;
    const pt = isX
      ? Z.projectIso(c.x + c.lx * 0.5, c.z + c.lz + 1.2, wy, camX, camZ)
      : Z.projectIso(c.x - 1.2, c.z + c.lz * 0.5, wy, camX, camZ);
    const ag = tr.agency || (tr.kind === "train" ? "SBB" : "VBZ");
    const net = tr.network || "";
    const lineNum = tr.lineNum || "";

    ctx.save();
    if (ag === "SBB") {
      // Iconic SBB Red Box with Crisp White Double-Arrow (<+>) + Black 'SBB CFF FFS' Wordmark!
      const lx = pt.sx - 34;
      const ly = pt.sy - 6;
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(lx, ly, 16, 11);
      // White Swiss Cross + Double Arrows (<+>)
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lx + 3, ly + 5.5); ctx.lineTo(lx + 13, ly + 5.5);
      ctx.moveTo(lx + 8, ly + 2); ctx.lineTo(lx + 8, ly + 9);
      ctx.moveTo(lx + 5.2, ly + 2.8); ctx.lineTo(lx + 2.6, ly + 5.5); ctx.lineTo(lx + 5.2, ly + 8.2);
      ctx.moveTo(lx + 10.8, ly + 2.8); ctx.lineTo(lx + 13.4, ly + 5.5); ctx.lineTo(lx + 10.8, ly + 8.2);
      ctx.stroke();
      Z.drawCrispText(ctx, "SBB CFF FFS", lx + 19, ly + 8.6, {
        size: 7.4,
        align: "left",
        family: Z.FONT_MONO,
        color: "#0f172a",
        outline: "#ffffff",
        outlineWidth: 1.6
      });
      if (net === "ZVV") {
        // Blue-and-White ZVV S-Bahn Badge!
        ctx.fillStyle = "#005bbb";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.0;
        ctx.fillRect(lx - 24, ly, 21, 11);
        ctx.strokeRect(lx - 24, ly, 21, 11);
        Z.drawCrispText(ctx, "ZVV", lx - 13.5, ly + 8.4, {
          size: 7.4,
          align: "center",
          family: Z.FONT_MONO,
          color: "#ffffff",
          outline: null
        });
      }
    } else if (ag === "PostAuto") {
      // Iconic Swiss PostAuto Black Badge with White Swiss Post Horn + Bold 'PostAuto' Lettering!
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(pt.sx - 30, pt.sy - 6, 14, 11);
      // Stylized white Swiss Post Horn ring
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(pt.sx - 23, pt.sy - 0.5, 3.2, 0, Math.PI * 2);
      ctx.moveTo(pt.sx - 26, pt.sy - 0.5); ctx.lineTo(pt.sx - 18, pt.sy - 2.2);
      ctx.stroke();
      Z.drawCrispText(ctx, "PostAuto", pt.sx - 13, pt.sy + 2.8, {
        size: 8.2,
        align: "left",
        family: Z.FONT_MONO,
        color: "#090d16",
        outline: "#fef08a",
        outlineWidth: 1.4
      });
    } else {
      // Official Painted Transit Line Box + Company Logo (VBZ, VBG, BVB, BERNMOBIL, tpg, VBL, ZVB, VBSG, TPL) + Network Pill (ZVV/TNW/LIBERO/UNIRESO)!
      let curX = pt.sx - 30;
      if (lineNum) {
        const lw = Math.max(14, lineNum.length * 6.2 + 5);
        ctx.fillStyle = tr.zvvBadge || "#0f172a";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.0;
        ctx.fillRect(curX, pt.sy - 6, lw, 11);
        ctx.strokeRect(curX, pt.sy - 6, lw, 11);
        Z.drawCrispText(ctx, lineNum, curX + lw * 0.5, pt.sy + 2.4, {
          size: 7.6,
          align: "center",
          family: Z.FONT_MONO,
          color: "#ffffff",
          outline: null
        });
        curX += lw + 4;
      }
      // Crisp Company Logo Wordmark painted directly on flank
      Z.drawCrispText(ctx, ag, curX, pt.sy + 2.6, {
        size: 8.4,
        align: "left",
        family: Z.FONT_MONO,
        color: "#ffffff",
        outline: "#090d16",
        outlineWidth: 1.8
      });
      curX += ag.length * 5.6 + 6;
      if (net === "ZVV" || net === "TNW") {
        ctx.fillStyle = net === "ZVV" ? "#ffffff" : "#dcfce7";
        ctx.strokeStyle = net === "ZVV" ? "#005bbb" : "#15803d";
        ctx.lineWidth = 1.1;
        ctx.fillRect(curX, pt.sy - 5.5, 20, 10);
        ctx.strokeRect(curX, pt.sy - 5.5, 20, 10);
        Z.drawCrispText(ctx, net, curX + 10, pt.sy + 2.3, {
          size: 7.0,
          align: "center",
          family: Z.FONT_MONO,
          color: net === "ZVV" ? "#005bbb" : "#14532d",
          outline: null
        });
      }
    }
    ctx.restore();
  }

  // Helper: Draw Swiss Boarding Doors + Glowing Emerald Open-Door Indicators when stopped at a Haltestelle!
  function drawVehicleDoors(ctx, Z, c, isX, doorOffsets, doorCol, doorsOpen, yBot, yTop, camX, camZ) {
    ctx.save();
    for (const off of doorOffsets) {
      const dw = 15;
      let d0, d1, d2, d3;
      if (isX) {
        d0 = Z.projectIso(c.x + off, c.z + c.lz + 0.9, yTop, camX, camZ);
        d1 = Z.projectIso(c.x + off + dw, c.z + c.lz + 0.9, yTop, camX, camZ);
        d2 = Z.projectIso(c.x + off + dw, c.z + c.lz + 0.9, yBot, camX, camZ);
        d3 = Z.projectIso(c.x + off, c.z + c.lz + 0.9, yBot, camX, camZ);
      } else {
        d0 = Z.projectIso(c.x - 0.9, c.z + off, yTop, camX, camZ);
        d1 = Z.projectIso(c.x - 0.9, c.z + off + dw, yTop, camX, camZ);
        d2 = Z.projectIso(c.x - 0.9, c.z + off + dw, yBot, camX, camZ);
        d3 = Z.projectIso(c.x - 0.9, c.z + off, yBot, camX, camZ);
      }
      ctx.beginPath();
      ctx.moveTo(d0.sx, d0.sy); ctx.lineTo(d1.sx, d1.sy); ctx.lineTo(d2.sx, d2.sy); ctx.lineTo(d3.sx, d3.sy);
      ctx.closePath();
      ctx.fillStyle = doorsOpen ? "#0f172a" : doorCol;
      ctx.fill();
      ctx.strokeStyle = doorsOpen ? "#4ade80" : "#090d16";
      ctx.lineWidth = doorsOpen ? 2.0 : 1.2;
      ctx.stroke();
      // Glowing green Swiss door-release ring LED when stopped at a Haltestelle!
      if (doorsOpen) {
        const mx = (d0.sx + d1.sx) * 0.5;
        const my = (d0.sy + d1.sy) * 0.5 - 2;
        ctx.fillStyle = "#4ade80";
        ctx.beginPath();
        ctx.arc(mx, my, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // Helper: Draw dark rubber wheels along the visible side of buses & Mobility cars
  function drawVehicleWheels(ctx, Z, c, isX, wheelOffsets, radius, camX, camZ) {
    ctx.save();
    for (const off of wheelOffsets) {
      const pt = isX
        ? Z.projectIso(c.x + off, c.z + c.lz + 1, radius * 0.55, camX, camZ)
        : Z.projectIso(c.x - 1, c.z + off, radius * 0.55, camX, camZ);
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.ellipse(pt.sx, pt.sy, radius, radius * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.ellipse(pt.sx, pt.sy, radius * 0.45, radius * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Helper: Sample exact arc-length position & tangent heading behind an articulated tram or multi-car train along its breadcrumb trail!
  function sampleVehicleTrail(tr, distBehind, fallbackH) {
    const trail = tr && tr.trail;
    const latest = Array.isArray(trail) && trail.length > 0 ? trail[trail.length - 1] : null;
    if (!Array.isArray(trail) || trail.length < 2 || !latest || Math.hypot(tr.x - latest.x, tr.z - latest.z) > 120) {
      return {
        x: tr.x - Math.cos(fallbackH) * distBehind,
        z: tr.z - Math.sin(fallbackH) * distBehind,
        h: fallbackH
      };
    }
    let rem = distBehind;
    let curX = tr.x;
    let curZ = tr.z;
    for (let i = trail.length - 1; i >= 0; i--) {
      const pt = trail[i];
      const seg = Math.hypot(curX - pt.x, curZ - pt.z);
      if (seg >= rem && seg > 0.001) {
        const f = rem / seg;
        return {
          x: curX + (pt.x - curX) * f,
          z: curZ + (pt.z - curZ) * f,
          h: Math.atan2(curZ - pt.z, curX - pt.x)
        };
      }
      rem -= seg;
      curX = pt.x;
      curZ = pt.z;
    }
    const tail = trail[0];
    const th = typeof tail.h === "number" ? tail.h : fallbackH;
    return {
      x: tail.x - Math.cos(th) * rem,
      z: tail.z - Math.sin(th) * rem,
      h: th
    };
  }

  // Exact Street-Tram Intersection Topology for a Tram City Cell (c, r):
  // Determines connected W/E/N/S tram arms (trimming dead-end stubs into lakes or non-tram boundaries)
  // and sweeping R = 128px curved street tram turnouts (Gleisbögen) so left/right tram curves look bold and natural!
  function getCellTramTopology(c, r, zones) {
    const dist = DISTRICT_BY_CELL[`${c}_${r}`];
    if (!dist || !zones || !zones[dist.zoneId] || !hasCityStreetTrams(zones[dist.zoneId])) {
      return { hasTram: false, armW: false, armE: false, armN: false, armS: false, turnR: 128 };
    }
    const zone = zones[dist.zoneId];
    const hasWaterSouth = Boolean(getDistrictWaterInfo(zone, dist));
    const conn = getCellRoadConnections(c, r);
    const neighborHasTramOrCity = (nc, nr) => {
      if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) return false;
      const nd = DISTRICT_BY_CELL[`${nc}_${nr}`];
      if (nd) return Boolean(zones[nd.zoneId] && hasCityStreetTrams(zones[nd.zoneId]));
      return false;
    };
    const tramW = neighborHasTramOrCity(c - 1, r) || conn.connW;
    const tramE = neighborHasTramOrCity(c + 1, r) || conn.connE;
    const tramN = neighborHasTramOrCity(c, r - 1) || conn.connN;
    const tramS = !hasWaterSouth && (neighborHasTramOrCity(c, r + 1) || conn.connS);
    // Guarantee at least E-W tramway through every tram city station plaza
    const armW = tramW || (!tramE && !tramN && !tramS);
    const armE = tramE || (!tramW && !tramN && !tramS);
    const armN = tramN;
    const armS = tramS;
    return {
      hasTram: true,
      armW,
      armE,
      armN,
      armS,
      hasTurnES: armE && armS,
      hasTurnWS: armW && armS,
      hasTurnEN: armE && armN,
      hasTurnWN: armW && armN,
      turnR: 128
    };
  }

  // Draws ANY Real 3D Open-World Vehicle (Double-Decker SBB IC2000/KISS Train, Real VBZ/VBG/BVB/TPG/BERNMOBIL Tram, VBG/VBZ Trolleybus & PostAuto Bus, Taxi!)
  function drawOpenWorldTram3D(ctx, tr, camX, camZ, time, isNearPlayer, isRiding) {
    const Z = window.ZCR;
    if (!Z || !Z.projectIso || !Z.drawIsoTexturedBox) return;
    const pt = Z.projectIso(tr.x, tr.z, 36, camX, camZ);
    const zp = Z.getZoomCullPad ? Z.getZoomCullPad() : { x: 0, y: 0 };
    if (pt.sx < -480 - zp.x || pt.sx > 1760 + zp.x || pt.sy < -360 - zp.y || pt.sy > 1080 + zp.y) return;

    const camZoom = Z.getCameraZoom ? Z.getCameraZoom() : 1.0;
    const isX = tr.axis === "x";
    const kind = tr.kind || "tram";
    const shRailEl = getShanghaiMetroElevationAt(tr.x, tr.z, tr);
    const isShUndergroundRide = Boolean(shRailEl && shRailEl.mode === "underground" && isRiding);
    const isShElevated = Boolean(shRailEl && shRailEl.mode === "elevated");
    const roadAlt = isShElevated ? shRailEl.altY : kind === "train" ? 0 : getOpenWorldRoadElevation(tr.x, tr.z);
    const winCol = isRiding ? "#fde047" : "#38bdf8";
    const doorsOpen = Boolean(tr.atStationStop && (tr.waitTimer || 0) > 0 && kind !== "car");
    let labelAlt = 112;

    ctx.save();
    if (roadAlt > 0) ctx.translate(0, -roadAlt);

    // SUBTERRANEAN X-RAY SUBWAY TUNNEL CUTAWAY when riding an Underground Shanghai Metro line (NEVER looks like a street tram!)
    if (isShUndergroundRide) {
      const tHalfL = 330;
      const tHalfW = 46;
      const x0 = isX ? tr.x - tHalfL : tr.x - tHalfW;
      const x1 = isX ? tr.x + tHalfL : tr.x + tHalfW;
      const z0 = isX ? tr.z - tHalfW : tr.z - tHalfL;
      const z1 = isX ? tr.z + tHalfW : tr.z + tHalfL;
      const p00 = Z.projectIso(x0, z0, 0, camX, camZ);
      const p10 = Z.projectIso(x1, z0, 0, camX, camZ);
      const p11 = Z.projectIso(x1, z1, 0, camX, camZ);
      const p01 = Z.projectIso(x0, z1, 0, camX, camZ);
      ctx.save();
      // Deep Subterranean Concrete Shield-Tunnel Bore Cutaway (-18m underground)
      ctx.fillStyle = "rgba(9, 13, 22, 0.88)";
      ctx.beginPath();
      ctx.moveTo(p00.sx, p00.sy); ctx.lineTo(p10.sx, p10.sy); ctx.lineTo(p11.sx, p11.sy); ctx.lineTo(p01.sx, p01.sy);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
      ctx.lineWidth = 2.4;
      ctx.setLineDash([10, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      // Concrete Tunnel Ribs (盾构管片环) & Underground Track Rails
      for (let off = -260; off <= 260; off += 65) {
        const ra = isX ? Z.projectIso(tr.x + off, z0 + 4, 2, camX, camZ) : Z.projectIso(x0 + 4, tr.z + off, 2, camX, camZ);
        const rb = isX ? Z.projectIso(tr.x + off, z1 - 4, 2, camX, camZ) : Z.projectIso(x1 - 4, tr.z + off, 2, camX, camZ);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.34)";
        ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(ra.sx, ra.sy); ctx.lineTo(rb.sx, rb.sy); ctx.stroke();
        ctx.fillStyle = tr.livery || "#38bdf8";
        ctx.beginPath(); ctx.arc(ra.sx, ra.sy, 2.4, 0, Math.PI * 2); ctx.fill();
      }
      for (const rOff of [-9, 9]) {
        const ta = isX ? Z.projectIso(x0 + 14, tr.z + rOff, 1.5, camX, camZ) : Z.projectIso(tr.x + rOff, z0 + 14, 1.5, camX, camZ);
        const tb = isX ? Z.projectIso(x1 - 14, tr.z + rOff, 1.5, camX, camZ) : Z.projectIso(tr.x + rOff, z1 - 14, 1.5, camX, camZ);
        ctx.strokeStyle = "rgba(226, 232, 240, 0.55)";
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(ta.sx, ta.sy); ctx.lineTo(tb.sx, tb.sy); ctx.stroke();
      }
      ctx.restore();
    }

    // During zoomed-out scenic movie shots, highlight the player's red-and-white SBB Express train with a crisp aerial golden beacon ring!
    if (isRiding && kind === "train" && camZoom < 0.78) {
      const gPt = Z.projectIso(tr.x, tr.z, 2, camX, camZ);
      const pulse = 1 + Math.sin((time || 0) * 0.008) * 0.08;
      ctx.save();
      ctx.strokeStyle = "rgba(253, 224, 71, 0.72)";
      ctx.lineWidth = 4.5 / Math.max(0.4, camZoom);
      ctx.beginPath();
      ctx.ellipse(gPt.sx, gPt.sy, (isX ? 280 : 120) * pulse, (isX ? 96 : 165) * pulse, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (kind === "ebike") {
      // --- 🚲 REAL 3D SWISS PUBLIBIKE E-BIKE / E-SCOOTER ON THE TERRACOTTA VELOWEG LANE ---
      labelAlt = 64;
      if (!isRiding) {
        const bPt = Z.projectIso(tr.x, tr.z, 0, camX, camZ);
        const dirSign = isX ? (tr.dir >= 0 ? 1 : -1) : (tr.dir >= 0 ? 1 : -1);
        ctx.save();
        ctx.translate(bPt.sx, bPt.sy);
        ctx.fillStyle = "rgba(9,13,22,0.34)";
        ctx.beginPath();
        ctx.ellipse(0, 2, 24, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.scale(dirSign, 1);
        for (const wx of [-14, 14]) {
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.arc(wx, -9, 8.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#94a3b8";
          ctx.beginPath();
          ctx.arc(wx, -9, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = tr.subKind === "escooter" ? "#dc2626" : tr.livery || "#0ea5e9";
        ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.moveTo(-14, -9); ctx.lineTo(-2, -21); ctx.lineTo(10, -21); ctx.lineTo(14, -9);
        ctx.moveTo(-2, -21); ctx.lineTo(0, -10); ctx.lineTo(10, -21);
        ctx.stroke();
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(-4, -18, 9, 5);
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(13, -24, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#334155";
        ctx.fillRect(-7, -36, 10, 15);
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.arc(-1, -41, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#dc2626";
        ctx.beginPath();
        ctx.arc(-1, -43, 5.2, Math.PI, 0);
        ctx.fill();
        ctx.restore();
      }
    } else if (kind === "car") {
      // --- 🚗 REAL 3D SWISS MOBILITY CAR / SWISS TAXI (TRUE 360° ROTATED BODY FOLLOWING CIRCULAR SWISS KREISEL ROUNDABOUT RING!) ---
      const carLen = 96;
      const carWid = 36;
      let drawX = tr.x;
      let drawZ = tr.z;
      let heading = isX ? (tr.dir >= 0 ? 0 : Math.PI) : (tr.dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
      const lxCar = ((tr.x % TILE_W) + TILE_W) % TILE_W;
      const lzCar = ((tr.z % TILE_H) + TILE_H) % TILE_H;
      if (ACTIVE_WORLD.hasRoundabouts) {
        if (isX && Math.abs(lxCar - 716) < 62 && Math.abs(lzCar - 586) < 56) {
          const dx = lxCar - 716;
          const sign = lzCar < 586 ? -1 : 1;
          const t = dx / 62; // -1..1 across roundabout
          const bump = Math.cos(t * Math.PI * 0.5);
          drawZ += sign * bump * 16;
          const dZdX = sign * (-Math.sin(t * Math.PI * 0.5) * (Math.PI * 0.5 / 62)) * 16;
          heading = Math.atan2(dZdX * (tr.dir >= 0 ? 1 : -1), tr.dir >= 0 ? 1 : -1);
        } else if (!isX && Math.abs(lzCar - 586) < 62 && Math.abs(lxCar - 716) < 56) {
          const dz = lzCar - 586;
          const sign = lxCar < 716 ? -1 : 1;
          const t = dz / 62;
          const bump = Math.cos(t * Math.PI * 0.5);
          drawX += sign * bump * 16;
          const dXdZ = sign * (-Math.sin(t * Math.PI * 0.5) * (Math.PI * 0.5 / 62)) * 16;
          heading = Math.atan2(tr.dir >= 0 ? 1 : -1, dXdZ * (tr.dir >= 0 ? 1 : -1));
        }
      }
      labelAlt = 78;

      if (Z.drawIsoOrientedBox3D) {
        const fx = Math.cos(heading);
        const fz = Math.sin(heading);
        const rx = -fz;
        const rz = fx;
        Z.drawIsoOrientedBox3D(ctx, drawX, drawZ, 7, carLen, carWid, 18, heading, {
          topCol: tr.livery, frontCol: tr.livery, sideCol: tr.livery, rearCol: tr.liveryDark, darkCol: tr.liveryDark, shadow: roadAlt < 2
        }, camX, camZ);
        Z.drawIsoOrientedBox3D(ctx, drawX - fx * 3, drawZ - fz * 3, 25, carLen - 34, carWid - 6, 17, heading, {
          topCol: tr.livery, frontCol: winCol, sideCol: winCol, rearCol: isRiding ? "#facc15" : "#0284c7", darkCol: isRiding ? "#facc15" : "#0284c7", shadow: false
        }, camX, camZ);
        ctx.save();
        for (const fOff of [-carLen * 0.28, carLen * 0.28]) {
          for (const rOff of [-carWid * 0.5, carWid * 0.5]) {
            if (rOff * (rz - rx) < 0) continue;
            const wx = drawX + fx * fOff + rx * rOff;
            const wz = drawZ + fz * fOff + rz * rOff;
            const wPt = Z.projectIso(wx, wz, 5.2, camX, camZ);
            ctx.fillStyle = "#090d16";
            ctx.beginPath(); ctx.ellipse(wPt.sx, wPt.sy, 6.2, 4.4, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#cbd5e1";
            ctx.beginPath(); ctx.ellipse(wPt.sx, wPt.sy, 2.5, 1.8, 0, 0, Math.PI * 2); ctx.fill();
          }
        }
        ctx.restore();
      } else {
        const c = isX
          ? { x: drawX - carLen * 0.5, z: drawZ - carWid * 0.5, lx: carLen, lz: carWid }
          : { x: drawX - carWid * 0.5, z: drawZ - carLen * 0.5, lx: carWid, lz: carLen };
        Z.drawIsoTexturedBox(ctx, c.x, c.z, 7, c.lx, c.lz, 20, {
          topMat: tr.livery, wallUMat: tr.livery, wallVMat: tr.liveryDark, shadow: true, strokeU: "#090d16", strokeV: "#090d16"
        }, camX, camZ);
      }

      const roofC = Z.projectIso(drawX, drawZ, 45, camX, camZ);
      ctx.save();
      if (tr.subKind === "waymo") {
        // Iconic Waymo Jaguar I-PACE Autonomous Spinning Black 360° Rooftop LiDAR Dome + Glowing Teal Ring!
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = "#14b8a6";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(roofC.sx, roofC.sy - 4, 11, 6.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Spinning LiDAR sensor turret top
        const spinA = ((time || 0) * 0.012) % (Math.PI * 2);
        ctx.fillStyle = "#2dd4bf";
        ctx.beginPath();
        ctx.arc(roofC.sx + Math.cos(spinA) * 4.5, roofC.sy - 5 + Math.sin(spinA) * 2, 2.2, 0, Math.PI * 2);
        ctx.fill();
        if (Z.drawCrispText) Z.drawCrispText(ctx, "WAYMO", roofC.sx, roofC.sy - 13, { size: 7.4, align: "center", family: Z.FONT_MONO, color: "#0f766e", outline: "#ffffff", outlineWidth: 2 });
      } else if (tr.subKind === "taxi") {
        ctx.fillStyle = "#fef08a";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.6;
        ctx.fillRect(roofC.sx - 14, roofC.sy - 8, 28, 10);
        ctx.strokeRect(roofC.sx - 14, roofC.sy - 8, 28, 10);
        if (Z.drawCrispText) Z.drawCrispText(ctx, "TAXI", roofC.sx, roofC.sy, { size: 7.5, align: "center", color: "#090d16", outline: null });
      } else {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(roofC.sx, roofC.sy - 2, 7, 0, Math.PI * 2);
        ctx.fill();
        if (Z.drawCrispText) Z.drawCrispText(ctx, "M", roofC.sx, roofC.sy + 1, { size: 9, align: "center", color: "#dc2626", outline: null });
      }
      ctx.restore();
    } else if (kind === "bus") {
      // --- 🚌 REAL 3D SWISS VBG GLATTALBUS / VBZ TROLLEYBUS / POSTAUTO / VBL / ZVB / VBSG / TPL BUS ---
      const busLen = 172;
      const busWid = 42;
      const bodyH = 74;
      labelAlt = 110;
      const busH = typeof tr.heading === "number" ? tr.heading : isX ? (tr.dir >= 0 ? 0 : Math.PI) : (tr.dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
      if (Z.drawIsoOrientedBox3D && Math.abs(Math.sin(busH * 2)) > 0.045) {
        // Smooth 360° Curved Corner Rotation for Buses!
        Z.drawIsoOrientedBox3D(ctx, tr.x, tr.z, 8, busLen, busWid, 26, busH, {
          topCol: tr.livery, frontCol: tr.livery, sideCol: tr.livery, rearCol: tr.liveryDark, darkCol: tr.liveryDark, shadow: roadAlt < 2
        }, camX, camZ);
        Z.drawIsoOrientedBox3D(ctx, tr.x, tr.z, 34, busLen, busWid, 5, busH, {
          topCol: tr.stripe || "#dc2626", frontCol: tr.stripe || "#dc2626", sideCol: tr.stripe || "#dc2626", rearCol: tr.liveryDark, darkCol: tr.liveryDark, shadow: false
        }, camX, camZ);
        Z.drawIsoOrientedBox3D(ctx, tr.x, tr.z, 39, busLen, busWid, 35, busH, {
          topCol: "#f8fafc", frontCol: winCol, sideCol: tr.upper || "#f8fafc", rearCol: tr.liveryDark, darkCol: "#cbd5e1", shadow: false
        }, camX, camZ);
        Z.drawIsoOrientedBox3D(ctx, tr.x, tr.z, bodyH, 80, busWid - 14, 8, busH, {
          topCol: "#cbd5e1", frontCol: tr.livery, sideCol: tr.livery, rearCol: "#475569", darkCol: "#475569", shadow: false
        }, camX, camZ);
        const fPt = Z.projectIso(tr.x + Math.cos(busH) * (busLen * 0.5 + 1), tr.z + Math.sin(busH) * (busLen * 0.5 + 1), 18, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(fPt.sx - 5, fPt.sy, 3.0, 0, Math.PI * 2);
        ctx.arc(fPt.sx + 5, fPt.sy, 3.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
      const c = isX
        ? { x: tr.x - busLen * 0.5, z: tr.z - busWid * 0.5, lx: busLen, lz: busWid }
        : { x: tr.x - busWid * 0.5, z: tr.z - busLen * 0.5, lx: busWid, lz: busLen };

      // Lower Skirt + Official Agency Color Body
      Z.drawIsoTexturedBox(ctx, c.x, c.z, 8, c.lx, c.lz, 26, {
        topMat: tr.livery, wallUMat: tr.livery, wallVMat: tr.liveryDark, shadow: true, strokeU: "#090d16", strokeV: "#090d16"
      }, camX, camZ);
      // Signature Waist Livery Stripe (Red for PostAuto, Yellow for VBG/VBZ, Sky-Blue for VBL/ZVB!)
      Z.drawIsoTexturedBox(ctx, c.x, c.z, 34, c.lx, c.lz, 5, {
        topMat: tr.stripe || "#dc2626", wallUMat: tr.stripe || "#dc2626", wallVMat: tr.liveryDark, shadow: false
      }, camX, camZ);
      // Tall Flush-Glazed Upper Deck + Crisp White Roof
      Z.drawIsoTexturedBox(ctx, c.x, c.z, 39, c.lx, c.lz, 35, {
        topMat: "#f8fafc", wallUMat: tr.upper || "#f8fafc", wallVMat: tr.liveryDark, shadow: false, strokeU: "#1e293b", strokeV: "#1e293b"
      }, camX, camZ);
      // Roof HVAC / Electric Battery Pod
      const ac = isX
        ? { x: c.x + 42, z: c.z + 7, lx: 80, lz: busWid - 14 }
        : { x: c.x + 7, z: c.z + 42, lx: busWid - 14, lz: 80 };
      Z.drawIsoTexturedBox(ctx, ac.x, ac.z, bodyH, ac.lx, ac.lz, 8, {
        topMat: "#cbd5e1", wallUMat: tr.livery, wallVMat: "#475569", shadow: false
      }, camX, camZ);

      // Sleek Flush Black Panoramic Window Ribbon + Low-Floor Boarding Doors!
      drawVehicleWindowRow(ctx, Z, c, isX, 44, 68, 5, winCol, camX, camZ, true);
      drawVehicleDoors(ctx, Z, c, isX, [18, busLen - 34], tr.liveryDark || "#1e293b", doorsOpen, 12, 66, camX, camZ);

      // Official Painted Company & Tariff Network Logo (VBG + ZVV, VBZ + ZVV, PostAuto 📯, VBL, ZVB, VBSG, TPL!)
      drawSwissVehicleLogoOnHull(ctx, Z, c, isX, 21, tr, camX, camZ);

      // Front LED Headlights + Amber Line Destination Matrix!
      const noseX = isX ? (tr.dir >= 0 ? c.x + c.lx : c.x) : c.x + c.lx * 0.5;
      const noseZ = isX ? c.z + c.lz * 0.5 : (tr.dir >= 0 ? c.z + c.lz : c.z);
      const hlPt = Z.projectIso(noseX, noseZ, 18, camX, camZ);
      const ledPt = Z.projectIso(noseX, noseZ, 68, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(hlPt.sx - 6, hlPt.sy, 3.0, 0, Math.PI * 2);
      ctx.arc(hlPt.sx + 6, hlPt.sy, 3.0, 0, Math.PI * 2);
      ctx.fill();
      if (tr.lineNum && Z.drawCrispText) {
        ctx.fillStyle = "#090d16";
        ctx.fillRect(ledPt.sx - 12, ledPt.sy - 6, 24, 10);
        Z.drawCrispText(ctx, tr.lineNum, ledPt.sx, ledPt.sy + 2, {
          size: 7.4,
          align: "center",
          family: Z.FONT_MONO,
          color: "#fbbf24",
          outline: null
        });
      }
      // Real Twin Articulated Swiss Trolleybus Poles on VBZ 31, VBL 1 & VBSG 1!
      if (tr.isTrolley) {
        const tp = Z.projectIso(tr.x, tr.z, bodyH + 7, camX, camZ);
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(tp.sx - 4, tp.sy); ctx.lineTo(tp.sx - 24, tp.sy - 28);
        ctx.moveTo(tp.sx + 4, tp.sy); ctx.lineTo(tp.sx - 16, tp.sy - 28);
        ctx.stroke();
        ctx.fillStyle = "#facc15";
        ctx.fillRect(tp.sx - 26, tp.sy - 30, 12, 3);
      }
      ctx.restore();

      drawVehicleWheels(ctx, Z, c, isX, [32, busLen - 32], 10.5, camX, camZ);
      }
    } else if (kind === "train") {
      // --- 🚆 REAL 3D SBB IC2000 / RABe 511 KISS DOUBLE-DECKER EXPRESS TRAIN (AUTHENTIC BLACK WINDOW RIBBONS, CRIMSON DOORS & CAB NOSE, YELLOW 1ST CLASS STRIPE, <+> SBB CFF FFS LOGO & TRIPLE SWISS HEADLIGHTS!) ---
      const carLen = 166;
      const carWid = 46;
      const bodyH = 92;
      labelAlt = 136;
      const trainH0 = typeof tr.heading === "number" ? tr.heading : isX ? (tr.dir >= 0 ? 0 : Math.PI) : (tr.dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
      const tRearSample = sampleVehicleTrail(tr, carLen + 10, trainH0);
      const tMidSample = sampleVehicleTrail(tr, 24, trainH0);
      const trainCurving =
        Boolean(Z.drawIsoOrientedBox3D) &&
        (Math.abs(Math.sin(trainH0 * 2)) > 0.045 ||
          Math.abs(Math.sin(tMidSample.h * 2)) > 0.045 ||
          Math.abs(Math.sin(tRearSample.h * 2)) > 0.045);

      const isBart = tr.agency === "BART";
      const isCaltrain = tr.agency === "Caltrain";
      const isMaglev = tr.subKind === "maglev";
      const isShMetro = tr.subKind === "sh_metro" || tr.subKind === "city_metro";

      if (trainCurving) {
        // Smooth 360° Articulated 3-Coach Curve Bending along Sweeping Curved Railway Tracks!
        const coaches = [
          { cx: tr.x + Math.cos(trainH0) * (carLen + 10), cz: tr.z + Math.sin(trainH0) * (carLen + 10), h: trainH0, isLead: true, isCenter: false },
          { cx: tr.x, cz: tr.z, h: tMidSample.h, isLead: false, isCenter: true },
          { cx: tRearSample.x, cz: tRearSample.z, h: tRearSample.h, isLead: false, isCenter: false }
        ];
        coaches.sort((a, b) => (Z.getIsoDepth ? Z.getIsoDepth(a.cx, a.cz) - Z.getIsoDepth(b.cx, b.cz) : a.cz - b.cz));
        const stripeCol = isMaglev ? "#0284c7" : isShMetro ? tr.livery || "#16a34a" : isBart ? "#0284c7" : isCaltrain ? "#dc2626" : "#1e293b";
        const roofCol = isMaglev ? "#ffffff" : isCaltrain ? "#991b1b" : isShMetro ? "#cbd5e1" : "#334155";
        const cabCol = isMaglev ? "#0284c7" : isShMetro ? tr.livery || "#16a34a" : isBart ? "#0284c7" : "#dc2626";
        for (const ch of coaches) {
          Z.drawIsoOrientedBox3D(ctx, ch.cx, ch.cz, 0, carLen - 8, carWid - 8, 10, ch.h, {
            topCol: "#1e293b", frontCol: "#1e293b", sideCol: "#1e293b", rearCol: "#090d16", darkCol: "#090d16", shadow: true
          }, camX, camZ);
          Z.drawIsoOrientedBox3D(ctx, ch.cx, ch.cz, 10, carLen, carWid, 34, ch.h, {
            topCol: "#f8fafc", frontCol: ch.isLead ? cabCol : "#e2e8f0", sideCol: "#f8fafc", rearCol: "#cbd5e1", darkCol: "#e2e8f0", shadow: false
          }, camX, camZ);
          Z.drawIsoOrientedBox3D(ctx, ch.cx, ch.cz, 44, carLen, carWid, 7, ch.h, {
            topCol: stripeCol, frontCol: ch.isLead ? cabCol : stripeCol, sideCol: stripeCol, rearCol: stripeCol, darkCol: stripeCol, shadow: false
          }, camX, camZ);
          Z.drawIsoOrientedBox3D(ctx, ch.cx, ch.cz, 51, carLen, carWid, 36, ch.h, {
            topCol: roofCol, frontCol: ch.isLead ? cabCol : winCol, sideCol: "#f8fafc", rearCol: "#cbd5e1", darkCol: "#cbd5e1", shadow: false
          }, camX, camZ);
          if (ch.isLead) {
            const hl = Z.projectIso(ch.cx + Math.cos(ch.h) * (carLen * 0.5 + 2), ch.cz + Math.sin(ch.h) * (carLen * 0.5 + 2), 24, camX, camZ);
            ctx.save();
            ctx.fillStyle = "#fef9c3";
            ctx.beginPath();
            ctx.arc(hl.sx - 6, hl.sy, 3.0, 0, Math.PI * 2);
            ctx.arc(hl.sx + 6, hl.sy, 3.0, 0, Math.PI * 2);
            ctx.arc(hl.sx, hl.sy - 12, 2.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          if (ch.isCenter && !isMaglev) {
            drawSwissVehicleLogoOnHull(ctx, Z, { x: ch.cx - 40, z: ch.cz - 22, lx: 80, lz: 44 }, true, 49, tr, camX, camZ);
            const pB = Z.projectIso(ch.cx, ch.cz, 89, camX, camZ);
            ctx.save();
            ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(pB.sx, pB.sy); ctx.lineTo(pB.sx - 12, pB.sy - 18); ctx.lineTo(pB.sx, pB.sy - 32); ctx.stroke();
            ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3.0;
            ctx.beginPath(); ctx.moveTo(pB.sx - 16, pB.sy - 32); ctx.lineTo(pB.sx + 16, pB.sy - 32); ctx.stroke();
            ctx.restore();
          }
        }
      } else {
      const offsets = isX ? [carLen + 10, 0, -(carLen + 10)] : [-(carLen + 10), 0, carLen + 10];
      const leadIdx = isX ? (tr.dir >= 0 ? 0 : 2) : (tr.dir >= 0 ? 2 : 0);
      const cars = offsets.map((off, idx) =>
        isX
          ? { x: tr.x + off - carLen * 0.5, z: tr.z - carWid * 0.5, lx: carLen, lz: carWid, isLead: idx === leadIdx, isCenter: idx === 1 }
          : { x: tr.x - carWid * 0.5, z: tr.z + off - carLen * 0.5, lx: carWid, lz: carLen, isLead: idx === leadIdx, isCenter: idx === 1 }
      );
      for (let ci = 0; ci < cars.length; ci++) {
        const c = cars[ci];
        if (isMaglev) {
          // === SHANGHAI MAGLEV SMT 431 km/h (上海磁浮 — HOVERING ELECTROMAGNETIC LEVITATION GLOW + AERODYNAMIC WHITE-BLUE TRANSRAPID BODY!) ===
          const magGlow = 0.62 + Math.sin((time || 0) * 0.018 + ci) * 0.30;
          const levA = Z.projectIso(c.x + 8, c.z + c.lz * 0.5, 4, camX, camZ);
          const levB = Z.projectIso(c.x + c.lx - 8, c.z + c.lz * 0.5, 4, camX, camZ);
          ctx.save();
          ctx.strokeStyle = `rgba(34, 211, 238, ${magGlow.toFixed(2)})`;
          ctx.lineWidth = 11;
          ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(levA.sx, levA.sy); ctx.lineTo(levB.sx, levB.sy); ctx.stroke();
          ctx.strokeStyle = "rgba(224, 242, 254, 0.90)";
          ctx.lineWidth = 3.5;
          ctx.stroke();
          ctx.restore();
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 12, c.lx, c.lz, 22, {
            topMat: "#f8fafc", wallUMat: "#f8fafc", wallVMat: c.isLead ? "#0284c7" : "#e0f2fe", shadow: true, strokeU: "#0c4a6e", strokeV: "#0c4a6e"
          }, camX, camZ);
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 34, c.lx, c.lz, 10, {
            topMat: "#0284c7", wallUMat: "#0284c7", wallVMat: "#06b6d4", shadow: false
          }, camX, camZ);
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 44, c.lx, c.lz, 30, {
            topMat: "#ffffff", wallUMat: "#f8fafc", wallVMat: c.isLead ? "#0369a1" : "#e2e8f0", shadow: false, strokeU: "#0f172a", strokeV: "#0f172a"
          }, camX, camZ);
          drawVehicleWindowRow(ctx, Z, c, isX, 47, 68, 5, "#0ea5e9", camX, camZ, true);
          drawVehicleDoors(ctx, Z, c, isX, [24, carLen - 38], "#0284c7", doorsOpen, 14, 66, camX, camZ);
          if (Z.drawCrispText && (c.isCenter || c.isLead)) {
            const mp = isX
              ? Z.projectIso(c.x + c.lx * 0.5, c.z + c.lz + 1.2, 24, camX, camZ)
              : Z.projectIso(c.x - 1.2, c.z + c.lz * 0.5, 24, camX, camZ);
            Z.drawCrispText(ctx, "MAGLEV 431", mp.sx, mp.sy + 3, {
              size: 8.0, align: "center", family: Z.FONT_MONO, color: "#0369a1", outline: "#e0f2fe", outlineWidth: 1.8
            });
          }
          continue;
        }
        // Bogie underframe
        Z.drawIsoTexturedBox(ctx, c.x + 4, c.z + 4, 0, c.lx - 8, c.lz - 8, 10, {
          topMat: "#1e293b", wallUMat: "#1e293b", wallVMat: "#090d16", shadow: true
        }, camX, camZ);
        if (isShMetro) {
          // === SHANGHAI METRO (上海地铁 M1红 / M2绿 / M10紫): BRUSHED-SILVER BODY + OFFICIAL LINE-COLOR WAISTBAND + RED 'M' EMBLEM! ===
          const mCol = tr.livery || "#16a34a";
          const mDark = tr.liveryDark || "#14532d";
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 10, c.lx, c.lz, 26, {
            topMat: "#e2e8f0", wallUMat: "#f1f5f9", wallVMat: c.isLead ? mCol : "#cbd5e1", shadow: false, strokeU: "#0f172a", strokeV: "#0f172a"
          }, camX, camZ);
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 36, c.lx, c.lz, 10, {
            topMat: mCol, wallUMat: mCol, wallVMat: mDark, shadow: false
          }, camX, camZ);
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 46, c.lx, c.lz, 32, {
            topMat: "#cbd5e1", wallUMat: "#f8fafc", wallVMat: c.isLead ? mCol : "#e2e8f0", shadow: false, strokeU: "#0f172a", strokeV: "#0f172a"
          }, camX, camZ);
          drawVehicleWindowRow(ctx, Z, c, isX, 49, 71, 5, winCol, camX, camZ, true);
          drawVehicleDoors(ctx, Z, c, isX, [24, carLen - 38], mCol, doorsOpen, 12, 68, camX, camZ);
          if (c.isCenter || c.isLead) {
            const mp = isX
              ? Z.projectIso(c.x + c.lx * 0.5, c.z + c.lz + 1.2, 24, camX, camZ)
              : Z.projectIso(c.x - 1.2, c.z + c.lz * 0.5, 24, camX, camZ);
            ctx.save();
            ctx.fillStyle = tr.subKind === "city_metro" ? mDark : "#dc2626";
            ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(mp.sx - 18, mp.sy, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (Z.drawCrispText) {
              const badgeCh = tr.subKind === "city_metro" ? (tr.lineNum && tr.lineNum[0] ? tr.lineNum[0] : "M") : "M";
              Z.drawCrispText(ctx, badgeCh, mp.sx - 18, mp.sy + 2.6, { size: 7.4, align: "center", family: Z.FONT_MONO, color: "#ffffff", outline: null });
              Z.drawCrispText(ctx, tr.lineNum || "M2", mp.sx + 4, mp.sy + 3, { size: 8.2, align: "left", family: Z.FONT_MONO, color: mCol, outline: "#ffffff", outlineWidth: 1.8 });
            }
            ctx.restore();
          }
          continue;
        }
        if (isBart) {
          // Authentic BART Fleet of the Future: Sleek Brushed-Silver Aluminum + Cyan-Blue Waist Stripe + Blue Cab Nose!
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 10, c.lx, c.lz, 28, {
            topMat: "#e2e8f0", wallUMat: "#e2e8f0", wallVMat: c.isLead ? "#0284c7" : "#cbd5e1", shadow: false, strokeU: "#0f172a", strokeV: "#0f172a"
          }, camX, camZ);
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 38, c.lx, c.lz, 8, {
            topMat: "#0284c7", wallUMat: "#0284c7", wallVMat: "#0369a1", shadow: false
          }, camX, camZ);
          Z.drawIsoTexturedBox(ctx, c.x, c.z, 46, c.lx, c.lz, 32, {
            topMat: "#94a3b8", wallUMat: "#f1f5f9", wallVMat: c.isLead ? "#0284c7" : "#cbd5e1", shadow: false, strokeU: "#0f172a", strokeV: "#0f172a"
          }, camX, camZ);
          drawVehicleWindowRow(ctx, Z, c, isX, 49, 71, 5, winCol, camX, camZ, true);
          drawVehicleDoors(ctx, Z, c, isX, [24, carLen - 38], "#0284c7", doorsOpen, 12, 68, camX, camZ);
          if (c.isCenter || c.isLead) {
            drawSwissVehicleLogoOnHull(ctx, Z, c, isX, 26, tr, camX, camZ);
          }
          continue;
        }
        // SBB / Caltrain Stadler KISS Lower White Hull Deck (Bi-Level!)
        Z.drawIsoTexturedBox(ctx, c.x, c.z, 10, c.lx, c.lz, 37, {
          topMat: "#f8fafc", wallUMat: isCaltrain ? "#f1f5f9" : "#f8fafc", wallVMat: c.isLead ? "#dc2626" : "#e2e8f0", shadow: false, strokeU: "#0f172a", strokeV: "#0f172a"
        }, camX, camZ);
        // Inter-Deck Stripe (Crimson Caltrain Waist Stripe OR SBB Slate Pinstripe)
        Z.drawIsoTexturedBox(ctx, c.x, c.z, 47, c.lx, c.lz, 5, {
          topMat: isCaltrain ? "#dc2626" : "#1e293b", wallUMat: isCaltrain ? "#dc2626" : "#e2e8f0", wallVMat: c.isLead ? "#b91c1c" : "#cbd5e1", shadow: false
        }, camX, camZ);
        // Upper White Deck + Aerodynamic Charcoal-Slate Roof (Lead cab nose wears Crimson Red!)
        Z.drawIsoTexturedBox(ctx, c.x, c.z, 52, c.lx, c.lz, 40, {
          topMat: isCaltrain ? "#991b1b" : "#334155", wallUMat: "#f8fafc", wallVMat: c.isLead ? "#dc2626" : "#cbd5e1", shadow: false, strokeU: "#0f172a", strokeV: "#0f172a"
        }, camX, camZ);
        // SBB Golden-Yellow 1st-Class Roof Stripe (Switzerland only)
        if (c.isLead && !isCaltrain) {
          Z.drawIsoTexturedBox(ctx, c.x + 4, c.z + 1, 86, c.lx - 8, c.lz - 2, 4, {
            topMat: "#facc15", wallUMat: "#facc15", wallVMat: "#eab308", shadow: false
          }, camX, camZ);
        }

        // TWO FULL DECKS OF AUTHENTIC SBB IC2000 BLACK-RIBBON PANORAMIC WINDOWS!
        drawVehicleWindowRow(ctx, Z, c, isX, 17, 39, 4, winCol, camX, camZ, true);
        drawVehicleWindowRow(ctx, Z, c, isX, 58, 80, 4, winCol, camX, camZ, true);

        // Iconic SBB Bright-Red Double Sliding Boarding Doors flanking each bi-level coach!
        drawVehicleDoors(ctx, Z, c, isX, [14, carLen - 29], "#dc2626", doorsOpen, 12, 45, camX, camZ);

        // Official Crimson-Box White Double-Arrow (<+>) SBB CFF FFS Logo (and ZVV S-Bahn badge on S16/IR36!)
        if (c.isCenter || c.isLead) {
          drawSwissVehicleLogoOnHull(ctx, Z, c, isX, 49, tr, camX, camZ);
        }

        // 1st / 2nd Class Marker ('1' yellow on lead car, '2' slate on standard coach)
        if (Z.drawCrispText) {
          const clPt = isX
            ? Z.projectIso(c.x + 38, c.z + c.lz + 1.1, 49, camX, camZ)
            : Z.projectIso(c.x - 1.1, c.z + 38, 49, camX, camZ);
          Z.drawCrispText(ctx, c.isLead ? "1" : "2", clPt.sx, clPt.sy + 2, {
            size: 9.0,
            align: "center",
            family: Z.FONT_MONO,
            color: c.isLead ? "#eab308" : "#0f172a",
            outline: "#ffffff",
            outlineWidth: 1.5
          });
        }

        // Iconic Swiss Triple Triangular Headlights on Lead SBB Cab Nose!
        if (c.isLead) {
          const nX = isX ? (tr.dir >= 0 ? c.x + c.lx + 1 : c.x - 1) : c.x + c.lx * 0.5;
          const nZ = isX ? c.z + c.lz * 0.5 : (tr.dir >= 0 ? c.z + c.lz + 1 : c.z - 1);
          const hBot = Z.projectIso(nX, nZ, 22, camX, camZ);
          const hTop = Z.projectIso(nX, nZ, 44, camX, camZ);
          ctx.save();
          ctx.fillStyle = "#fef9c3";
          ctx.strokeStyle = "#f59e0b";
          ctx.lineWidth = 1.0;
          for (const [hx, hy] of [[hBot.sx - 7, hBot.sy], [hBot.sx + 7, hBot.sy], [hTop.sx, hTop.sy]]) {
            ctx.beginPath(); ctx.arc(hx, hy, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          ctx.restore();
        }

        // Roof Pantograph on Center Car
        if (ci === 1) {
          const pB = Z.projectIso(c.x + c.lx * 0.5, c.z + c.lz * 0.5, bodyH + 2, camX, camZ);
          ctx.save();
          ctx.strokeStyle = "#dc2626";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(pB.sx, pB.sy);
          ctx.lineTo(pB.sx - 14, pB.sy - 18);
          ctx.lineTo(pB.sx, pB.sy - 34);
          ctx.stroke();
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(pB.sx - 18, pB.sy - 34);
          ctx.lineTo(pB.sx + 18, pB.sy - 34);
          ctx.stroke();
          ctx.restore();
        }
      }
      }
    } else {
      // --- 🚋 REAL 3D ARTICULATED SWISS TRAM (VBZ COBRA / FLEXITY + ZVV, BVB FLEXITY, BERNMOBIL COMBINO, TPG TANGO!) ---
      const carLen = 186;
      const carWid = 42;
      const bodyH = 78;
      labelAlt = 124;

      const tramH0 = typeof tr.heading === "number" ? tr.heading : isX ? (tr.dir >= 0 ? 0 : Math.PI) : (tr.dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
      const tramRear = sampleVehicleTrail(tr, 101, tramH0);
      const tramCurving =
        Boolean(Z.drawIsoOrientedBox3D) &&
        (Math.abs(Math.sin(tramH0 * 2)) > 0.045 || Math.abs(Math.sin(tramRear.h * 2)) > 0.045);

      if (tramCurving) {
        // True 360° Articulated 2-Module Tram Curve Bending along Sweeping Curved Tram Rails (Front Car + Ribbed Bellows + Rear Car!)
        const fMod = { cx: tr.x + Math.cos(tramH0) * 98, cz: tr.z + Math.sin(tramH0) * 98, h: tramH0, isFront: true, isBellows: false };
        const rMod = { cx: tramRear.x, cz: tramRear.z, h: tramRear.h, isFront: false, isBellows: false };
        const avgH = Math.atan2(Math.sin(fMod.h) + Math.sin(rMod.h), Math.cos(fMod.h) + Math.cos(rMod.h));
        const belMod = { cx: (fMod.cx + rMod.cx) * 0.5, cz: (fMod.cz + rMod.cz) * 0.5, h: avgH, isFront: false, isBellows: true };
        const parts = [fMod, belMod, rMod];
        parts.sort((a, b) => (Z.getIsoDepth ? Z.getIsoDepth(a.cx, a.cz) - Z.getIsoDepth(b.cx, b.cz) : a.cz - b.cz));
        for (const prt of parts) {
          if (prt.isBellows) {
            Z.drawIsoOrientedBox3D(ctx, prt.cx, prt.cz, 10, 22, carWid * 0.84, bodyH - 12, prt.h, {
              topCol: "#1e293b", frontCol: "#27272a", sideCol: "#27272a", rearCol: "#0f172a", darkCol: "#0f172a", shadow: true
            }, camX, camZ);
            continue;
          }
          Z.drawIsoOrientedBox3D(ctx, prt.cx, prt.cz, 0, carLen - 6, carWid - 6, 11, prt.h, {
            topCol: "#1e293b", frontCol: "#1e293b", sideCol: "#1e293b", rearCol: "#090d16", darkCol: "#090d16", shadow: true
          }, camX, camZ);
          Z.drawIsoOrientedBox3D(ctx, prt.cx, prt.cz, 11, carLen, carWid, 29, prt.h, {
            topCol: tr.livery, frontCol: tr.livery, sideCol: tr.livery, rearCol: tr.liveryDark, darkCol: tr.liveryDark, shadow: false
          }, camX, camZ);
          Z.drawIsoOrientedBox3D(ctx, prt.cx, prt.cz, 40, carLen, carWid, 38, prt.h, {
            topCol: "#e2e8f0", frontCol: winCol, sideCol: tr.upper || "#f8fafc", rearCol: "#cbd5e1", darkCol: "#cbd5e1", shadow: false
          }, camX, camZ);
          Z.drawIsoOrientedBox3D(ctx, prt.cx, prt.cz, bodyH, carLen - 56, carWid - 14, 6, prt.h, {
            topCol: "#cbd5e1", frontCol: tr.livery, sideCol: tr.livery, rearCol: tr.liveryDark, darkCol: tr.liveryDark, shadow: false
          }, camX, camZ);
          if (prt.isFront) {
            drawSwissVehicleLogoOnHull(ctx, Z, { x: prt.cx - 40, z: prt.cz - 20, lx: 80, lz: 40 }, true, 25, tr, camX, camZ);
            const nPt = Z.projectIso(prt.cx + Math.cos(prt.h) * (carLen * 0.5 + 2), prt.cz + Math.sin(prt.h) * (carLen * 0.5 + 2), 19, camX, camZ);
            ctx.save();
            ctx.fillStyle = "#fef08a";
            ctx.beginPath();
            ctx.arc(nPt.sx - 6, nPt.sy, 3.0, 0, Math.PI * 2);
            ctx.arc(nPt.sx + 6, nPt.sy, 3.0, 0, Math.PI * 2);
            ctx.fill();
            const pB = Z.projectIso(prt.cx, prt.cz, bodyH + 6, camX, camZ);
            ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(pB.sx, pB.sy); ctx.lineTo(pB.sx - 12, pB.sy - 20); ctx.lineTo(pB.sx, pB.sy - 36); ctx.stroke();
            ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3.2;
            ctx.beginPath(); ctx.moveTo(pB.sx - 16, pB.sy - 36); ctx.lineTo(pB.sx + 16, pB.sy - 36); ctx.stroke();
            ctx.restore();
          }
        }
      } else {
      const cars = isX
        ? [
            { x: tr.x + 8, z: tr.z - carWid * 0.5, lx: carLen, lz: carWid, isFront: tr.dir >= 0 },
            { x: tr.x - carLen - 8, z: tr.z - carWid * 0.5, lx: carLen, lz: carWid, isFront: tr.dir < 0 }
          ]
        : [
            { x: tr.x - carWid * 0.5, z: tr.z - carLen - 8, lx: carWid, lz: carLen, isFront: tr.dir < 0 },
            { x: tr.x - carWid * 0.5, z: tr.z + 8, lx: carWid, lz: carLen, isFront: tr.dir >= 0 }
          ];

      for (let ci = 0; ci < cars.length; ci++) {
        const c = cars[ci];
        if (ci === 1) {
          // Ribbed Dark Rubber Articulation Bellows Joining the Two Modules
          Z.drawIsoTexturedBox(
            ctx,
            isX ? tr.x - 10 : tr.x - carWid * 0.42,
            isX ? tr.z - carWid * 0.42 : tr.z - 10,
            10,
            isX ? 20 : carWid * 0.84,
            isX ? carWid * 0.84 : 20,
            bodyH - 12,
            { topMat: "#1e293b", wallUMat: "#27272a", wallVMat: "#0f172a", shadow: true },
            camX,
            camZ
          );
        }
        // Dark low-floor bogie skirt + ground shadow
        Z.drawIsoTexturedBox(ctx, c.x + 3, c.z + 3, 0, c.lx - 6, c.lz - 6, 11, {
          topMat: "#1e293b", wallUMat: "#1e293b", wallVMat: "#090d16", shadow: true
        }, camX, camZ);
        // Official Swiss Lower Livery Skirt (VBZ Cobalt Blue #005bbb, BVB Emerald Green, BERNMOBIL Red, TPG Orange!)
        Z.drawIsoTexturedBox(ctx, c.x, c.z, 11, c.lx, c.lz, 29, {
          topMat: tr.livery, wallUMat: tr.livery, wallVMat: tr.liveryDark, shadow: false, strokeU: "#090d16", strokeV: "#090d16"
        }, camX, camZ);
        // Crisp White Upper Window Cantrail & Modern Roof Cowling (with subtle agency roof trim!)
        Z.drawIsoTexturedBox(ctx, c.x, c.z, 40, c.lx, c.lz, 38, {
          topMat: "#e2e8f0", wallUMat: tr.upper, wallVMat: "#cbd5e1", shadow: false, strokeU: "#1e293b", strokeV: "#1e293b"
        }, camX, camZ);
        // Modern Low-Floor Roof Equipment Shroud
        const sh = isX
          ? { x: c.x + 28, z: c.z + 7, lx: carLen - 56, lz: carWid - 14 }
          : { x: c.x + 7, z: c.z + 28, lx: carWid - 14, lz: carLen - 56 };
        Z.drawIsoTexturedBox(ctx, sh.x, sh.z, bodyH, sh.lx, sh.lz, 6, {
          topMat: "#cbd5e1", wallUMat: tr.livery, wallVMat: tr.liveryDark, shadow: false
        }, camX, camZ);

        // Sleek Flush Dark-Graphite Panoramic Window Ribbon (authentic Cobra / Flexity / Tango styling!)
        drawVehicleWindowRow(ctx, Z, c, isX, 44, 72, 4, winCol, camX, camZ, true);

        // Low-Floor Double Boarding Doors (glow emerald green when stopped at a Haltestelle!)
        drawVehicleDoors(ctx, Z, c, isX, [24, carLen - 40], tr.liveryDark || "#0f172a", doorsOpen, 13, 70, camX, camZ);

        // Authentic Diagonal White VBZ Accent Stripe on Zürich Trams + Official Painted Company & Network Logos!
        if (tr.agency === "VBZ" || tr.agency === "VBG") {
          const dA = isX ? Z.projectIso(c.x + 12, c.z + c.lz + 0.9, 13, camX, camZ) : Z.projectIso(c.x - 0.9, c.z + 12, 13, camX, camZ);
          const dB = isX ? Z.projectIso(c.x + 24, c.z + c.lz + 0.9, 39, camX, camZ) : Z.projectIso(c.x - 0.9, c.z + 24, 39, camX, camZ);
          ctx.save();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(dA.sx, dA.sy); ctx.lineTo(dB.sx, dB.sy); ctx.stroke();
          ctx.restore();
        }
        drawSwissVehicleLogoOnHull(ctx, Z, c, isX, 25, tr, camX, camZ);

        // Front Cab Headlights & Glowing Amber LED Line-Number Display on Lead Module!
        if (c.isFront) {
          const nX = isX ? (tr.dir >= 0 ? c.x + c.lx + 1 : c.x - 1) : c.x + c.lx * 0.5;
          const nZ = isX ? c.z + c.lz * 0.5 : (tr.dir >= 0 ? c.z + c.lz + 1 : c.z - 1);
          const hlPt = Z.projectIso(nX, nZ, 19, camX, camZ);
          const ledPt = Z.projectIso(nX, nZ, 73, camX, camZ);
          ctx.save();
          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.arc(hlPt.sx - 7, hlPt.sy, 3.0, 0, Math.PI * 2);
          ctx.arc(hlPt.sx + 7, hlPt.sy, 3.0, 0, Math.PI * 2);
          ctx.fill();
          if (tr.lineNum && Z.drawCrispText) {
            ctx.fillStyle = tr.zvvBadge || "#090d16";
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 1.0;
            ctx.fillRect(ledPt.sx - 11, ledPt.sy - 6, 22, 11);
            ctx.strokeRect(ledPt.sx - 11, ledPt.sy - 6, 22, 11);
            Z.drawCrispText(ctx, tr.lineNum, ledPt.sx, ledPt.sy + 2.5, {
              size: 8.0,
              align: "center",
              family: Z.FONT_MONO,
              color: "#ffffff",
              outline: null
            });
          }
          ctx.restore();
        }

        // Tall Overhead Catenary Pantograph on Lead Car
        if (ci === 0) {
          const pB = Z.projectIso(c.x + c.lx * 0.5, c.z + c.lz * 0.5, bodyH + 6, camX, camZ);
          ctx.save();
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(pB.sx, pB.sy);
          ctx.lineTo(pB.sx - 14, pB.sy - 20);
          ctx.lineTo(pB.sx, pB.sy - 36);
          ctx.stroke();
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(pB.sx - 16, pB.sy - 36);
          ctx.lineTo(pB.sx + 16, pB.sy - 36);
          ctx.stroke();
          ctx.restore();
        }
      }
      }
    }

    // Floating Vehicle Badge & Localized [E] Prompt:
    // - SBB Trains NEVER show street [E] board/hop-off!
    // - Street Trams & Buses ONLY show yellow [E] BOARD when STOPPED AT A PROPER HALTESTELLE STATION (isVehicleAtStationStop(tr))!
    if (Z.drawRoundedBox && Z.drawCrispText) {
      const canBoardNow = isVehicleAtStationStop(tr);
      const canShowYellowBoard = Boolean(isNearPlayer && canBoardNow && !isRiding);
      const lblPt = Z.projectIso(tr.x, tr.z, labelAlt + (canShowYellowBoard ? Math.sin(time * 0.01) * 4 : 0), camX, camZ);
      const locFn = Z.locText || ((o) => (o && o.en) || "");
      const icon =
        kind === "train" ? "🚆" : kind === "bus" ? "🚌" : kind === "car" ? (tr.subKind === "taxi" ? "🚕" : "🚗") : kind === "ebike" ? "🚲" : "🚋";
      const stopTag = tr.blockedByPerson
        ? locFn({ en: " • 🛑 YIELDING", de: " • 🛑 HALT", zh: " • 🛑 礼让行人" })
        : tr.blockedByVehicle
        ? " • 🛑"
        : doorsOpen && kind !== "train"
        ? locFn({ en: " • 🟢 AT STOP", de: " • 🟢 HALTESTELLE", zh: " • 🟢 停站中" })
        : "";
      let txt;
      if (kind === "train") {
        if (isShUndergroundRide) {
          txt = locFn({
            en: `🚇 UNDERGROUND (-18m) • ${tr.name} • [SPACE] ARRIVE`,
            de: `🚇 U-BAHN-TUNNEL (-18m) • ${tr.name} • [LEERTASTE] ANKUNFT`,
            zh: `🚇 地下隧道 (-18m) • ${tr.name} • [空格] 抵达车站`
          });
        } else if (isShElevated && isRiding) {
          txt = locFn({
            en: `🌉 ELEVATED (+14m) • ${tr.name} • [SPACE] ARRIVE`,
            de: `🌉 HOCHBAHN (+14m) • ${tr.name} • [LEERTASTE] ANKUNFT`,
            zh: `🌉 高架轨交 (+14m) • ${tr.name} • [空格] 抵达车站`
          });
        } else {
          txt = isRiding
            ? locFn({ en: `🚆 ${tr.name} • [SPACE] STATION ARRIVAL`, de: `🚆 ${tr.name} • [LEERTASTE] BAHNHOF`, zh: `🚆 ${tr.name} • [空格] 抵达车站` })
            : `🚆 ${tr.name}${stopTag}`;
        }
      } else if (isRiding) {
        txt = locFn({ en: `${icon} ${tr.name} • [E] HOP OFF`, de: `${icon} ${tr.name} • [E] AUSSTEIGEN`, zh: `${icon} ${tr.name} • [E] 立即下车` });
      } else if (canShowYellowBoard) {
        txt = locFn({ en: `${icon} [E] BOARD ${tr.name}`, de: `${icon} [E] EINSTEIGEN ${tr.name}`, zh: `${icon} [E] 站台乘车 ${tr.name}` });
      } else {
        txt = `${icon} ${tr.name}${stopTag}`;
      }
      const bw = Math.max(118, txt.length * 7.6 + 22);
      Z.drawRoundedBox(
        ctx,
        lblPt.sx - bw * 0.5,
        lblPt.sy - 14,
        bw,
        24,
        7,
        isRiding ? "#15803d" : canShowYellowBoard ? "#facc15" : tr.blockedByPerson ? "#b91c1c" : doorsOpen && kind !== "train" ? "#047857" : tr.zvvBadge || tr.livery || "#005bbb",
        "#ffffff",
        canShowYellowBoard || isRiding ? 2.2 : 1.4
      );
      Z.drawCrispText(ctx, txt, lblPt.sx, lblPt.sy + 2, {
        size: 11.2,
        align: "center",
        color: canShowYellowBoard ? "#090d16" : kind === "bus" && (tr.livery === "#eab308" || tr.livery === "#facc15") && !isRiding && !tr.blockedByPerson && !doorsOpen ? "#090d16" : "#ffffff",
        outline: null
      });
    }
    ctx.restore();
  }

  // --- BESPOKE 45° ISOMETRIC OPEN-WORLD RENDERER FOR ALL 10 SPECIAL ARENAS (Fighter Jet, Tank Battle, PvZ Lawn, Nuclear, Bunker, Ski, Paraglide, Hallenbad, Prime 18F/35F) ---
  function drawSpecialArenaOpenWorldGround(ctx, zones, camX, camZ, time) {
    const Z = window.ZCR;
    if (!Z || !Z.projectIso || !ACTIVE_WORLD || !ACTIVE_WORLD.arenaCfg) return;
    const ac = ACTIVE_WORLD.arenaCfg;
    const zone = zones && zones[ac.zoneId];
    const kind = ac.kind;
    const W = ac.width;
    const camZoom = Z.getCameraZoom ? Z.getCameraZoom() : 1.0;
    const padScreenX = camZoom < 0.99 ? Math.ceil(640 * (1 / camZoom - 1)) + 220 : 120;
    const padScreenY = camZoom < 0.99 ? Math.ceil(360 * (1 / camZoom - 1)) + 220 : 120;

    ctx.fillStyle = ac.bg || "#2e5430";
    ctx.fillRect(-padScreenX, -padScreenY, 1280 + padScreenX * 2, 720 + padScreenY * 2);

    const drawQuad = (wx, wz, lx, lz, wy, color, strokeCol = null, lw = 1.2) => {
      const p0 = Z.projectIso(wx, wz, wy, camX, camZ);
      const p1 = Z.projectIso(wx + lx, wz, wy, camX, camZ);
      const p2 = Z.projectIso(wx + lx, wz + lz, wy, camX, camZ);
      const p3 = Z.projectIso(wx, wz + lz, wy, camX, camZ);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.lineTo(p3.sx, p3.sy);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      if (strokeCol) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = lw;
        ctx.stroke();
      }
      ctx.restore();
    };
    const drawLine = (x1, z1, x2, z2, wy, color, width, dash = null) => {
      const pA = Z.projectIso(x1, z1, wy, camX, camZ);
      const pB = Z.projectIso(x2, z2, wy, camX, camZ);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(pA.sx, pA.sy);
      ctx.lineTo(pB.sx, pB.sy);
      ctx.stroke();
      ctx.restore();
    };
    const drawIsoLabel = (wx, wz, wy, txt, size = 14, color = "#fde047") => {
      const pt = Z.projectIso(wx, wz, wy, camX, camZ);
      if (pt.sx < -420 || pt.sx > 1700 || pt.sy < -260 || pt.sy > 980) return;
      if (Z.drawCrispText) {
        Z.drawCrispText(ctx, txt, pt.sx, pt.sy, { size, align: "center", color, outline: "#090d16", outlineWidth: 3 });
      }
    };

    const tSec = (time || 0) * 0.001;
    const minVisX = Math.max(-400, camX - 1800);
    const maxVisX = Math.min(W + 500, camX + 1800);

    if (kind === "air_base") {
      // SECTOR 1 (0..2200): Meiringen Military Airfield Valley & RWY 10/28
      if (minVisX < 2350) {
        drawQuad(-380, -420, 2600, 1700, 0, "#47753c");
        // Concrete North Hangar Apron & SBB/Rega Platform
        drawQuad(-60, 150, 2240, 200, 1, "#94a3b8", "#64748b", 1.5);
        // Main Military Asphalt Runway RWY 10/28
        drawQuad(-40, 350, 2240, 390, 2, "#334155", "#cbd5e1", 2);
        // Parallel Yellow Taxiway Edge Lines
        drawLine(0, 366, 2190, 366, 3, "#facc15", 2.6);
        drawLine(0, 724, 2190, 724, 3, "#facc15", 2.6);
        // White Centerline Runway Dashes
        drawLine(640, 545, 2180, 545, 3, "#f8fafc", 4.5, [48, 34]);
        // Piano-Key Runway Threshold Stripes at x = 660
        for (let k = 0; k < 7; k++) {
          drawQuad(660, 386 + k * 46, 95, 24, 3, "#f8fafc");
        }
        // Bright Yellow/Black JET LAUNCH Bar at x = 620
        drawQuad(606, 352, 26, 386, 3, "#facc15", "#090d16", 1.6);
        drawIsoLabel(592, 545, 6, "✈ JET LAUNCH • RWY 10", 14, "#fde047");
        drawIsoLabel(1260, 545, 4, "MEIRINGEN AIR BASE • RWY 10 / 28", 15, "#e2e8f0");
        // Helipad H marking for Rega 1414 stop at x = 430
        const hp = Z.projectIso(430, 442, 4, camX, camZ);
        ctx.save();
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(hp.sx, hp.sy, 44, 22, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        drawIsoLabel(430, 446, 5, "H", 16, "#fef08a");
      }
      // SECTOR 2 (2200..4500): Sparkling Turquoise Brienzersee Glacial Lake
      if (maxVisX > 2100 && minVisX < 4620) {
        drawQuad(2180, -420, 2340, 1700, -4, "#0e7490");
        drawQuad(2220, -280, 2260, 1420, -3, "#0891b2");
        // Pebble alpine shoreline bands at east & west ends of Brienzersee
        drawQuad(2175, -360, 46, 1600, 0, "#cbd5e1");
        drawQuad(4485, -360, 46, 1600, 0, "#cbd5e1");
        // Shimmering turquoise wave streaks
        for (let wx = 2280; wx <= 4420; wx += 180) {
          if (wx < minVisX - 200 || wx > maxVisX + 200) continue;
          for (let wz = 140; wz <= 920; wz += 130) {
            const drift = Math.sin(tSec * 2.2 + wx * 0.01 + wz * 0.02) * 26;
            drawLine(wx + drift, wz, wx + 86 + drift, wz, -2, "rgba(186, 230, 253, 0.55)", 2.2);
          }
        }
        drawIsoLabel(3350, 540, 4, "🌊 SECTOR 2 • BRIENZERSEE GLACIAL LAKE", 16, "#bae6fd");
      }
      // SECTOR 3 (4500..6800): High-Altitude Bernese Glacier Snowfield
      if (maxVisX > 4400) {
        drawQuad(4500, -420, 2720, 1700, 0, "#dbeafe");
        drawQuad(4540, 180, 2600, 740, 1, "#f1f5f9");
        // Dramatic turquoise glacial ice crevasses
        for (let gx = 4680; gx <= 6640; gx += 260) {
          if (gx < minVisX - 240 || gx > maxVisX + 240) continue;
          drawLine(gx, 260, gx + 140, 460, 2, "#38bdf8", 3.5);
          drawLine(gx + 55, 580, gx + 200, 790, 2, "#0ea5e9", 3.2);
        }
        drawIsoLabel(5680, 540, 4, "🏔️ SECTOR 3 • BERNESE HIGH-ALPS GLACIER", 16, "#0369a1");
      }
    } else if (kind === "nuclear_plant") {
      // Aargau Rhine Valley Meadow + Concrete Nuclear Complex + Rhine Cooling Canal
      drawQuad(-340, -340, W + 720, 720, 0, "#4b7740");
      drawQuad(-60, 356, W + 160, 368, 1, "#64748b", "#334155", 2);
      // Expansion concrete grid joints
      for (let gx = 0; gx <= W; gx += 180) {
        drawLine(gx, 358, gx, 722, 2, "rgba(15, 23, 42, 0.28)", 1.2);
      }
      // Yellow/black nuclear safety perimeter borders
      drawLine(0, 384, W, 384, 3, "#facc15", 4, [24, 18]);
      drawLine(0, 710, W, 710, 3, "#facc15", 4, [24, 18]);
      // Armored Swiss Panzer 87 Depot Pad
      const dX = (zone && zone.tankDepotX) || 600;
      drawQuad(dX - 90, 450, 180, 175, 2, "#475569", "#facc15", 2.4);
      drawIsoLabel(dX, 646, 4, "🛡️ PANZER 87 DEPOT", 13, "#fde047");
      // Flowing Rhine Cooling Canal on South Bank (z >= 724)
      drawQuad(-340, 724, W + 720, 520, -4, "#0369a1");
      drawQuad(-340, 724, W + 720, 22, 0, "#94a3b8");
      for (let rx = 80; rx < W; rx += 220) {
        const sh = Math.sin(tSec * 2 + rx * 0.01) * 18;
        drawLine(rx + sh, 790, rx + 95 + sh, 790, -2, "rgba(125, 211, 252, 0.55)", 2.2);
      }
    } else if (kind === "swiss_bunker") {
      // Deep Carved Gotthard Granite Cavern + Illuminated Concrete Tactical Floor
      drawQuad(-320, -340, W + 680, 1520, 0, "#1e2430");
      drawQuad(-80, 160, W + 180, 230, 0, "#2f3848");
      drawQuad(-60, 384, W + 140, 326, 1, "#475569", "#1e293b", 2);
      // Heavy Industrial Tactical Floor Plates + Hazard Edge Stripes
      for (let bx = 0; bx <= W; bx += 160) {
        drawLine(bx, 386, bx, 708, 2, "rgba(15, 23, 42, 0.35)", 1.3);
      }
      drawLine(0, 400, W, 400, 3, "#f59e0b", 3.5, [22, 16]);
      drawLine(0, 694, W, 694, 3, "#f59e0b", 3.5, [22, 16]);
      drawLine(0, 548, W, 548, 2, "rgba(250, 204, 21, 0.38)", 2.4, [34, 24]);
      drawIsoLabel(540, 548, 4, "CHAMBER I • RÉDUIT ENTRY", 13, "#fde68a");
      drawIsoLabel(1420, 548, 4, "CHAMBER II • ARMORY GALLERY", 13, "#fde68a");
      drawIsoLabel(2340, 548, 4, "CHAMBER III • GOTTHARD CORE", 13, "#fca5a5");
      // Steel floor tracks under each armored blast door
      if (zone && Array.isArray(zone.bunkerGates)) {
        for (const gt of zone.bunkerGates) {
          drawQuad(gt.x - 16, 384, 32, 326, 2, "#1e293b", "#f59e0b", 2);
        }
      }
    } else if (kind === "tank_battle") {
      // Thun Bernese Foothills Meadow + Armored Proving Ground Grid
      drawQuad(-360, -360, W + 760, 1600, 0, "#4b733e");
      // Eagle Command HQ Concrete Terrace (0..560)
      drawQuad(-40, 360, 610, 370, 1, "#64748b", "#cbd5e1", 2);
      // Main Battle City Tactical Armored Arena (570..3600)
      drawQuad(570, 368, W - 530, 360, 1, "#52524c", "#a8a29e", 2);
      for (let gx = 600; gx <= W; gx += 160) {
        drawLine(gx, 370, gx, 726, 2, "rgba(255,255,255,0.12)", 1.2);
      }
      for (let gz = 440; gz <= 680; gz += 80) {
        drawLine(572, gz, W, gz, 2, "rgba(255,255,255,0.10)", 1.2);
      }
      // Yellow BATTLE LINE • AUTO-DEPLOY TANK Stripe at x = 585
      const bLine = ((zone && zone.tankDepotX) || 460) + 125;
      drawQuad(bLine - 8, 368, 16, 360, 3, "#facc15", "#090d16", 1.5);
      drawIsoLabel(bLine + 16, 548, 5, "🛡️ BATTLE LINE • PANZER 87 DEPLOY", 14, "#fde047");
    } else if (kind === "zombie_lawn") {
      // Zürich Botanical Garden Meadow + Stone Patio + Checkered 5-Lane Emerald Lawn + Twilight Crypt
      drawQuad(-340, -340, W + 720, 1560, 0, "#3b6634");
      // West Swiss Chalet Flagstone Patio (0..440)
      drawQuad(-40, 370, 480, 354, 1, "#cbd5e1", "#94a3b8", 2);
      // Iconic Checkered 5-Lane Botanical Defense Lawn (440..2640, z=416..696)
      drawQuad(432, 408, 2216, 296, 1, "#e2e8f0");
      const laneH = 56;
      const colW = 220;
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 10; col++) {
          const lx = 440 + col * colW;
          if (lx + colW < minVisX || lx > maxVisX) continue;
          const isLight = (row + col) % 2 === 0;
          drawQuad(lx, 416 + row * laneH, colW, laneH, 2, isLight ? "#22c55e" : "#16a34a");
        }
      }
      // East Twilight Graveyard Moor (2640..3200)
      drawQuad(2648, 340, 620, 420, 1, "#334155", "#1e293b", 2);
      drawQuad(2660, 420, 540, 270, 2, "#3f4c5e");
      drawIsoLabel(2920, 550, 4, "⚰️ ZOMBIE CRYPT MOOR", 14, "#c084fc");
    } else if (kind === "ski_peak") {
      // Sunlit Mount Titlis Glacier Snowfields + Corduroy Ski Piste
      drawQuad(-340, -340, W + 720, 1560, 0, "#dbeafe");
      drawQuad(-60, 360, W + 140, 370, 1, "#f8fafc", "#93c5fd", 2);
      // Groomed corduroy snow tracks
      for (let sz = 408; sz <= 688; sz += 48) {
        drawLine(0, sz, W, sz, 2, "rgba(147, 197, 253, 0.55)", 2, [40, 24]);
      }
      // Warm timber chalet terrace around Summit Hütte (x=640)
      drawQuad(520, 348, 240, 74, 2, "#92400e", "#78350f", 1.5);
      // 3D Ski Ramp ground markers
      if (zone && Array.isArray(zone.skiRamps)) {
        for (const rmp of zone.skiRamps) {
          drawQuad(rmp.x - 38, rmp.z - 22, 76, 44, 3, "#38bdf8", "#0284c7", 2);
          drawIsoLabel(rmp.x, rmp.z - 32, 6, "⛷️ JUMP", 12, "#0369a1");
        }
      }
    } else if (kind === "paraglide") {
      // Emerald Grindelwald Launch Plateau (0..740) -> Steep Cliff Escarpment -> Sparkling Alpine Valley (740..2450)
      const cliffX = (zone && zone.cliffLaunchX) || 740;
      // Vast turquoise alpine valley & Bachalpsee far below (x >= cliffX)
      drawQuad(cliffX - 10, -440, W - cliffX + 600, 1740, -48, "#0284c7");
      drawQuad(cliffX + 60, 160, W - cliffX + 260, 820, -44, "#0ea5e9");
      // Shimmering alpine lake & drifting sunlit valley clouds
      for (let vx = cliffX + 140; vx < W; vx += 260) {
        const drift = Math.sin(tSec * 1.4 + vx * 0.01) * 30;
        drawQuad(vx + drift, 240 + ((vx * 3) % 340), 140, 48, -28, "rgba(255,255,255,0.34)");
      }
      // Steep Shadowed 3D Cliff Wall Drop-off at x = cliffX
      drawQuad(cliffX - 8, -320, 56, 1480, -18, "#475569", "#1e293b", 2);
      // High Grindelwald Launch Meadow Plateau (0..cliffX)
      drawQuad(-340, -340, cliffX + 340, 1520, 0, "#4d7c3f");
      drawQuad(-40, 360, cliffX + 38, 370, 1, "#65a34e", "#3f6212", 1.5);
      // Gravel launch run-up chevrons
      drawQuad(120, 480, cliffX - 132, 130, 2, "#a8a29e");
      drawLine(cliffX - 10, 370, cliffX - 10, 720, 3, "#facc15", 4, [18, 12]);
      drawIsoLabel(cliffX - 90, 545, 5, "🪂 PARAGLIDE LAUNCH ([P])", 13, "#fde047");
    } else if (kind === "hallenbad") {
      // Sunlit Hallenbad Oerlikon Aquatic Center: Ceramic Deck (z=360..492) + 50m Olympic Pool (z=492..710)
      drawQuad(-280, -280, W + 600, 1440, 0, "#cbd5e1");
      // Warm Ivory Non-Slip Ceramic Pool Deck (z=356..492)
      drawQuad(-40, 356, W + 100, 136, 2, "#f1f5f9", "#94a3b8", 1.8);
      for (let tx = 0; tx <= W; tx += 120) {
        drawLine(tx, 358, tx, 490, 3, "rgba(148, 163, 184, 0.35)", 1);
      }
      // Stepped Pool Coping Edge
      drawQuad(-40, 486, W + 100, 12, 3, "#e2e8f0", "#64748b", 1.2);
      // Deep Sparkling Cyan 50m Olympic Pool Basin (z=492..712)
      drawQuad(-40, 492, W + 100, 224, -6, "#06b6d4", "#0284c7", 2);
      drawQuad(-30, 502, W + 80, 204, -5, "#0891b2");
      // Animated bright water caustic shimmer lines + 4 Competition Floating Lane Ropes
      const laneZs = [536, 580, 624, 668];
      for (let li = 0; li < laneZs.length; li++) {
        const lz = laneZs[li];
        drawLine(20, lz, W - 20, lz, -2, li % 2 === 0 ? "#ef4444" : "#facc15", 3.2, [18, 12]);
        drawLine(20, lz + 2, W - 20, lz + 2, -2, "#ffffff", 1.6, [12, 18]);
      }
      for (let sx = 90; sx < W; sx += 220) {
        const wv = Math.sin(tSec * 2.6 + sx * 0.015) * 20;
        drawLine(sx + wv, 558, sx + 82 + wv, 558, -3, "rgba(224, 242, 254, 0.52)", 2);
        drawLine(sx - wv, 646, sx + 74 - wv, 646, -3, "rgba(224, 242, 254, 0.45)", 2);
      }
      // Starting Blocks along Pool Edge (z=484)
      for (let bx = 240; bx <= W - 200; bx += 380) {
        drawQuad(bx - 16, 470, 32, 22, 5, "#ffffff", "#0284c7", 1.5);
      }
      drawIsoLabel(1420, 600, 0, "🏊 HALLENBAD OERLIKON • 50M OLYMPIC POOL", 15, "#e0f2fe");
    } else if (kind === "prime_cyber" || kind === "prime_clouds") {
      // High-Altitude Zürich Skyline & Lake Zürich far below (wy = -110)!
      const isCyber = kind === "prime_cyber";
      drawQuad(-420, -440, W + 920, 1740, -110, isCyber ? "#0b132b" : "#1e3a5f");
      // Sparkling Lake Zürich far below south horizon
      drawQuad(-420, 640, W + 920, 680, -108, isCyber ? "#0e3b5c" : "#0284c7");
      // Distant miniature city block glow lights below
      for (let cx = -120; cx <= W + 220; cx += 210) {
        drawQuad(cx, -120, 130, 110, -102, isCyber ? "rgba(34, 211, 238, 0.16)" : "rgba(253, 224, 71, 0.16)");
        drawQuad(cx + 60, 140, 120, 100, -102, isCyber ? "rgba(56, 189, 248, 0.14)" : "rgba(248, 250, 252, 0.16)");
      }
      // Elevated Skyscraper Observation Deck (z=384..708)
      drawQuad(-40, 384, W + 80, 324, 0, isCyber ? "#0f172a" : "#f5f0e6", isCyber ? "#22d3ee" : "#d97706", 2.8);
      if (isCyber) {
        for (let gx = 0; gx <= W; gx += 120) {
          drawLine(gx, 386, gx, 706, 1, "rgba(34, 211, 238, 0.28)", 1.3);
        }
        for (let gz = 436; gz <= 676; gz += 60) {
          drawLine(0, gz, W, gz, 1, "rgba(34, 211, 238, 0.24)", 1.3);
        }
        drawIsoLabel(W * 0.5, 548, 3, "⚡ PRIME TOWER 18F • CYBER DECK", 15, "#67e8f9");
      } else {
        // Warm marble tile inlay + wood deck strip for Clouds Top Café 35F
        for (let gx = 0; gx <= W; gx += 140) {
          drawLine(gx, 386, gx, 706, 1, "rgba(180, 83, 9, 0.20)", 1.2);
        }
        drawQuad(340, 446, W - 680, 190, 1, "#efe3cc", "#d97706", 1.5);
        drawIsoLabel(W * 0.5, 548, 3, "☁️ PRIME TOWER 35F • CLOUDS TOP CAFÉ", 15, "#b45309");
      }
    }
  }

  function pushSpecialArenaOpenWorldRenderables(renderables, ctx, zones, gameEnv, camX, camZ, time, nearDoor, nearTransit) {
    const Z = window.ZCR;
    if (!Z || !ACTIVE_WORLD || !ACTIVE_WORLD.arenaCfg) return;
    const ac = ACTIVE_WORLD.arenaCfg;
    const zone = zones && zones[ac.zoneId];
    if (!zone) return;
    const kind = ac.kind;
    const W = ac.width;
    const wallZ = ac.wallZ || 396;
    const isNight = Boolean(gameEnv && gameEnv.timePhase === "night");
    const p = gameEnv && gameEnv.player;
    const loc = Z.locText || ((o) => (typeof o === "string" ? o : (o && o.en) || ""));

    const pushBox = (wx, wz, wy, lx, lz, h, opts) => {
      if (Math.abs(wx + lx * 0.5 - camX) > 1950) return;
      renderables.push({
        wx: wx + lx * 0.5,
        wz: wz + lz * 0.5,
        z: wz + lz * 0.5,
        nativeIso: true,
        draw: () => Z.drawIsoTexturedBox(ctx, wx, wz, wy, lx, lz, h, opts, camX, camZ)
      });
    };
    const pushPeak = (wx, wz, bw, bd, ph, style) => {
      if (Math.abs(wx - camX) > 2200 || !Z.drawIsoMountainPeak3D) return;
      renderables.push({
        wx,
        wz,
        z: wz,
        nativeIso: true,
        draw: () => Z.drawIsoMountainPeak3D(ctx, wx, wz, bw, bd, ph, { style, isNight }, camX, camZ, time)
      });
    };
    const pushTree = (wx, wz, tk = "pine") => {
      if (Math.abs(wx - camX) > 1750 || !Z.drawIsoTree3D) return;
      renderables.push({
        wx,
        wz,
        z: wz,
        nativeIso: true,
        draw: () => Z.drawIsoTree3D(ctx, wx, wz, tk, camX, camZ, time)
      });
    };

    // 1. BESPOKE 3D ARENA LANDMARKS & ENVIRONMENT SCENERY
    if (kind === "air_base") {
      // Swiss Mountain Cavern Hangar + ATC Tower + 2 Parked Swiss Air Force Jets
      if (Z.drawIsoAirportHangar3D) {
        renderables.push({
          wx: 340, wz: 225, z: 225, nativeIso: true,
          draw: () => Z.drawIsoAirportHangar3D(ctx, 340, 225, { w: 340, d: 148, h: 112, accentColor: "#dc2626", label: "MEIRINGEN KAVERNE • F/A-18" }, camX, camZ, time)
        });
        renderables.push({
          wx: 1380, wz: 210, z: 210, nativeIso: true,
          draw: () => Z.drawIsoAirportHangar3D(ctx, 1380, 210, { w: 300, d: 140, h: 102, accentColor: "#dc2626", label: "FLIEGERSTAFFEL 11 • CH" }, camX, camZ, time)
        });
      }
      // Control Tower
      pushBox(820, 175, 0, 74, 74, 152, { topMat: "#e2e8f0", wallUMat: "#cbd5e1", wallVMat: "#94a3b8", shadow: true });
      pushBox(804, 159, 152, 106, 106, 38, { topMat: "#1e293b", wallUMat: "#0284c7", wallVMat: "#0369a1", shadow: false });
      if (Z.drawIsoParkedAirliner3D) {
        renderables.push({
          wx: 1020, wz: 274, z: 274, nativeIso: true,
          draw: () => Z.drawIsoParkedAirliner3D(ctx, 1020, 274, { country: "CH", facing: 1, scale: 0.72 }, camX, camZ, time)
        });
        renderables.push({
          wx: 1740, wz: 274, z: 274, nativeIso: true,
          draw: () => Z.drawIsoParkedAirliner3D(ctx, 1740, 274, { country: "CH", facing: -1, scale: 0.72 }, camX, camZ, time)
        });
      }
      // Towering Bernese Alps flanking north & south across all 3 sectors!
      for (let mx = 160; mx <= 6650; mx += 640) {
        const st = mx >= 4500 ? "matterhorn" : mx >= 2200 ? "jungfrau" : "pilatus";
        pushPeak(mx, -80, 440, 260, mx >= 4500 ? 310 : 250, st);
        if (mx < 2100 || mx > 4550) {
          pushPeak(mx + 260, 1040, 400, 240, mx >= 4500 ? 270 : 210, "alpine");
        }
      }
      // Alpine pines along Sector 1 meadow flanks
      for (let tx = 110; tx <= 2120; tx += 280) {
        pushTree(tx, 96, "pine");
        pushTree(tx + 90, 815, "pine");
      }
      // Scenic Lake Boats on Brienzersee (Sector 2)
      if (Z.drawIsoSwissLakePierAndBoat3D) {
        for (const bx of [2680, 3420, 4120]) {
          if (Math.abs(bx - camX) > 1800) continue;
          renderables.push({
            wx: bx, wz: 860, z: 860, nativeIso: true,
            draw: () => Z.drawIsoSwissLakePierAndBoat3D(ctx, null, null, bx, 860, { country: "CH" }, camX, camZ, time)
          });
        }
      }
    } else if (kind === "nuclear_plant") {
      // Twin Monumental 3D Hyperbolic Cooling Towers + Reactor Containment Dome!
      const drawCoolingTower = (tx, tz) => {
        if (Math.abs(tx - camX) > 1900) return;
        renderables.push({
          wx: tx, wz: tz, z: tz, nativeIso: true,
          draw: () => {
            const base = Z.projectIso(tx, tz, 0, camX, camZ);
            const waist = Z.projectIso(tx, tz, 118, camX, camZ);
            const top = Z.projectIso(tx, tz, 210, camX, camZ);
            ctx.save();
            ctx.fillStyle = "#cbd5e1";
            ctx.strokeStyle = "#334155";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(base.sx - 86, base.sy);
            ctx.quadraticCurveTo(waist.sx - 48, waist.sy, top.sx - 64, top.sy);
            ctx.lineTo(top.sx + 64, top.sy);
            ctx.quadraticCurveTo(waist.sx + 48, waist.sy, base.sx + 86, base.sy);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            // Red-white aviation warning bands
            ctx.fillStyle = "#dc2626";
            ctx.fillRect(top.sx - 61, top.sy + 8, 122, 12);
            // Rim ellipse
            ctx.beginPath();
            ctx.ellipse(top.sx, top.sy, 64, 18, 0, 0, Math.PI * 2);
            ctx.fillStyle = "#475569";
            ctx.fill();
            ctx.stroke();
            // Animated rising white steam puffs
            const tSec = (time || 0) * 0.001;
            for (let s = 0; s < 3; s++) {
              const pAge = (tSec * 0.45 + s * 0.33) % 1;
              ctx.globalAlpha = (1 - pAge) * 0.55;
              ctx.fillStyle = "#f8fafc";
              ctx.beginPath();
              ctx.arc(top.sx + Math.sin(tSec + s * 2) * 16 + pAge * 36, top.sy - 18 - pAge * 95, 24 + pAge * 28, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        });
      };
      drawCoolingTower(1040, 210);
      drawCoolingTower(2160, 210);
      // Central Reactor Containment Hall + Dome
      pushBox(1450, 170, 0, 320, 165, 118, { topMat: "#e2e8f0", wallUMat: "#cbd5e1", wallVMat: "#94a3b8", shadow: true });
      // Interactive 3D Reactor Control Consoles!
      const nucOp = gameEnv && gameEnv.story && gameEnv.story.specialOps && gameEnv.story.specialOps.nuclear;
      for (const con of zone.nuclearConsoles || []) {
        const secured = Boolean(nucOp && (nucOp.completed || (nucOp.consolesSecured && nucOp.consolesSecured.has(con.id))));
        renderables.push({
          wx: con.x, wz: wallZ + 12, z: wallZ + 12, nativeIso: true,
          draw: () => {
            Z.drawIsoTexturedBox(ctx, con.x - 28, wallZ - 16, 0, 56, 36, 56, {
              topMat: secured ? "#22c55e" : "#f59e0b",
              wallUMat: "#334155",
              wallVMat: "#1e293b",
              shadow: true
            }, camX, camZ);
            const pt = Z.projectIso(con.x, wallZ, 84, camX, camZ);
            if (Z.drawCrispText) {
              Z.drawCrispText(ctx, secured ? `✅ ${con.label}` : `☢️ [E] ${con.label}`, pt.sx, pt.sy, {
                size: 12, align: "center", color: secured ? "#4ade80" : "#fde047", outline: "#090d16", outlineWidth: 3
              });
            }
          }
        });
      }
      for (let tx = 140; tx <= W - 120; tx += 360) pushTree(tx, 90, "pine");
    } else if (kind === "swiss_bunker") {
      // Monumental Carved Granite North Fortress Wall + Reinforced Arch Ribs
      for (let bx = 0; bx < W; bx += 480) {
        pushBox(bx, 180, 0, 480, 200, 168, { topMat: "#334155", wallUMat: "#475569", wallVMat: "#1e293b", shadow: true });
      }
      // Animated 3D Armored Steel Blast Doors!
      const bOp = gameEnv && gameEnv.story && gameEnv.story.specialOps && gameEnv.story.specialOps.bunker;
      const gAnim = (gameEnv && gameEnv.bunkerGateAnims) || { gate1: 0, gate2: 0 };
      for (const gt of zone.bunkerGates || []) {
        const isOpen = Boolean(bOp && (gt.id === "gate1" ? bOp.gate1Open : bOp.gate2Open));
        const openPct = gt.id === "gate1" ? (gAnim.gate1 || 0) : (gAnim.gate2 || 0);
        const liftY = openPct * 145;
        renderables.push({
          wx: gt.x, wz: 545, z: 545, nativeIso: true,
          draw: () => {
            // Left/Right Heavy Blast Door Frame Pillars
            Z.drawIsoTexturedBox(ctx, gt.x - 18, 382, 0, 36, 36, 154, { topMat: "#475569", wallUMat: "#64748b", wallVMat: "#334155" }, camX, camZ);
            Z.drawIsoTexturedBox(ctx, gt.x - 18, 678, 0, 36, 36, 154, { topMat: "#475569", wallUMat: "#64748b", wallVMat: "#334155" }, camX, camZ);
            if (openPct < 0.96) {
              Z.drawIsoTexturedBox(ctx, gt.x - 12, 418, liftY, 24, 260, Math.max(12, 138 - liftY * 0.7), {
                topMat: "#f59e0b", wallUMat: "#64748b", wallVMat: "#334155", shadow: true
              }, camX, camZ);
            }
            const pt = Z.projectIso(gt.x, 548, 168, camX, camZ);
            if (Z.drawCrispText) {
              Z.drawCrispText(ctx, isOpen ? `🔓 BLAST DOOR #${gt.chamber} OPEN` : `🔒 BLAST DOOR #${gt.chamber} • [E] BREACH`, pt.sx, pt.sy, {
                size: 12.5, align: "center", color: isOpen ? "#4ade80" : "#fde047", outline: "#090d16", outlineWidth: 3
              });
            }
          }
        });
      }
    } else if (kind === "tank_battle") {
      // 3D Eagle Command HQ Fortress + Bernese Alps Ridge + Pines
      pushBox(80, 176, 0, 320, 180, 132, { topMat: "#475569", wallUMat: "#64748b", wallVMat: "#334155", shadow: true });
      renderables.push({
        wx: 240, wz: 340, z: 340, nativeIso: true,
        draw: () => {
          const pt = Z.projectIso(240, 266, 152, camX, camZ);
          if (Z.drawCrispText) {
            Z.drawCrispText(ctx, "🦅 SWISS EAGLE COMMAND HQ", pt.sx, pt.sy, { size: 13.5, align: "center", color: "#fde047", outline: "#090d16", outlineWidth: 3 });
          }
        }
      });
      for (let mx = 320; mx <= W; mx += 720) pushPeak(mx, -90, 440, 250, 240, "jungfrau");
      for (let tx = 480; tx <= W - 120; tx += 340) {
        pushTree(tx, 270, "pine");
        pushTree(tx + 120, 815, "pine");
      }
    } else if (kind === "zombie_lawn") {
      // 3D Swiss Botanical Timber Chalet (West) + Gothic Crypt Archway (East) + Trimmed Hedges
      pushBox(40, 190, 0, 310, 180, 128, { topMat: "#991b1b", wallUMat: "#92400e", wallVMat: "#78350f", shadow: true });
      renderables.push({
        wx: 195, wz: 350, z: 350, nativeIso: true,
        draw: () => {
          const pt = Z.projectIso(195, 280, 150, camX, camZ);
          if (Z.drawCrispText) {
            Z.drawCrispText(ctx, "🏡 PROTECT THE BOTANICAL CHALET!", pt.sx, pt.sy, { size: 13.5, align: "center", color: "#4ade80", outline: "#090d16", outlineWidth: 3 });
          }
        }
      });
      // East Gothic Crypt Mausoleum
      pushBox(2840, 220, 0, 220, 140, 118, { topMat: "#334155", wallUMat: "#475569", wallVMat: "#1e293b", shadow: true });
      for (let hx = 480; hx <= 2520; hx += 340) {
        pushTree(hx, 326, "tree");
        pushTree(hx + 160, 775, "tree");
      }
    } else if (kind === "ski_peak") {
      // 3D Mount Titlis Summit Hütte + Towering Glacier Peaks + Snow Pines + Slalom Poles
      pushBox(530, 196, 0, 220, 160, 110, { topMat: "#f8fafc", wallUMat: "#92400e", wallVMat: "#78350f", shadow: true });
      for (let mx = 220; mx <= W; mx += 580) pushPeak(mx, -80, 420, 240, 290, "matterhorn");
      for (let tx = 140; tx <= W - 120; tx += 360) {
        if (Math.abs(tx - 640) > 180) pushTree(tx, 300, "pine");
        pushTree(tx + 120, 790, "pine");
      }
    } else if (kind === "paraglide") {
      // 3D Grindelwald First Paraglide Lodge + Animated Windsock + Monumental Bernese Alps
      pushBox(380, 196, 0, 220, 160, 108, { topMat: "#b91c1c", wallUMat: "#92400e", wallVMat: "#78350f", shadow: true });
      // Animated Red/White Aviation Windsock at cliff edge (x=710)
      renderables.push({
        wx: 710, wz: 392, z: 392, nativeIso: true,
        draw: () => {
          const b = Z.projectIso(710, 392, 0, camX, camZ);
          const t = Z.projectIso(710, 392, 74, camX, camZ);
          const wag = Math.sin((time || 0) * 0.008) * 6;
          ctx.save();
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(b.sx, b.sy);
          ctx.lineTo(t.sx, t.sy);
          ctx.stroke();
          ctx.fillStyle = "#ef4444";
          ctx.beginPath();
          ctx.moveTo(t.sx, t.sy - 6);
          ctx.lineTo(t.sx + 38, t.sy - 2 + wag);
          ctx.lineTo(t.sx + 38, t.sy + 8 + wag);
          ctx.lineTo(t.sx, t.sy + 8);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });
      for (let mx = 360; mx <= W + 240; mx += 620) pushPeak(mx, -120, 440, 260, 290, "jungfrau");
      for (const tx of [120, 290, 620]) pushTree(tx, 310, "pine");
    } else if (kind === "hallenbad") {
      // 3D Hallenbad Oerlikon Glass Aquatic Pavilion + 5m Diving Tower
      pushBox(820, 190, 0, 320, 180, 120, { topMat: "#e0f2fe", wallUMat: "#f8fafc", wallVMat: "#cbd5e1", shadow: true });
      pushBox(180, 210, 0, 440, 160, 108, { topMat: "#cbd5e1", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: true });
      pushBox(1620, 210, 0, 480, 160, 108, { topMat: "#cbd5e1", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: true });
      // 5m Diving Tower on East Deck
      pushBox(2460, 412, 0, 54, 48, 96, { topMat: "#38bdf8", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: true });
      pushBox(2446, 448, 96, 82, 56, 8, { topMat: "#0284c7", wallUMat: "#0369a1", wallVMat: "#0c4a6e" });
    } else if (kind === "prime_cyber" || kind === "prime_clouds") {
      const isCyber = kind === "prime_cyber";
      // Glass Curtain Skyscraper Wall North
      for (let bx = 0; bx < W; bx += 460) {
        pushBox(bx, 220, 0, 440, 160, 134, {
          topMat: isCyber ? "#0ea5e9" : "#fbbf24",
          wallUMat: isCyber ? "#1e293b" : "#334155",
          wallVMat: isCyber ? "#0f172a" : "#1e293b",
          shadow: true
        });
      }
      if (!isCyber && Z.drawIsoCafeTerrace3D) {
        for (const cx of [560, 880, 1480]) {
          renderables.push({
            wx: cx, wz: 448, z: 448, nativeIso: true,
            draw: () => Z.drawIsoCafeTerrace3D(ctx, cx, 448, { umbrellaColor: "#d97706" }, camX, camZ, time)
          });
        }
      }
    }

    // 2. PARKED SWISS PANZER 87 BATTLE TANK (Zone 71 Nuclear Plant & Zone 140 Battle City when on foot!)
    if ((zone.isTankBattleZone || zone.isNuclearPlantZone) && p && !p.inTank && Z.drawSwissPlayerTank) {
      const depX = p.parkedTank && p.parkedTank.zoneId === zone.id ? p.parkedTank.x : (zone.tankDepotX || (zone.isTankBattleZone ? 460 : 600));
      const depZ = p.parkedTank && p.parkedTank.zoneId === zone.id ? p.parkedTank.z : 540;
      renderables.push({
        wx: depX, wz: depZ, z: depZ, nativeIso: true,
        draw: () => {
          const pt = Z.projectIso(depX, depZ, 0, camX, camZ);
          ctx.save();
          ctx.translate(pt.sx - (depX - (gameEnv.camX || 0)), pt.sy - depZ);
          Z.drawSwissPlayerTank(
            ctx,
            {
              x: depX, z: depZ, y: 0, facing: 1, vx: 0, vz: 0,
              tankHp: p.tankHp || (zone.isTankBattleZone ? 750 : 650),
              tankMaxHp: p.tankMaxHp || (zone.isTankBattleZone ? 750 : 650),
              tankRecoil: 0
            },
            gameEnv.camX || 0,
            time
          );
          ctx.restore();
          const lp = Z.projectIso(depX, depZ, 94, camX, camZ);
          if (Z.drawCrispText) {
            Z.drawCrispText(ctx, "🛡️ [E] BOARD SWISS PANZER 87", lp.sx, lp.sy, { size: 12.5, align: "center", color: "#fde047", outline: "#090d16", outlineWidth: 3 });
          }
        }
      });
    }

    // 3. ENTERABLE 3D SHOP DOORS, TRANSIT STOPS, ELEVATORS & SMOOTH EXIT BUILDING DOOR ALONG NORTH WALL
    if (Z.drawIsoArchedEntrance) {
      const exitPortals = getOpenWorldBuildingPortals(ACTIVE_WORLD.allDistricts && ACTIVE_WORLD.allDistricts[0], zone);
      for (const bp of exitPortals) {
        const isNearBp = Boolean(p && Math.hypot(p.x - bp.x, p.z - bp.z) <= 102);
        renderables.push({
          wx: bp.x, wz: wallZ, z: wallZ + 1.2, nativeIso: true,
          draw: () => Z.drawIsoArchedEntrance(ctx, bp.x, wallZ, 82, 90, {
            isNear: isNearBp,
            label: bp.label,
            badgeColor: bp.accentColor || "#0284c7",
            prompt: "▲ EXIT BUILDING [E]",
            time
          }, camX, camZ)
        });
      }
      for (const door of zone.doors || []) {
        const isNear = Boolean(nearDoor && nearDoor.shopId === door.shopId && Math.abs(nearDoor.x - door.x) < 30);
        renderables.push({
          wx: door.x, wz: wallZ, z: wallZ + 1, nativeIso: true,
          draw: () => Z.drawIsoArchedEntrance(ctx, door.x, wallZ, 78, 86, {
            isNear,
            label: loc(door.label) || "SHOP",
            accentColor: "#facc15",
            isShop: true
          }, camX, camZ)
        });
      }
      for (const stop of zone.transitStops || []) {
        const isNear = Boolean(nearTransit && Math.abs((nearTransit.x || 0) - stop.x) < 35);
        renderables.push({
          wx: stop.x, wz: wallZ, z: wallZ + 1, nativeIso: true,
          draw: () => Z.drawIsoArchedEntrance(ctx, stop.x, wallZ, 82, 86, {
            isNear,
            label: loc(stop.label) || "TRANSIT",
            accentColor: "#38bdf8",
            isStation: true
          }, camX, camZ)
        });
      }
      for (const el of zone.elevators || []) {
        renderables.push({
          wx: el.x, wz: wallZ, z: wallZ + 1, nativeIso: true,
          draw: () => Z.drawIsoArchedEntrance(ctx, el.x, wallZ, 76, 92, {
            isNear: Boolean(p && Math.abs(p.x - el.x) <= 88 && p.z <= 615),
            label: loc(el.label) || "🛗 ELEVATOR",
            accentColor: "#fbbf24"
          }, camX, camZ)
        });
      }
    }

    // 4. WESTERN OPEN-WORLD EXIT ARCHWAY (walkLeft -> Parent Swiss City!)
    if (zone.walkLeft !== null && zone.walkLeft !== undefined && zones[zone.walkLeft] && Z.drawIsoZoneBoundaryGate) {
      renderables.push({
        wx: 46, wz: 540, z: 540, nativeIso: true,
        draw: () => Z.drawIsoZoneBoundaryGate(ctx, "left", zone, zones[zone.walkLeft], camX, camZ, time, p, null)
      });
    }
  }

  function drawSpecialArenaOpenWorldMinimap(ctx, zones, gameEnv, time) {
    const Z = window.ZCR;
    if (!Z || !gameEnv || !gameEnv.player || !ACTIVE_WORLD || !ACTIVE_WORLD.arenaCfg) return;
    const ac = ACTIVE_WORLD.arenaCfg;
    const zone = zones && zones[ac.zoneId];
    const p = gameEnv.player;
    const W = 1280;
    const H = 720;
    const boxW = 316;
    const boxH = 198;
    const bx = W - boxW - 10;
    const by = H - boxH - 10;
    const mapX = bx + 10;
    const mapY = by + 26;
    const mapW = boxW - 20;
    const mapH = boxH - 52;
    const toMx = (wx) => mapX + Math.max(4, Math.min(mapW - 4, (wx / ac.width) * mapW));
    const toMy = (wz) => {
      const spanZ = Math.max(120, ac.maxZ - ac.minZ);
      const frac = (wz - ac.minZ) / spanZ;
      return mapY + Math.max(6, Math.min(mapH - 6, 0.14 * mapH + frac * 0.72 * mapH));
    };

    ctx.save();
    Z.drawRoundedBox(ctx, bx, by, boxW, boxH, 9, "rgba(9, 13, 22, 0.90)", ac.accent || "#38bdf8", 2.2);
    Z.drawRoundedBox(ctx, bx + 2, by + 2, boxW - 4, 19, 6, "rgba(30, 41, 59, 0.96)", null, 0);
    Z.drawCrispText(ctx, `${ac.flag || "🇨🇭"} ${ac.title}`, bx + 10, by + 15, {
      size: 10.5, align: "left", color: "#fde047", outline: null
    });

    // Sector Terrain Backdrop inside Minimap
    Z.drawRoundedBox(ctx, mapX, mapY, mapW, mapH, 6, "rgba(15, 23, 42, 0.88)", "#334155", 1.2);
    if (ac.kind === "air_base") {
      const s1W = (2200 / ac.width) * mapW;
      const s2W = (2300 / ac.width) * mapW;
      ctx.fillStyle = "#334155"; ctx.fillRect(mapX + 2, mapY + 2, s1W, mapH - 4);
      ctx.fillStyle = "#0891b2"; ctx.fillRect(mapX + 2 + s1W, mapY + 2, s2W, mapH - 4);
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(mapX + 2 + s1W + s2W, mapY + 2, mapW - s1W - s2W - 4, mapH - 4);
      // Runway centerline
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(mapX + 10, mapY + mapH * 0.5); ctx.lineTo(mapX + s1W - 4, mapY + mapH * 0.5); ctx.stroke();
    } else if (ac.kind === "zombie_lawn") {
      const pW = (440 / ac.width) * mapW;
      const lW = (2200 / ac.width) * mapW;
      ctx.fillStyle = "#92400e"; ctx.fillRect(mapX + 2, mapY + 2, pW, mapH - 4);
      ctx.fillStyle = "#15803d"; ctx.fillRect(mapX + 2 + pW, mapY + 2, lW, mapH - 4);
      ctx.fillStyle = "#334155"; ctx.fillRect(mapX + 2 + pW + lW, mapY + 2, mapW - pW - lW - 4, mapH - 4);
    } else if (ac.kind === "paraglide") {
      const cW = (740 / ac.width) * mapW;
      ctx.fillStyle = "#4d7c3f"; ctx.fillRect(mapX + 2, mapY + 2, cW, mapH - 4);
      ctx.fillStyle = "#0284c7"; ctx.fillRect(mapX + 2 + cW, mapY + 2, mapW - cW - 4, mapH - 4);
    } else if (ac.kind === "hallenbad") {
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(mapX + 2, mapY + 2, mapW - 4, mapH * 0.34);
      ctx.fillStyle = "#0891b2"; ctx.fillRect(mapX + 2, mapY + mapH * 0.36, mapW - 4, mapH * 0.62);
    } else if (ac.kind === "tank_battle") {
      const hW = (570 / ac.width) * mapW;
      ctx.fillStyle = "#475569"; ctx.fillRect(mapX + 2, mapY + 2, hW, mapH - 4);
      ctx.fillStyle = "#52524c"; ctx.fillRect(mapX + 2 + hW, mapY + 2, mapW - hW - 4, mapH - 4);
    } else if (ac.kind === "nuclear_plant") {
      ctx.fillStyle = "#475569"; ctx.fillRect(mapX + 2, mapY + 2, mapW - 4, mapH * 0.72);
      ctx.fillStyle = "#0369a1"; ctx.fillRect(mapX + 2, mapY + mapH * 0.74, mapW - 4, mapH * 0.24);
    } else if (ac.kind === "ski_peak") {
      ctx.fillStyle = "#e2e8f0"; ctx.fillRect(mapX + 2, mapY + 2, mapW - 4, mapH - 4);
    } else {
      ctx.fillStyle = "#1e293b"; ctx.fillRect(mapX + 2, mapY + 2, mapW - 4, mapH - 4);
    }

    // Plot Boost Rings / Consoles / Blast Doors / Shops / Transit Stops
    for (const r of gameEnv.airRings || []) {
      if (r.passed) continue;
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(toMx(r.x), toMy(r.z), 4.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (const d of (zone && zone.doors) || []) {
      ctx.fillStyle = "#facc15";
      ctx.fillRect(toMx(d.x) - 3, mapY + 5, 6, 6);
    }
    for (const s of (zone && zone.transitStops) || []) {
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(toMx(s.x) - 3, mapY + 5, 6, 6);
    }
    for (const gt of (zone && zone.bunkerGates) || []) {
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(toMx(gt.x), mapY + 4);
      ctx.lineTo(toMx(gt.x), mapY + mapH - 4);
      ctx.stroke();
    }

    // Live Enemy Red Blips + Golden-Haloed Hero Scene Leader Blips!
    let aliveCount = 0;
    for (const e of gameEnv.enemies || []) {
      if (!e || e.state === "ko") continue;
      aliveCount++;
      const ex = toMx(e.x);
      const ey = toMy(e.z);
      if (e.isSceneLeader) {
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(ex, ey, 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#dc2626";
        ctx.beginPath(); ctx.arc(ex, ey, 2.6, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = e.isBoss || e.scale >= 1.3 ? "#f97316" : "#ef4444";
        ctx.beginPath();
        ctx.arc(ex, ey, e.isBoss || e.scale >= 1.3 ? 4.2 : 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Live Player Pulsing Beacon
    const px = toMx(p.x);
    const py = toMy(p.z);
    const pulse = 5.5 + Math.sin((time || 0) * 0.008) * 1.8;
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(px, py, pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(px, py, 3.8, 0, Math.PI * 2);
    ctx.fill();

    // Footer Status Strip
    Z.drawCrispText(ctx, `${ac.subTitle}  •  HOSTILES: ${aliveCount}`, bx + boxW * 0.5, by + boxH - 8, {
      size: 9.8, align: "center", color: "#cbd5e1", outline: null
    });
    ctx.restore();
  }

  // --- SEAMLESS MULTI-LANE 2D OPEN-WORLD GROUND (E-BIKE LANES, BUS LANES, TRAM/RAIL TRACKS, CAR LANES & LAKES!) ---
  function drawOpenWorldGround(ctx, zones, camX, camZ, time) {
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena) {
      drawSpecialArenaOpenWorldGround(ctx, zones, camX, camZ, time);
      return;
    }
    const Z = window.ZCR;
    if (!Z || !Z.projectIso || !Z.getZoneCityProfile) return;

    const camZoom = Z.getCameraZoom ? Z.getCameraZoom() : 1.0;
    const zp = Z.getZoomCullPad ? Z.getZoomCullPad() : { x: 0, y: 0 };
    const padScreenX = camZoom < 0.99 ? Math.ceil(640 * (1 / camZoom - 1)) + 180 : 0;
    const padScreenY = camZoom < 0.99 ? Math.ceil(360 * (1 / camZoom - 1)) + 180 : 0;

    ctx.fillStyle = "#46733b";
    ctx.fillRect(-padScreenX, -padScreenY, 1280 + padScreenX * 2, 720 + padScreenY * 2);

    const spanX = Math.ceil(1550 / camZoom);
    const spanZ = Math.ceil(1250 / camZoom);
    const col0 = Math.max(0, Math.floor((camX - spanX) / TILE_W));
    const col1 = Math.min(GRID_COLS - 1, Math.floor((camX + spanX) / TILE_W));
    const row0 = Math.max(0, Math.floor((camZ - spanZ) / TILE_H));
    const row1 = Math.min(GRID_ROWS - 1, Math.floor((camZ + spanZ) / TILE_H));

    const drawQuad = (wx, wz, lx, lz, wy, color, strokeCol = null) => {
      const p0 = Z.projectIso(wx, wz, wy, camX, camZ);
      const p1 = Z.projectIso(wx + lx, wz, wy, camX, camZ);
      const p2 = Z.projectIso(wx + lx, wz + lz, wy, camX, camZ);
      const p3 = Z.projectIso(wx, wz + lz, wy, camX, camZ);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.lineTo(p3.sx, p3.sy);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      if (strokeCol) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawIsoLine = (x1, z1, x2, z2, wy, color, width, dash = null) => {
      const pA = Z.projectIso(x1, z1, wy, camX, camZ);
      const pB = Z.projectIso(x2, z2, wy, camX, camZ);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(pA.sx, pA.sy);
      ctx.lineTo(pB.sx, pB.sy);
      ctx.stroke();
      ctx.restore();
    };

    const drawLaneLabel = (wx, wz, text, color, keepOnScenicZoom = false, wy = 2) => {
      if (camZoom < 0.68 && !keepOnScenicZoom) return;
      const p = Z.projectIso(wx, wz, wy, camX, camZ);
      if (p.sx < -120 - zp.x || p.sx > 1400 + zp.x || p.sy < -80 - zp.y || p.sy > 800 + zp.y || !Z.drawCrispText) return;
      Z.drawCrispText(ctx, text, p.sx, p.sy + 3, {
        size: camZoom < 0.68 ? 14.5 : 10.5,
        align: "center",
        family: Z.FONT_MONO,
        color,
        outline: "rgba(9, 13, 22, 0.72)",
        outlineWidth: camZoom < 0.68 ? 3.2 : 2
      });
    };

    // Helper: Perspective-correct isometric ground circle (used for authentic Swiss Kreisel roundabouts & cobble aprons!)
    const drawIsoCircle = (cx, cz, rad, wy, fillCol, strokeCol = null, lineW = 1.8, dash = null, steps = 26) => {
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const pt = Z.projectIso(cx + Math.cos(a) * rad, cz + Math.sin(a) * rad, wy, camX, camZ);
        if (i === 0) ctx.moveTo(pt.sx, pt.sy);
        else ctx.lineTo(pt.sx, pt.sy);
      }
      ctx.closePath();
      if (fillCol) {
        ctx.fillStyle = fillCol;
        ctx.fill();
      }
      if (strokeCol) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = lineW;
        if (dash) ctx.setLineDash(dash);
        ctx.stroke();
      }
      ctx.restore();
    };

    // Helper: Authentic Swiss White Triangular Yield Shark-Teeth (Wartelinie / Haifischzähne) at roundabout entries!
    const drawSwissYieldTeeth = (x0, z0, axis, pointDir, span, wy) => {
      if (camZoom < 0.62) return;
      const count = 4;
      const step = span / count;
      ctx.save();
      ctx.fillStyle = "#f8fafc";
      for (let i = 0; i < count; i++) {
        const off = -span * 0.5 + (i + 0.5) * step;
        const baseHalf = step * 0.34;
        const tipLen = 10 * pointDir;
        let a, b, c;
        if (axis === "x") {
          a = Z.projectIso(x0, z0 + off - baseHalf, wy, camX, camZ);
          b = Z.projectIso(x0, z0 + off + baseHalf, wy, camX, camZ);
          c = Z.projectIso(x0 + tipLen, z0 + off, wy, camX, camZ);
        } else {
          a = Z.projectIso(x0 + off - baseHalf, z0, wy, camX, camZ);
          b = Z.projectIso(x0 + off + baseHalf, z0, wy, camX, camZ);
          c = Z.projectIso(x0 + off, z0 + tipLen, wy, camX, camZ);
        }
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.lineTo(c.sx, c.sy);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    // Helper: Switzerland's iconic Bright-Yellow Zig-Zag Bus/Tram Stop Box (Haltestellen-Zickzacklinie)!
    const drawSwissBusZigZag = (x0, z0, len, wid, axis, wy) => {
      if (camZoom < 0.62) return;
      const zigs = 6;
      ctx.save();
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.2;
      if (axis === "x") {
        // Outer dashed yellow border + sawtooth zig-zag inside the bus stop bay
        const pA = Z.projectIso(x0, z0, wy, camX, camZ);
        const pB = Z.projectIso(x0 + len, z0, wy, camX, camZ);
        const pC = Z.projectIso(x0 + len, z0 + wid, wy, camX, camZ);
        const pD = Z.projectIso(x0, z0 + wid, wy, camX, camZ);
        ctx.beginPath();
        ctx.moveTo(pA.sx, pA.sy); ctx.lineTo(pB.sx, pB.sy);
        ctx.moveTo(pD.sx, pD.sy); ctx.lineTo(pC.sx, pC.sy);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= zigs; i++) {
          const px = x0 + (i / zigs) * len;
          const pz = i % 2 === 0 ? z0 + 4 : z0 + wid - 4;
          const pt = Z.projectIso(px, pz, wy, camX, camZ);
          if (i === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      } else {
        ctx.beginPath();
        for (let i = 0; i <= zigs; i++) {
          const pz = z0 + (i / zigs) * len;
          const px = i % 2 === 0 ? x0 + 4 : x0 + wid - 4;
          const pt = Z.projectIso(px, pz, wy, camX, camZ);
          if (i === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    // Helper: Authentic Swiss "Blaue Zone" Curbside Blue Parking Bays (#2563eb)!
    const drawSwissBlueZoneParking = (x0, z0, count, wy) => {
      if (camZoom < 0.68) return;
      const bayW = 46;
      const bayD = 34;
      for (let i = 0; i < count; i++) {
        const bx = x0 + i * (bayW + 4);
        drawQuad(bx, z0, bayW, bayD, wy, "rgba(37, 99, 235, 0.16)", "#3b82f6");
        drawLaneLabel(bx + bayW * 0.5, z0 + bayD * 0.5, "P", "#93c5fd");
      }
    };

    // Helper: Authentic Swiss Roundabout (Kreisel / Giratoire) Roadway, Cobblestone Truck Apron & Yield Shark-Teeth!
    const drawSwissRoundaboutGround = (cx, cz) => {
      // 1. Sleek Circular Asphalt Circulatory Carriageway (outerR=68) + White Edge Ring
      drawIsoCircle(cx, cz, 68, 1.15, "#343b46", "#f8fafc", 2.2, null, 28);
      // 2. White Dashed Inner Circulatory Ring Guide
      drawIsoCircle(cx, cz, 48, 1.35, null, "rgba(248, 250, 252, 0.72)", 1.6, [10, 9], 24);
      // 3. Raised Swiss Porphyry Cobblestone Over-Drivable Truck Apron (Überfahrbarer Innenring, r=32)!
      drawIsoCircle(cx, cz, 32, 1.6, "#7b8390", "#cbd5e1", 2.0, null, 22);
      // Radial porphyry cobblestone joints around the inner apron
      if (camZoom >= 0.65) {
        ctx.save();
        ctx.strokeStyle = "rgba(30, 41, 59, 0.42)";
        ctx.lineWidth = 1.1;
        for (let k = 0; k < 12; k++) {
          const a = (k / 12) * Math.PI * 2;
          const pIn = Z.projectIso(cx + Math.cos(a) * 20, cz + Math.sin(a) * 20, 1.7, camX, camZ);
          const pOut = Z.projectIso(cx + Math.cos(a) * 32, cz + Math.sin(a) * 32, 1.7, camX, camZ);
          ctx.beginPath(); ctx.moveTo(pIn.sx, pIn.sy); ctx.lineTo(pOut.sx, pOut.sy); ctx.stroke();
        }
        ctx.restore();
      }
      // 4. Crisp Swiss White Yield Shark-Teeth (Haifischzähne) at all 4 Entry Approaches (Right-hand entry half of each arm)!
      drawSwissYieldTeeth(cx - 72, cz + 30, "x", -1, 44, 1.5); // West entry (Eastbound lane)
      drawSwissYieldTeeth(cx + 72, cz - 30, "x", 1, 44, 1.5);  // East entry (Westbound lane)
      drawSwissYieldTeeth(cx - 28, cz - 72, "z", -1, 42, 1.5); // North entry (Southbound lane)
      drawSwissYieldTeeth(cx + 28, cz + 72, "z", 1, 42, 1.5);  // South entry (Northbound lane)
    };

    // Pass 1: Authentic Swiss Cities + Lush Real Swiss Countryside, Alps, Lakes & Intercity Nationalstrasse Highways!
    for (let r = row0; r <= row1; r++) {
      for (let c = col1; c >= col0; c--) {
        const cellKey = `${c}_${r}`;
        const dist = DISTRICT_BY_CELL[cellKey];
        if (!dist) {
          // --- REAL COUNTRYSIDE / HIGH ALPS / CALIFORNIA GOLDEN HILLS & REDWOODS / NATURAL LAKES & SF BAY! ---
          const ox = c * TILE_W;
          const oz = r * TILE_H;
          const lake = COUNTRYSIDE_LAKES[cellKey];
          const isBay = ACTIVE_REGION_ID === "bay_area";
          const wc = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
          const isHighAlps = !isBay && !wc && (r >= 8 || (c >= 15 && r >= 6) || (c >= 7 && c <= 14 && r >= 7));
          const isJura = !isBay && !wc && c <= 5 && r <= 4;
          const isBayRedwoods = isBay && c <= 1 && r >= 2;
          const isBayGoldenHills = isBay && (c >= 6 || r === 0);
          const grassCol = lake
            ? lake.color
            : wc
            ? wc.landTint || "#4b7845"
            : isBay
            ? isBayRedwoods
              ? "#345938"
              : isBayGoldenHills
              ? "#9c8b4e"
              : "#5c7d42"
            : isHighAlps
            ? "#5b7466"
            : isJura
            ? "#3f6a3c"
            : "#4f813c";
          drawQuad(ox, oz, TILE_W, TILE_H, 0, grassCol, "rgba(255,255,255,0.04)");

          const airfieldExp = !lake ? getAirportAirfieldExpansion(c, r, zones) : null;
          if (airfieldExp) {
            // === GIANT MULTI-TILE OPEN-AIR AIRPORT AIRFIELD EXPANSION (RUNWAYS, PARALLEL TAXIWAY, HANGAR APRON & REMOTE STANDS!) ===
            // Turns every airport into a massive 2,560px–3,840px wide open-air international aviation complex!
            drawQuad(ox, oz, TILE_W, TILE_H, 0.2, "#4b7546", "rgba(255,255,255,0.04)");
            // North Hangar & Remote Stand Concrete Apron (oz + 90..605)
            drawQuad(ox + 20, oz + 96, TILE_W - 40, 510, 0.85, "#cbd5e1", "#64748b");
            drawIsoLine(ox + 42, oz + 545, ox + TILE_W - 42, oz + 545, 1.35, "#facc15", 3.4);
            for (const stX of [ox + 300, ox + 980]) {
              drawIsoLine(stX, oz + 430, stX, oz + 618, 1.35, "#facc15", 2.8, [16, 12]);
              drawIsoLine(stX - 140, oz + 438, stX + 140, oz + 438, 1.35, "#ef4444", 2.2, [14, 10]);
            }
            // Parallel Taxiway Alpha (oz + 615..710) with gleaming Yellow Centerline & Connecting High-Speed Runway Exits
            drawQuad(ox, oz + 615, TILE_W, 92, 0.95, "#475569", "#94a3b8");
            drawIsoLine(ox, oz + 661, ox + TILE_W, oz + 661, 1.4, "#facc15", 3.4);
            for (const exX of [ox + 280, ox + 960]) {
              drawQuad(exX - 38, oz + 705, 76, 98, 0.95, "#475569");
              drawIsoLine(exX, oz + 661, exX, oz + 898, 1.4, "#facc15", 2.8, [14, 10]);
            }
            // Full-Width Active International Asphalt Runway (oz + 800..996) — Seamless 2,560px–3,840px Runway!
            drawQuad(ox, oz + 800, TILE_W, 196, 1.15, "#262c36", "#94a3b8");
            drawIsoLine(ox, oz + 806, ox + TILE_W, oz + 806, 1.5, "#f8fafc", 3.0);
            drawIsoLine(ox, oz + 990, ox + TILE_W, oz + 990, 1.5, "#f8fafc", 3.0);
            drawIsoLine(ox + 150, oz + 898, ox + TILE_W - 150, oz + 898, 1.55, "#f8fafc", 4.2, [46, 36]);
            // Piano-Key Runway Threshold Bars + Giant Runway Numbers!
            for (const endX of [ox + 28, ox + TILE_W - 92]) {
              for (let k = 0; k < 6; k++) {
                drawQuad(endX, oz + 818 + k * 28, 64, 14, 1.5, "#f8fafc");
              }
            }
            drawLaneLabel(ox + 165, oz + 898, airfieldExp.rwy.left, "#ffffff", true, 2.2);
            drawLaneLabel(ox + TILE_W - 165, oz + 898, airfieldExp.rwy.right, "#ffffff", true, 2.2);
            drawLaneLabel(ox + 640, oz + 661, `✈ TAXIWAY A • ${airfieldExp.rwy.label}`, "#fef08a", true, 2.2);
            // Glowing Blue Taxiway Edge Lights & Red/White PAPI Approach Lights!
            const pBlink = Math.floor(time / 500) % 2 === 0;
            for (let lx = ox + 64; lx < ox + TILE_W - 40; lx += 116) {
              const bl = Z.projectIso(lx, oz + 616, 2.5, camX, camZ);
              ctx.save();
              ctx.fillStyle = "#38bdf8";
              ctx.beginPath(); ctx.arc(bl.sx, bl.sy, 2.8, 0, Math.PI * 2); ctx.fill();
              const rl = Z.projectIso(lx, oz + 802, 2.5, camX, camZ);
              ctx.fillStyle = pBlink ? "#fef08a" : "#ffffff";
              ctx.beginPath(); ctx.arc(rl.sx, rl.sy, 3.0, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          } else if (lake) {
            // Natural Lake / San Francisco Bay Basin: Rim -> Shore -> Turquoise Shallows -> Deep Cobalt!
            drawQuad(ox, oz, TILE_W, TILE_H, 0, isBay ? "#8b8361" : "#4b7b3e");
            drawQuad(ox + 26, oz + 24, TILE_W - 52, TILE_H - 48, -1, "#cbd5e1");
            if (Z.fillIsoWallU) {
              Z.fillIsoWallU(ctx, ox + 36, oz + 34, -10, TILE_W - 72, 10, "masonry_wall", camX, camZ, "rgba(15, 23, 42, 0.28)", null);
            }
            drawQuad(ox + 36, oz + 34, TILE_W - 72, TILE_H - 68, -6, "#0891b2", "rgba(186, 230, 253, 0.55)");
            drawQuad(ox + 84, oz + 82, TILE_W - 168, TILE_H - 164, -7, lake.color);
            drawQuad(ox + 164, oz + 160, TILE_W - 328, TILE_H - 320, -7.5, "#075985");
            // Shimmering open water waves!
            ctx.save();
            ctx.strokeStyle = "rgba(224, 242, 254, 0.44)";
            ctx.lineWidth = 1.9;
            const sh = Math.sin(time * 0.0024) * 26;
            for (let wz = oz + 110; wz < oz + TILE_H - 90; wz += 105) {
              for (let wx = ox + 100; wx < ox + TILE_W - 140; wx += 230) {
                const wA = Z.projectIso(wx + sh, wz, -5, camX, camZ);
                const wB = Z.projectIso(wx + sh + 68, wz, -5, camX, camZ);
                ctx.beginPath(); ctx.moveTo(wA.sx, wA.sy); ctx.lineTo(wB.sx, wB.sy); ctx.stroke();
              }
            }
            ctx.restore();
            if (!CELL_EW_ROAD[cellKey] && !CELL_NS_ROAD[cellKey]) {
              drawQuad(ox + 560, oz, 160, TILE_H, 2.2, isBay ? "#b45309" : "#a16207", "#451a03");
              for (let pz = oz + 18; pz < oz + TILE_H - 12; pz += 28) {
                drawIsoLine(ox + 564, pz, ox + 716, pz, 2.5, "rgba(69, 26, 3, 0.45)", 1.6);
              }
              drawLaneLabel(ox + 640, oz + 516, isBay ? "🌉 BAY TRAIL BRIDGE" : "🌉 LAKE FOOTBRIDGE", "#fef08a", true);
            }
            drawLaneLabel(ox + 280, oz + 185, `🌊 ${lake.name}`, "rgba(224, 242, 254, 0.94)", true);
          } else if (isBay) {
            // California Bay Area Golden Rolling Foothills, Silicon Valley Campus Parks & Coastal Redwood Grooves!
            drawQuad(ox + 72, oz + 82, 340, 185, 0.5, isBayRedwoods ? "#2d5233" : "#b59f5c");
            drawQuad(ox + 858, oz + 84, 345, 175, 0.5, isBayRedwoods ? "#3c6942" : "#78944c");
            drawQuad(ox + 76, oz + 754, 330, 210, 0.5, isBayRedwoods ? "#365c3a" : "#a89352");
            drawQuad(ox + 864, oz + 754, 345, 210, 0.5, isBayRedwoods ? "#2d5233" : "#658545");
            drawLaneLabel(
              ox + 245,
              oz + 245,
              isBayRedwoods ? "🌲 SANTA CRUZ FOOTHILLS" : isBayGoldenHills ? "⛰️ EAST BAY HILLS" : "☀️ SILICON VALLEY",
              "rgba(254, 249, 195, 0.90)",
              true
            );
          } else if (isHighAlps) {
            // High Swiss Alpine Meadow, Glacial Tarn & Snowfields Beneath 4 Towering 3D Snow-Capped Mountain Massifs!
            drawQuad(ox + 58, oz + 54, 380, 210, 0.6, "#7b9987", "rgba(226, 232, 240, 0.24)");
            drawQuad(ox + 835, oz + 58, 385, 200, 0.6, "#7b9987", "rgba(226, 232, 240, 0.24)");
            drawQuad(ox + 64, oz + 740, 360, 235, 0.6, "#7b9987", "rgba(226, 232, 240, 0.24)");
            drawQuad(ox + 835, oz + 735, 395, 245, 0.6, "#7b9987", "rgba(226, 232, 240, 0.24)");
            drawQuad(ox + 108, oz + 86, 260, 130, 1.0, "#e2e8f0", "rgba(148, 163, 184, 0.35)");
            drawQuad(ox + 890, oz + 780, 270, 150, 1.0, "#e2e8f0", "rgba(148, 163, 184, 0.35)");
            // Turquoise Glacial Meltwater Alpine Tarn!
            drawQuad(ox + 115, oz + 780, 185, 115, -2, "#06b6d4", "rgba(224, 242, 254, 0.55)");
            drawLaneLabel(ox + 245, oz + 245, "🏔️ SWISS ALPS", "rgba(241, 245, 249, 0.92)", true);
          } else {
            // Scenic Swiss Mittelland Patchwork Pastures (Emerald Clover + Golden Harvest Fields + Winding Alpine Stream!)
            drawQuad(ox + 72, oz + 82, 340, 185, 0.5, isJura ? "#497845" : "#629c49");
            drawQuad(ox + 858, oz + 84, 345, 175, 0.5, isJura ? "#3f6d3d" : "#9db854");
            drawQuad(ox + 76, oz + 754, 330, 210, 0.5, isJura ? "#467342" : "#bfa954");
            drawQuad(ox + 864, oz + 754, 345, 210, 0.5, isJura ? "#497845" : "#5a9144");
            if (!isJura) {
              // Winding Alpine Valley Stream glistening through Mittelland pastures!
              drawIsoLine(ox + 86, oz + 250, ox + 402, oz + 122, 0.8, "#38bdf8", 10);
              drawIsoLine(ox + 880, oz + 930, ox + 1190, oz + 775, 0.8, "#38bdf8", 9);
            }
          }

          // Ground-Level Intercity Roads (Trimmed Strictly to Connected Half-Arms — ZERO Dead-End Stubs into Lawns!
          // Segregated Heavy-Rail Ballast + Sweeping Curved Railway Turnouts render cleanly in Pass 2;
          // All Swiss Autobahns A1–A13 & Bay Area Freeways US-101/I-280/I-80/CA-84/CA-85/CA-92 render in Pass 3 as True 3D Elevated High Bridges!)
          const conn = getCellRoadConnections(c, r);
          const isElevated = conn.isElevated;

          if (!isElevated && (conn.connW || conn.connE || conn.connN || conn.connS)) {
            // Ground-Level Intercity Road adapted to local width (Narrow EU Kantonsstrasse vs Wide US/Chinese Expressway!)
            const rwG = getLocalRoadWidthSpec(ACTIVE_REGION_ID);
            const gz0 = rwG.gndEwZ0;
            const gz1 = rwG.gndEwZ1;
            const gx0 = rwG.gndNsX0;
            const gx1 = rwG.gndNsX1;
            const isWideG = rwG.tier === "wide_us_cn";
            const drawGroundEWArm = (ax0, ax1) => {
              const aw = ax1 - ax0;
              if (aw <= 2) return;
              if ((lake || isHighAlps) && Z.fillIsoWallU) {
                Z.fillIsoWallU(ctx, ax0, oz + gz1 + 2, -14, aw, 16, "masonry_wall", camX, camZ, "rgba(15, 23, 42, 0.32)", "rgba(15, 23, 42, 0.45)");
              }
              drawQuad(ax0, oz + gz0, aw, gz1 - gz0, 0.9, "#353c47");
              if (isWideG) {
                // Wide US / Chinese green outer bike/shoulder strips + 6-lane multi-lane expressway!
                drawQuad(ax0, oz + gz0, aw, 46, 0.92, "#166534");
                drawQuad(ax0, oz + gz1 - 46, aw, 46, 0.92, "#166534");
                drawQuad(ax0, oz + 340, aw, 74, 0.92, "#3d4450");
                drawIsoLine(ax0, oz + gz0 + 46, ax1, oz + gz0 + 46, 1.4, "#f8fafc", 2.0);
                drawIsoLine(ax0, oz + 416, ax1, oz + 416, 1.4, "rgba(248,250,252,0.8)", 1.8, [22, 18]);
                drawIsoLine(ax0, oz + 472, ax1, oz + 472, 1.4, "rgba(248,250,252,0.8)", 1.8, [22, 18]);
                drawIsoLine(ax0, oz + 522, ax1, oz + 522, 1.4, "rgba(248,250,252,0.8)", 1.8, [22, 18]);
                drawIsoLine(ax0, oz + 583, ax1, oz + 583, 1.4, "#facc15", 2.1);
                drawIsoLine(ax0, oz + 589, ax1, oz + 589, 1.4, "#facc15", 2.1);
                drawIsoLine(ax0, oz + 646, ax1, oz + 646, 1.4, "rgba(248,250,252,0.8)", 1.8, [22, 18]);
                drawIsoLine(ax0, oz + gz1 - 46, ax1, oz + gz1 - 46, 1.4, "#f8fafc", 2.0);
              } else {
                drawQuad(ax0, oz + 352, aw, 66, 0.92, "#3d4450");
                drawQuad(ax0, oz + 418, aw, 100, 0.92, "#484f5b");
                drawIsoLine(ax0, oz + 418, ax1, oz + 418, 1.4, "#facc15", 2.0);
                drawIsoLine(ax0, oz + 518, ax1, oz + 518, 1.4, "#f8fafc", 1.8);
                drawIsoLine(ax0, oz + 586, ax1, oz + 586, 1.4, "#f8fafc", 1.8, [18, 16]);
              }
              drawIsoLine(ax0, oz + gz0 + 2, ax1, oz + gz0 + 2, 1.4, "#f8fafc", 2.0);
              drawIsoLine(ax0, oz + gz1 - 2, ax1, oz + gz1 - 2, 1.4, "#f8fafc", 2.0);
            };
            const drawGroundNSArm = (az0, az1) => {
              const ah = az1 - az0;
              if (ah <= 2) return;
              drawQuad(ox + gx0, az0, gx1 - gx0, ah, 0.95, "#353c47");
              if (isWideG) {
                drawQuad(ox + gx0, az0, 44, ah, 0.96, "#166534");
                drawQuad(ox + gx1 - 44, az0, 44, ah, 0.96, "#166534");
                drawIsoLine(ox + gx0 + 44, az0, ox + gx0 + 44, az1, 1.4, "#f8fafc", 2.0);
                drawIsoLine(ox + 566, az0, ox + 566, az1, 1.4, "rgba(248,250,252,0.8)", 1.8, [22, 18]);
                drawIsoLine(ox + 654, az0, ox + 654, az1, 1.4, "rgba(248,250,252,0.8)", 1.8, [22, 18]);
                drawIsoLine(ox + 713, az0, ox + 713, az1, 1.4, "#facc15", 2.1);
                drawIsoLine(ox + 719, az0, ox + 719, az1, 1.4, "#facc15", 2.1);
                drawIsoLine(ox + gx1 - 44, az0, ox + gx1 - 44, az1, 1.4, "#f8fafc", 2.0);
              } else {
                drawQuad(ox + 502, az0, 64, ah, 0.96, "#3d4450");
                drawQuad(ox + 566, az0, 88, ah, 0.96, "#484f5b");
                drawIsoLine(ox + 566, az0, ox + 566, az1, 1.4, "#facc15", 2.0);
                drawIsoLine(ox + 654, az0, ox + 654, az1, 1.4, "#f8fafc", 1.8);
                drawIsoLine(ox + 716, az0, ox + 716, az1, 1.4, "#f8fafc", 1.8, [18, 16]);
              }
              drawIsoLine(ox + gx0 + 2, az0, ox + gx0 + 2, az1, 1.4, "#f8fafc", 2.0);
              drawIsoLine(ox + gx1 - 2, az0, ox + gx1 - 2, az1, 1.4, "#f8fafc", 2.0);
            };
            if (conn.connW) drawGroundEWArm(ox, ox + gx0);
            if (conn.connE) drawGroundEWArm(ox + gx1, ox + TILE_W);
            if (conn.connN) drawGroundNSArm(oz, oz + gz0);
            if (conn.connS) drawGroundNSArm(oz + gz1, oz + TILE_H);
            // Clean Central Paved Junction Box [gx0..gx1] x [gz0..gz1]
            drawQuad(ox + gx0, oz + gz0, gx1 - gx0, gz1 - gz0, 1.0, "#3b424d");
            if (!conn.connN) drawIsoLine(ox + gx0, oz + gz0 + 2, ox + gx1, oz + gz0 + 2, 1.5, "#f8fafc", 2.4);
            if (!conn.connS) drawIsoLine(ox + gx0, oz + gz1 - 2, ox + gx1, oz + gz1 - 2, 1.5, "#f8fafc", 2.4);
            if (!conn.connW) drawIsoLine(ox + gx0 + 2, oz + gz0, ox + gx0 + 2, oz + gz1, 1.5, "#f8fafc", 2.4);
            if (!conn.connE) drawIsoLine(ox + gx1 - 2, oz + gz0, ox + gx1 - 2, oz + gz1, 1.5, "#f8fafc", 2.4);
            if (conn.connW && conn.connE && !conn.connN && !conn.connS) {
              drawGroundEWArm(ox + gx0, ox + gx1);
              const wcRoad = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
              const roadLbl = lake
                ? isBay
                  ? "🌉 BAY BRIDGE"
                  : wcRoad
                  ? `🌉 ${lake.name || "RIVER"} BRIDGE`
                  : "🌉 SWISS BRIDGE"
                : isBay
                ? "🇺🇸 EL CAMINO REAL"
                : wcRoad
                ? (wcRoad.streets && wcRoad.streets.ew) || "CITY AVENUE"
                : "🇨🇭 KANTONSSTRASSE";
              drawLaneLabel(ox + 640, oz + LANE_EW.bus, roadLbl, "rgba(254, 240, 138, 0.86)");
            } else if (conn.connN && conn.connS && !conn.connW && !conn.connE) {
              drawGroundNSArm(oz + gz0, oz + gz1);
            } else if (ACTIVE_WORLD.hasRoundabouts && !lake && (conn.connW || conn.connE) && (conn.connN || conn.connS)) {
              drawSwissRoundaboutGround(ox + 716, oz + 586);
            }
          }
          continue;
        }
        const zone = zones[dist.zoneId];
        const prof = Z.getZoneCityProfile(zone, dist);
        const ox = dist.ox;
        const oz = dist.oz;

        // District Base Terrain (St. Gallen crimson Roter Platz / Alpine meadow / Swiss urban plaza)
        const baseCol =
          prof.roadGround === "stgallen_red_plaza"
            ? "#9e3b31"
            : prof.isNature
            ? "#447636"
            : "#8f949c";
        drawQuad(ox, oz, TILE_W, TILE_H, 0, baseCol, "rgba(255,255,255,0.05)");

        // Granite Sidewalk Aprons around all 4 Corner Blocks — adapted to REAL Street-View Pavements (Lisbon Calçada, Barcelona Panot, Amsterdam Klinker, Rome Travertine, Dubai Sandstone, Seoul Brick, etc.!)
        const svProf = Z.getCityStreetViewProfile ? Z.getCityStreetViewProfile(zone, dist) : null;
        const rwCity = getLocalRoadWidthSpec(ACTIVE_REGION_ID, zone);
        const ewZ0 = rwCity.ewZ0;
        const ewZ1 = rwCity.ewZ1;
        const nsX0 = rwCity.nsX0;
        const nsX1 = rwCity.nsX1;
        const walkCol = prof.isNature
          ? "#7c8d6a"
          : (svProf && svProf.walkCol) || (rwCity.tier === "narrow_eu" ? "#c7cbd3" : "#b8bec8");
        drawQuad(ox, oz + 270, TILE_W, 466, 4.2, walkCol, "rgba(255, 255, 255, 0.16)");
        drawQuad(ox + 424, oz, 432, TILE_H, 4.2, walkCol, "rgba(255, 255, 255, 0.16)");
        // Authentic Street-View Sidewalk Surface Motifs (Lisbon Calçada Waves, Barcelona Panot Tiles, Amsterdam Klinker Brick, HK Yellow Tactile, Seoul LED Curb!)
        if (svProf && svProf.sidewalkPattern && !prof.isNature) {
          const swPat = svProf.sidewalkPattern;
          if (swPat === "calcada") {
            // Iconic Lisbon Calçada Portuguesa Black & White Mosaic Wave Diamonds along Sidewalks!
            for (const swZ of [oz + 286, oz + 308, oz + 694, oz + 716]) {
              for (let px = ox + 28; px < ox + TILE_W - 24; px += 48) {
                drawQuad(px, swZ, 18, 12, 4.28, "#334155");
                drawQuad(px + 22, swZ + 6, 14, 10, 4.28, "#475569");
              }
            }
          } else if (swPat === "panot") {
            // Iconic Barcelona Hexagonal Panot Flower Tile Sidewalk Grid!
            for (let px = ox + 36; px < ox + TILE_W - 20; px += 64) {
              drawIsoLine(px, oz + 272, px, oz + ewZ0, 4.26, "rgba(100, 116, 139, 0.28)", 1.1);
              drawIsoLine(px, oz + ewZ1, px, oz + 734, 4.26, "rgba(100, 116, 139, 0.28)", 1.1);
              drawQuad(px + 22, oz + 286, 12, 12, 4.28, "rgba(148, 163, 184, 0.45)", "rgba(71, 85, 105, 0.35)");
              drawQuad(px + 22, oz + 706, 12, 12, 4.28, "rgba(148, 163, 184, 0.45)", "rgba(71, 85, 105, 0.35)");
            }
          } else if (swPat === "klinker" || swPat === "pave") {
            // Amsterdam Brick Klinkers & Brussels Pavé Sidewalk Joints
            const jCol = swPat === "klinker" ? "rgba(92, 42, 28, 0.30)" : "rgba(71, 85, 105, 0.28)";
            for (let px = ox + 28; px < ox + TILE_W - 12; px += 40) {
              drawIsoLine(px, oz + 272, px, oz + ewZ0, 4.26, jCol, 1.0);
              drawIsoLine(px, oz + ewZ1, px, oz + 734, 4.26, jCol, 1.0);
            }
          } else if (swPat === "hk_tactile") {
            // Hong Kong Bright Yellow Non-Slip Tactile Sidewalk Guiding Strip!
            drawQuad(ox + 16, oz + ewZ0 - 10, nsX0 - 24, 5, 4.30, "#eab308");
            drawQuad(ox + nsX1 + 12, oz + ewZ0 - 10, TILE_W - nsX1 - 24, 5, 4.30, "#eab308");
            drawQuad(ox + 16, oz + ewZ1 + 5, nsX0 - 24, 5, 4.30, "#eab308");
            drawQuad(ox + nsX1 + 12, oz + ewZ1 + 5, TILE_W - nsX1 - 24, 5, 4.30, "#eab308");
          } else if (swPat === "seoul_brick") {
            // Iconic Seoul Smartphone-Safety LED Curb Strips Glowing Red/Green Synced to Crosswalk Signals!
            const sSig = getSwissTrafficLightState(time, dist.col, dist.row);
            const ledEW = sSig.pedEW === "green" ? "#22c55e" : "#ef4444";
            const ledNS = sSig.pedNS === "green" ? "#22c55e" : "#ef4444";
            drawQuad(ox + 356, oz + ewZ0 - 9, 52, 6, 4.34, ledNS);
            drawQuad(ox + 868, oz + ewZ0 - 9, 52, 6, 4.34, ledNS);
            drawQuad(ox + 356, oz + ewZ1 + 3, 52, 6, 4.34, ledNS);
            drawQuad(ox + 868, oz + ewZ1 + 3, 52, 6, 4.34, ledNS);
            drawQuad(ox + nsX0 - 9, oz + 228, 6, 44, 4.34, ledEW);
            drawQuad(ox + nsX1 + 3, oz + 228, 6, 44, 4.34, ledEW);
          }
        }
        if (Z.fillIsoWallU && Z.fillIsoWallV) {
          // Crisp 3D Vertical Granite Curb Risers hugging the exact local road edges (narrow EU curbs vs wide US/CN boulevards)!
          Z.fillIsoWallU(ctx, ox, oz + ewZ0, 0.8, nsX0, 3.8, "#64748b", camX, camZ, "rgba(15, 23, 42, 0.25)", null);
          Z.fillIsoWallU(ctx, ox + nsX1, oz + ewZ0, 0.8, TILE_W - nsX1, 3.8, "#64748b", camX, camZ, "rgba(15, 23, 42, 0.25)", null);
          Z.fillIsoWallV(ctx, ox + nsX1, oz, 0.8, ewZ0, 3.8, "#475569", camX, camZ, "rgba(15, 23, 42, 0.30)", null);
          Z.fillIsoWallV(ctx, ox + nsX1, oz + ewZ1, 0.8, TILE_H - ewZ1, 3.8, "#475569", camX, camZ, "rgba(15, 23, 42, 0.30)", null);
        }

        const isSbbCity = hasSbbHeavyRail(zone);
        const isPedTram = isPedestrianTramBoulevard(zone);
        const isBayDistrict = BAY_AREA_ZONE_IDS.has(zone.id);
        const wcDist = WORLD_CITY_CONFIGS[zone.id] || null;
        const rStyle = wcDist ? wcDist.roadStyle : isBayDistrict ? "us" : "ch";

        // --- SEGREGATED HEAVY-RAIL / METRO / MAGLEV PLATFORM MARKINGS (Ballast & Curved Turnout Tracks render cleanly in Pass 2!) ---
        if (isSbbCity) {
          const railLineCol = wcDist ? (wcDist.transit.trainCol === "#f8fafc" ? "#0284c7" : wcDist.transit.trainCol) : isBayDistrict ? "#0284c7" : "#dc2626";
          drawIsoLine(ox + 66, oz + 62, ox + 424, oz + 62, 2.2, railLineCol, 2.4, [10, 10]);
          drawIsoLine(ox + 856, oz + 62, ox + TILE_W - 10, oz + 62, 2.2, railLineCol, 2.4, [10, 10]);
          const subD = dist.subDistrict;
          const railTag = subD
            ? subD.metroLineCode === "MAG"
              ? "MAGLEV 431"
              : `SH-METRO ${subD.metroLineCode || "M2"}`
            : wcDist
            ? wcDist.transit.agency + " RAIL"
            : isBayDistrict
            ? "CALTRAIN / BART"
            : "SBB RAIL";
          const platTag = subD ? subD.shortLabel : wcDist ? wcDist.cityName + " STA." : isBayDistrict ? "RAIL PLATFORM" : "SBB PLATFORM";
          drawLaneLabel(ox + 260, oz + LANE_EW.train, railTag, wcDist || isBayDistrict ? "rgba(186, 230, 253, 0.88)" : "rgba(254, 202, 202, 0.78)");
          drawLaneLabel(ox + 1040, oz + LANE_EW.train, platTag, "rgba(254, 240, 138, 0.85)");
        }

        if (isPedTram) {
          // --- REAL ZÜRICH BAHNHOFSTRASSE: GRAND CAR-FREE GRANITE LUXURY PROMENADE + PARADEPLATZ MEDALLION + EMBEDDED VBZ TRAM 6/11 TRACKS ONLY! ---
          drawQuad(ox, oz + ewZ0, TILE_W, ewZ1 - ewZ0, 0.9, "#d6d3cb", "rgba(255,255,255,0.24)");
          drawQuad(ox + nsX0, oz, nsX1 - nsX0, TILE_H, 0.95, "#d6d3cb", "rgba(255,255,255,0.24)");
          // Dressed dark-granite European promenade runner bands flanking both boutique sidewalks
          drawQuad(ox, oz + ewZ0, TILE_W, 18, 0.96, "#b6b1a6");
          drawQuad(ox, oz + ewZ1 - 18, TILE_W, 18, 0.96, "#b6b1a6");
          drawQuad(ox + nsX0, oz, 18, TILE_H, 0.97, "#b6b1a6");
          drawQuad(ox + nsX1 - 18, oz, 18, TILE_H, 0.97, "#b6b1a6");
          // Subtle architectural granite paving slabs along E-W & N-S promenade
          for (let px = 64; px < TILE_W; px += 96) {
            drawIsoLine(ox + px, oz + ewZ0 + 18, ox + px, oz + ewZ1 - 18, 1.02, "rgba(120, 113, 108, 0.22)", 1.1);
          }
          for (let pz = 64; pz < TILE_H; pz += 96) {
            drawIsoLine(ox + nsX0 + 18, oz + pz, ox + nsX1 - 18, oz + pz, 1.02, "rgba(120, 113, 108, 0.22)", 1.1);
          }
          // Recessed charcoal-cobble VBZ Tram 6/11 corridor with champagne-gold granite border strips
          drawQuad(ox, oz + 418, TILE_W, 100, 1.04, "#7e8692");
          drawQuad(ox + 566, oz, 88, TILE_H, 1.05, "#7e8692");
          drawIsoLine(ox, oz + 417, ox + TILE_W, oz + 417, 1.25, "#e5c158", 1.8);
          drawIsoLine(ox, oz + 519, ox + TILE_W, oz + 519, 1.25, "#e5c158", 1.8);
          drawIsoLine(ox + 565, oz, ox + 565, oz + TILE_H, 1.25, "#e5c158", 1.8);
          drawIsoLine(ox + 655, oz, ox + 655, oz + TILE_H, 1.25, "#e5c158", 1.8);
          // Paradeplatz Grand Inlaid Granite Plaza Mosaic at the heart of Bahnhofstrasse
          drawQuad(ox + nsX0 + 16, oz + ewZ0 + 16, nsX1 - nsX0 - 32, ewZ1 - ewZ0 - 32, 1.01, "rgba(231, 226, 214, 0.55)", "rgba(180, 145, 72, 0.45)");
          drawIsoLine(ox, oz + ewZ0, ox + TILE_W, oz + ewZ0, 1.4, "#f8fafc", 1.8);
          drawIsoLine(ox, oz + ewZ1, ox + TILE_W, oz + ewZ1, 1.4, "#f8fafc", 1.8);
          drawIsoLine(ox + nsX0, oz, ox + nsX0, oz + TILE_H, 1.4, "#f8fafc", 1.8);
          drawIsoLine(ox + nsX1, oz, ox + nsX1, oz + TILE_H, 1.4, "#f8fafc", 1.8);
          drawLaneLabel(ox + 220, oz + 382, "💎 BAHNHOFSTRASSE • FUSSGÄNGER", "rgba(30, 41, 59, 0.88)");
          drawLaneLabel(ox + 1040, oz + 382, "💎 LUXUSMEILE • PARADEPLATZ", "rgba(30, 41, 59, 0.88)");
          drawLaneLabel(ox + 220, oz + 610, "🚋 VBZ TRAM 6 / 11 ONLY", "rgba(0, 91, 187, 0.92)");
          drawLaneLabel(ox + 1040, oz + 610, "🚋 BAHNHOFSTRASSE", "rgba(0, 91, 187, 0.92)");
        } else {
          // --- AUTHENTIC LOCALLY-WIDTH-ADAPTED CITY ROAD (NARROW EU KLINKER/SAMPIETRINI vs WIDE 6–8 LANE US/CHINESE BOULEVARDS!) ---
          const hasTramHere = hasCityStreetTrams(zone);
          const roadBaseCol =
            svProf && svProf.roadSurface === "klinker_road"
              ? "#5e362c" // Authentic Amsterdam Red-Brown Klinker Brick Road!
              : svProf && svProf.roadSurface === "sampietrini"
              ? "#433f3b" // Authentic Rome Basalt Sampietrini Cobblestone Road!
              : "#373e49";
          const curbEdgeCol = (svProf && svProf.curbCol) || (rStyle === "uk" ? "#eab308" : "#64748b");
          drawQuad(ox, oz + ewZ0, TILE_W, ewZ1 - ewZ0, 0.9, roadBaseCol);
          drawQuad(ox + nsX0, oz, nsX1 - nsX0, TILE_H, 0.92, roadBaseCol);
          if (svProf && (svProf.roadSurface === "klinker_road" || svProf.roadSurface === "sampietrini")) {
            const cLine = svProf.roadSurface === "klinker_road" ? "rgba(254, 215, 170, 0.14)" : "rgba(226, 232, 240, 0.13)";
            for (let rx = ox + 36; rx < ox + TILE_W; rx += 54) {
              drawIsoLine(rx, oz + ewZ0 + 8, rx, oz + ewZ1 - 8, 0.95, cLine, 1.1);
            }
            for (let rz = oz + 36; rz < oz + TILE_H; rz += 54) {
              drawIsoLine(ox + nsX0 + 8, rz, ox + nsX1 - 8, rz, 0.95, cLine, 1.1);
            }
          }
          drawQuad(ox, oz + ewZ0, TILE_W, 6, 0.96, curbEdgeCol);
          drawQuad(ox, oz + ewZ1 - 6, TILE_W, 6, 0.96, curbEdgeCol);
          drawQuad(ox + nsX0, oz, 6, TILE_H, 0.96, curbEdgeCol);
          drawQuad(ox + nsX1 - 6, oz, 6, TILE_H, 0.96, curbEdgeCol);

          // 2. Authentic Regional Bike Lane Surface (Copenhagen Supercykelsti Blue, Amsterdam/Berlin Brick-Red, US/CN Green, Swiss Radweg!)
          const bikeCol =
            (svProf && svProf.bikeColOverride) ||
            (rStyle === "us" || rStyle === "cn"
              ? "#15803d"
              : rStyle === "nl"
              ? "#9a3412"
              : rStyle === "asia_modern"
              ? "#0f766e"
              : rwCity.bikeOutsideRoad
              ? "#7f5539"
              : "#424854");
          if (rwCity.bikeOutsideRoad) {
            // Raised European sidewalk-edge Radweg/Fietspad (wy = 4.35, outside narrow motor roadbed!)
            drawQuad(ox, oz + 322, nsX0 - 16, 24, 4.35, bikeCol);
            drawQuad(ox + nsX1 + 16, oz + 322, TILE_W - nsX1 - 16, 24, 4.35, bikeCol);
            drawQuad(ox, oz + 658, nsX0 - 16, 24, 4.35, bikeCol);
            drawQuad(ox + nsX1 + 16, oz + 658, TILE_W - nsX1 - 16, 24, 4.35, bikeCol);
            drawQuad(ox + 472, oz, 24, ewZ0 - 16, 4.36, bikeCol);
            drawQuad(ox + 472, oz + ewZ1 + 16, 24, TILE_H - ewZ1 - 16, 4.36, bikeCol);
            drawQuad(ox + 780, oz, 24, ewZ0 - 16, 4.36, bikeCol);
            drawQuad(ox + 780, oz + ewZ1 + 16, 24, TILE_H - ewZ1 - 16, 4.36, bikeCol);
          } else {
            const bkW = rwCity.extraCarLanes ? 50 : 42;
            drawQuad(ox, oz + ewZ0 + 6, TILE_W, bkW, 0.94, bikeCol);
            drawQuad(ox, oz + ewZ1 - 6 - bkW, TILE_W, bkW, 0.94, bikeCol);
            drawQuad(ox + nsX0 + 6, oz, bkW - 4, TILE_H, 0.95, bikeCol);
            drawQuad(ox + nsX1 - 6 - (bkW - 4), oz, bkW - 4, TILE_H, 0.95, bikeCol);
          }

          // 2b. Authentic Transit-Only BUS / BRT Carpet (Red in US/UK/HK/AU, Blue-Teal in CN/Asia!)
          const busTopZ = rwCity.extraCarLanes ? 338 : 352;
          const busH = rwCity.extraCarLanes ? 78 : 66;
          if (rStyle === "us" || rStyle === "uk") {
            drawQuad(ox, oz + busTopZ, TILE_W, busH, 0.94, "rgba(153, 27, 27, 0.42)");
            drawQuad(ox + 502, oz, 64, TILE_H, 0.95, "rgba(153, 27, 27, 0.42)");
          } else if (rStyle === "cn" || rStyle === "asia_modern") {
            drawQuad(ox, oz + busTopZ, TILE_W, busH, 0.94, "rgba(3, 105, 161, 0.36)");
            drawQuad(ox + 502, oz, 64, TILE_H, 0.95, "rgba(3, 105, 161, 0.36)");
          }

          // 3. Embedded Tram Trackbed OR Narrow European Cobble Median (non-tram EU) OR Wide US/CN Express Multi-Lane Asphalt!
          if (rwCity.narrowCenterDivider && !hasTramHere) {
            // Non-tram European cities: cozy cobblestone European center median strip making motor lanes visibly intimate!
            const medCol = prof.roadGround === "stgallen_red_plaza" ? "#913830" : "#9aa1ad";
            drawQuad(ox, oz + 426, nsX0 - 40, 86, 1.35, medCol, "#64748b");
            drawQuad(ox + nsX1 + 40, oz + 426, TILE_W - nsX1 - 40, 86, 1.35, medCol, "#64748b");
            drawQuad(ox + 574, oz, 74, ewZ0 - 40, 1.35, medCol, "#64748b");
            drawQuad(ox + 574, oz + ewZ1 + 40, 74, TILE_H - ewZ1 - 40, 1.35, medCol, "#64748b");
          } else {
            const tramBedCol = prof.roadGround === "stgallen_red_plaza" ? "#913830" : hasTramHere ? "#5e6672" : rwCity.extraCarLanes ? "#333a45" : "#4b525e";
            drawQuad(ox, oz + 418, TILE_W, 100, 0.96, tramBedCol);
            drawQuad(ox + 566, oz, 88, TILE_H, 0.97, tramBedCol);
          }

          // 4. Central 4-Way Intersection Surface [nsX0..nsX1] x [ewZ0..ewZ1]
          drawQuad(ox + nsX0, oz + ewZ0, nsX1 - nsX0, ewZ1 - ewZ0, 1.0, "#3b424d");

          if (rStyle !== "ch") {
            // --- AUTHENTIC GLOBAL CITY ROAD STRIPING (WIDE 6-8 LANE US/CN DOUBLE-YELLOW vs NARROW EU WHITE DASHED!) ---
            const useDoubleYellow = rStyle === "us" || rStyle === "cn" || rStyle === "asia_modern";
            drawIsoLine(ox, oz + ewZ0 + 6, ox + TILE_W, oz + ewZ0 + 6, 1.4, "#f8fafc", 1.8);
            if (!rwCity.bikeOutsideRoad) {
              drawIsoLine(ox, oz + busTopZ, ox + TILE_W, oz + busTopZ, 1.4, "#f8fafc", 2.4);
            }
            drawIsoLine(ox, oz + 418, ox + TILE_W, oz + 418, 1.4, rStyle === "cn" ? "#facc15" : "#f8fafc", 2.2);
            if (rwCity.extraCarLanes) {
              // Wide US / Chinese 6–8 lane grand boulevard dashed lane dividers!
              drawIsoLine(ox, oz + 468, ox + TILE_W, oz + 468, 1.4, "rgba(248, 250, 252, 0.78)", 1.9, [20, 16]);
              drawIsoLine(ox, oz + 518, ox + TILE_W, oz + 518, 1.4, "rgba(248, 250, 252, 0.86)", 2.0, [20, 16]);
              drawIsoLine(ox, oz + 648, ox + TILE_W, oz + 648, 1.4, "rgba(248, 250, 252, 0.78)", 1.9, [20, 16]);
            } else {
              drawIsoLine(ox, oz + 518, ox + TILE_W, oz + 518, 1.4, "#f8fafc", 2.0);
            }
            for (const [xa, xb] of [[ox, ox + 336], [ox + 428, ox + nsX0], [ox + nsX1, ox + 846], [ox + 938, ox + TILE_W]]) {
              if (xb <= xa) continue;
              if (useDoubleYellow) {
                drawIsoLine(xa, oz + 583, xb, oz + 583, 1.4, "#facc15", 2.1);
                drawIsoLine(xa, oz + 589, xb, oz + 589, 1.4, "#facc15", 2.1);
              } else {
                drawIsoLine(xa, oz + 586, xb, oz + 586, 1.4, "#f8fafc", 2.0, [18, 14]);
              }
            }
            if (!rwCity.bikeOutsideRoad) {
              drawIsoLine(ox, oz + ewZ1 - 6 - (rwCity.extraCarLanes ? 50 : 42), ox + TILE_W, oz + ewZ1 - 6 - (rwCity.extraCarLanes ? 50 : 42), 1.4, "#f8fafc", 2.4);
            }
            drawIsoLine(ox, oz + ewZ1 - 6, ox + TILE_W, oz + ewZ1 - 6, 1.4, "#f8fafc", 1.8);
            // N-S Global City Striping
            drawIsoLine(ox + nsX0 + 6, oz, ox + nsX0 + 6, oz + TILE_H, 1.4, "#f8fafc", 1.8);
            if (!rwCity.bikeOutsideRoad) {
              drawIsoLine(ox + nsX0 + 6 + (rwCity.extraCarLanes ? 46 : 38), oz, ox + nsX0 + 6 + (rwCity.extraCarLanes ? 46 : 38), oz + TILE_H, 1.4, "#f8fafc", 2.2);
            }
            drawIsoLine(ox + 566, oz, ox + 566, oz + TILE_H, 1.4, rStyle === "cn" ? "#facc15" : "#f8fafc", 2.0);
            if (rwCity.extraCarLanes) {
              drawIsoLine(ox + 610, oz, ox + 610, oz + TILE_H, 1.4, "rgba(248, 250, 252, 0.78)", 1.9, [20, 16]);
              drawIsoLine(ox + 654, oz, ox + 654, oz + TILE_H, 1.4, "rgba(248, 250, 252, 0.86)", 1.9, [20, 16]);
            } else {
              drawIsoLine(ox + 654, oz, ox + 654, oz + TILE_H, 1.4, "#f8fafc", 1.8);
            }
            for (const [za, zb] of [[oz, oz + 210], [oz + 294, oz + ewZ0], [oz + ewZ1, oz + 706], [oz + 790, oz + TILE_H]]) {
              if (zb <= za) continue;
              if (useDoubleYellow) {
                drawIsoLine(ox + 713, za, ox + 713, zb, 1.4, "#facc15", 2.1);
                drawIsoLine(ox + 719, za, ox + 719, zb, 1.4, "#facc15", 2.1);
              } else {
                drawIsoLine(ox + 716, za, ox + 716, zb, 1.4, "#f8fafc", 2.0, [18, 14]);
              }
            }
            if (!rwCity.bikeOutsideRoad) {
              drawIsoLine(ox + nsX1 - 6 - (rwCity.extraCarLanes ? 46 : 38), oz, ox + nsX1 - 6 - (rwCity.extraCarLanes ? 46 : 38), oz + TILE_H, 1.4, "#f8fafc", 2.2);
            }
            drawIsoLine(ox + nsX1 - 6, oz, ox + nsX1 - 6, oz + TILE_H, 1.4, "#f8fafc", 1.8);
            if (rStyle === "uk") {
              drawLaneLabel(ox + 398, oz + 622, svProf && svProf.id === "hongkong" ? "望右 LOOK RIGHT ►" : "LOOK RIGHT ►", "#f8fafc");
              drawLaneLabel(ox + 882, oz + 550, svProf && svProf.id === "hongkong" ? "◄ 慢駛 SLOW" : "◄ LOOK RIGHT", "#f8fafc");
            }
            // Authentic Global Street-View Intersection & Asphalt Specialties (Tokyo Scramble, Seoul Pink/Cyan Guides, HK/SG Yellow Box, London Zigzag, SF Box, Copenhagen Blue Bike, Reykjavík Rainbow, Dubai Salik, Sydney/Auckland Give Way!)
            if (svProf && svProf.roadSpecial) {
              const rsp = svProf.roadSpecial;
              if (rsp === "tokyo_scramble") {
                // Iconic Tokyo Shibuya Diagonal Scramble X-Crosswalk + "止まれ" Stop Stencil!
                for (let s = 0; s < 5; s++) {
                  const t = (s + 0.5) / 5;
                  const xA = ox + nsX0 + 24 + t * (nsX1 - nsX0 - 48);
                  const zA = oz + ewZ0 + 24 + t * (ewZ1 - ewZ0 - 48);
                  const zB = oz + ewZ1 - 24 - t * (ewZ1 - ewZ0 - 48);
                  drawIsoLine(xA - 18, zA + 12, xA + 18, zA - 12, 1.55, "#f8fafc", 5.5);
                  drawIsoLine(xA - 18, zB - 12, xA + 18, zB + 12, 1.55, "#f8fafc", 5.5);
                }
                drawLaneLabel(ox + 312, oz + 622, "止まれ", "#f8fafc");
                drawLaneLabel(ox + 952, oz + 552, "止まれ", "#f8fafc");
              } else if (rsp === "seoul_led_guides") {
                // Iconic Seoul Pink & Sky-Blue Painted Multi-Lane Intersection Navigation Guide Bands!
                drawIsoLine(ox + 260, oz + 552, ox + 980, oz + 552, 1.48, "rgba(236, 72, 153, 0.84)", 7.5);
                drawIsoLine(ox + 260, oz + 620, ox + 980, oz + 620, 1.48, "rgba(56, 189, 248, 0.84)", 7.5);
                drawIsoLine(ox + 686, oz + 180, ox + 686, oz + 810, 1.48, "rgba(56, 189, 248, 0.72)", 6.5);
              } else if (rsp === "hk_box_junction" || rsp === "sg_box_junction") {
                // Iconic Hong Kong & Singapore Yellow Crisscross Box Junction!
                const bx0 = ox + nsX0 + 20, bx1 = ox + nsX1 - 20;
                const bz0 = oz + ewZ0 + 20, bz1 = oz + ewZ1 - 20;
                drawIsoLine(bx0, bz0, bx1, bz0, 1.52, "#facc15", 2.4);
                drawIsoLine(bx1, bz0, bx1, bz1, 1.52, "#facc15", 2.4);
                drawIsoLine(bx1, bz1, bx0, bz1, 1.52, "#facc15", 2.4);
                drawIsoLine(bx0, bz1, bx0, bz0, 1.52, "#facc15", 2.4);
                for (let k = 0; k < 4; k++) {
                  const f = (k + 0.5) / 4;
                  drawIsoLine(bx0, bz0 + f * (bz1 - bz0), bx0 + f * (bx1 - bx0), bz0, 1.50, "rgba(250, 204, 21, 0.78)", 1.8);
                  drawIsoLine(bx0 + f * (bx1 - bx0), bz1, bx1, bz0 + f * (bz1 - bz0), 1.50, "rgba(250, 204, 21, 0.78)", 1.8);
                  drawIsoLine(bx0, bz0 + f * (bz1 - bz0), bx1 - f * (bx1 - bx0), bz1, 1.50, "rgba(250, 204, 21, 0.78)", 1.8);
                }
              } else if (rsp === "uk_zigzag") {
                // Classic London / Dublin White Zigzag Zebra Crossing Approach Lines!
                for (const [xa, xb] of [[ox + 286, ox + 362], [ox + 912, ox + 988]]) {
                  drawIsoLine(xa, oz + 526, (xa + xb) * 0.5, oz + 538, 1.5, "#f8fafc", 2.2);
                  drawIsoLine((xa + xb) * 0.5, oz + 538, xb, oz + 526, 1.5, "#f8fafc", 2.2);
                  drawIsoLine(xa, oz + 642, (xa + xb) * 0.5, oz + 630, 1.5, "#f8fafc", 2.2);
                  drawIsoLine((xa + xb) * 0.5, oz + 630, xb, oz + 642, 1.5, "#f8fafc", 2.2);
                }
              } else if (rsp === "cph_blue_bike") {
                // Iconic Copenhagen Bright-Blue Painted Supercykelsti Cycle Track Crossing the Intersection!
                drawQuad(ox + nsX0, oz + 324, nsX1 - nsX0, 24, 1.48, "rgba(2, 132, 199, 0.82)");
                drawQuad(ox + nsX0, oz + 656, nsX1 - nsX0, 24, 1.48, "rgba(2, 132, 199, 0.82)");
              } else if (rsp === "is_rainbow") {
                // Iconic Reykjavík 6-Color Skólavörðustígur Rainbow Street Stripes!
                const rCols = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6"];
                for (let ri = 0; ri < rCols.length; ri++) {
                  drawQuad(ox + nsX0 + 18, oz + ewZ0 + 48 + ri * 34, nsX1 - nsX0 - 36, 32, 1.46, rCols[ri]);
                }
              } else if (rsp === "sf_red_curb" || rsp === "nyc_box") {
                if (rsp === "sf_red_curb") {
                  drawIsoLine(ox + nsX0 + 24, oz + ewZ0 + 24, ox + nsX1 - 24, oz + ewZ1 - 24, 1.48, "rgba(248, 250, 252, 0.52)", 2.2);
                  drawIsoLine(ox + nsX1 - 24, oz + ewZ0 + 24, ox + nsX0 + 24, oz + ewZ1 - 24, 1.48, "rgba(248, 250, 252, 0.52)", 2.2);
                }
                drawLaneLabel(ox + 312, oz + 622, "SLOW", "#facc15");
              } else if (rsp === "dubai_salik") {
                drawIsoLine(ox, oz + 492, ox + TILE_W, oz + 492, 1.48, "#38bdf8", 3.4);
                drawLaneLabel(ox + 640, oz + 488, "SALIK • شارع", "#bae6fd");
              } else if (rsp === "au_giveway") {
                drawLaneLabel(ox + 398, oz + 622, "KEEP LEFT ►", "#f8fafc");
              }
            }
          } else {
            // --- CRISP AUTHENTIC NARROW SWISS ROAD STRIPING (E-W: White Randlinien, Raised Veloweg, Yellow BUS Lane & White Car Divider!) ---
            drawIsoLine(ox, oz + ewZ0 + 4, ox + TILE_W, oz + ewZ0 + 4, 1.4, "#f8fafc", 1.8);
            drawIsoLine(ox, oz + 346, ox + TILE_W, oz + 346, 4.4, "#facc15", 2.4, [14, 10]); // Iconic Swiss Yellow-Dashed Radweg Edge!
            drawIsoLine(ox, oz + 418, ox + TILE_W, oz + 418, 1.4, "#facc15", 2.4);           // Solid Yellow Swiss BUS Lane Line!
            drawIsoLine(ox, oz + 518, ox + TILE_W, oz + 518, 1.4, "#f8fafc", 2.0);           // Crisp White Tram/Car Separation Line!
            // White Dashed Center Line between opposite Car Lanes (breaks cleanly at West/East Traffic Islands & Roundabout!)
            drawIsoLine(ox, oz + 586, ox + 336, oz + 586, 1.4, "#f8fafc", 1.8, [16, 14]);
            drawIsoLine(ox + 428, oz + 586, ox + 636, oz + 586, 1.4, "#f8fafc", 1.8, [16, 14]);
            drawIsoLine(ox + 796, oz + 586, ox + 846, oz + 586, 1.4, "#f8fafc", 1.8, [16, 14]);
            drawIsoLine(ox + 938, oz + 586, ox + TILE_W, oz + 586, 1.4, "#f8fafc", 1.8, [16, 14]);
            drawIsoLine(ox, oz + ewZ1 - 4, ox + TILE_W, oz + ewZ1 - 4, 1.4, "#f8fafc", 1.8);
            drawIsoLine(ox, oz + 658, ox + TILE_W, oz + 658, 4.4, "#facc15", 2.4, [14, 10]); // South Yellow-Dashed Radweg Edge!

            // --- CRISP AUTHENTIC NARROW SWISS ROAD STRIPING (N-S) ---
            drawIsoLine(ox + nsX0 + 4, oz, ox + nsX0 + 4, oz + TILE_H, 1.4, "#f8fafc", 1.8);
            drawIsoLine(ox + 496, oz, ox + 496, oz + TILE_H, 4.4, "#facc15", 2.2, [14, 10]);
            drawIsoLine(ox + 566, oz, ox + 566, oz + TILE_H, 1.4, "#facc15", 2.4);
            drawIsoLine(ox + 654, oz, ox + 654, oz + TILE_H, 1.4, "#f8fafc", 1.8);
            drawIsoLine(ox + 716, oz, ox + 716, oz + 210, 1.4, "#f8fafc", 1.8, [16, 14]);
            drawIsoLine(ox + 716, oz + 294, ox + 716, oz + 508, 1.4, "#f8fafc", 1.8, [16, 14]);
            drawIsoLine(ox + 716, oz + 662, ox + 716, oz + 706, 1.4, "#f8fafc", 1.8, [16, 14]);
            drawIsoLine(ox + 716, oz + 790, ox + 716, oz + TILE_H, 1.4, "#f8fafc", 1.8, [16, 14]);
            drawIsoLine(ox + nsX1 - 4, oz, ox + nsX1 - 4, oz + TILE_H, 1.4, "#f8fafc", 1.8);
            drawIsoLine(ox + 780, oz, ox + 780, oz + TILE_H, 4.4, "#facc15", 2.2, [14, 10]);

            // --- AUTHENTIC SWISS ROUNDABOUT (KREISEL / GIRATOIRE) AT CAR INTERSECTION (ox+716, oz+586) — skip on open-air airports! ---
            if (!isAirportDistrictCell(dist, zone)) {
              drawSwissRoundaboutGround(ox + 716, oz + 586);
            }

            // --- AUTHENTIC SWISS YELLOW ZIG-ZAG BUS/TRAM STOP BAYS (HALTESTELLEN-ZICKZACKLINIE)! ---
            drawSwissBusZigZag(ox + 914, oz + 356, 162, 58, "x", 1.45);
            if (CELL_NS_ROAD[cellKey]) {
              drawSwissBusZigZag(ox + 506, oz + 178, 128, 56, "z", 1.45);
            }

            // --- AUTHENTIC SWISS "BLAUE ZONE" CURBSIDE BLUE PARKING BAYS ALONG WEST BOULEVARD SHOULDER (skip on airports!) ---
            if (!isAirportDistrictCell(dist, zone)) {
              drawSwissBlueZoneParking(ox + 78, oz + 658, 3, 1.35);
            }
          }

          // Clean Regional Asphalt Stencils (China 非机动车道/公交专用, Dutch FIETSPAD, US/UK BIKE LANE/BUS ONLY, Swiss VELO/BUS!)
          const cityHws = ZONE_HIGHWAYS[zone.id];
          const hwBadge =
            dist.subDistrict && dist.subDistrict.highway
              ? dist.subDistrict.highway.code
              : cityHws && cityHws.length > 0
              ? cityHws.map((h) => h.code).slice(0, 2).join("/")
              : null;
          const bikeTxt =
            rStyle === "cn"
              ? "🚲 非机动车道"
              : rStyle === "nl"
              ? "🚲 FIETSPAD"
              : rStyle === "ch"
              ? "🚲 VELO"
              : "🚲 BIKE LANE";
          const busTxt = rStyle === "cn" ? "公交专用 BUS" : rStyle === "ch" ? "BUS" : "BUS ONLY";
          const busCol = rStyle === "us" || rStyle === "uk" ? "#fecaca" : rStyle === "cn" || rStyle === "asia_modern" ? "#bae6fd" : "#facc15";
          for (const lx of [ox + 210, ox + 1120]) {
            drawLaneLabel(lx, oz + LANE_EW.ebikeN, bikeTxt, rStyle === "ch" ? "#facc15" : "#ffffff");
            drawLaneLabel(lx, oz + LANE_EW.bus, busTxt, busCol);
            drawLaneLabel(lx, oz + LANE_EW.carW, hwBadge ? `◄ ${hwBadge}` : "◄", rStyle !== "ch" ? "#fef08a" : hwBadge ? "#86efac" : "rgba(248, 250, 252, 0.78)");
            drawLaneLabel(lx, oz + LANE_EW.carE, hwBadge ? `${hwBadge} ►` : "►", rStyle !== "ch" ? "#fef08a" : hwBadge ? "#86efac" : "rgba(248, 250, 252, 0.78)");
            drawLaneLabel(lx, oz + LANE_EW.ebikeS, bikeTxt, rStyle === "ch" ? "#facc15" : "#ffffff");
          }
          drawLaneLabel(ox + LANE_NS.bus, oz + 145, busTxt, busCol);
          drawLaneLabel(ox + LANE_NS.ebikeW, oz + 145, "🚲", rStyle === "ch" ? "#facc15" : "#ffffff");
        }

        // Authentic Crosswalks dynamically sized to exact local road width (narrow EU zebra vs wide US/CN boulevard crossing!)
        const crosswalkCol = rStyle !== "ch" ? "#f8fafc" : "#facc15";
        if (isPedTram) {
          for (let zz = ewZ0 + 14; zz <= ewZ1 - 28; zz += 56) {
            drawQuad(ox + nsX0 - 34, oz + zz, 28, 20, 1.5, "#facc15");
            drawQuad(ox + nsX1 + 6, oz + zz, 28, 20, 1.5, "#facc15");
          }
          for (let xx = nsX0 + 14; xx <= nsX1 - 28; xx += 52) {
            drawQuad(ox + xx, oz + ewZ0 - 32, 20, 26, 1.5, "#facc15");
            drawQuad(ox + xx, oz + ewZ1 + 6, 20, 26, 1.5, "#facc15");
          }
        } else {
          for (let zz = ewZ0 + 12; zz <= ewZ1 - 24; zz += 44) {
            drawQuad(ox + 368, oz + zz, 28, 18, 1.5, crosswalkCol);
            drawQuad(ox + 878, oz + zz, 28, 18, 1.5, crosswalkCol);
          }
          const wCheck = getDistrictWaterInfo(zone, dist);
          for (let xx = nsX0 + 12; xx <= nsX1 - 24; xx += 44) {
            drawQuad(ox + xx, oz + 238, 18, 28, 1.5, crosswalkCol);
            drawQuad(ox + xx, oz + (wCheck ? 704 : 734), 18, 28, 1.5, crosswalkCol);
          }
          // Authentic Crisp White Traffic-Light Stop Lines (Limit Lines / Haltelinien)
          drawQuad(ox + 340, oz + 596, 6, 56, 1.55, "#f8fafc");
          drawQuad(ox + 926, oz + 520, 6, 56, 1.55, "#f8fafc");
          drawQuad(ox + 656, oz + 212, 50, 6, 1.55, "#f8fafc");
          drawQuad(ox + 726, oz + (wCheck ? 736 : 776), 50, 6, 1.55, "#f8fafc");
        }

        // District Center Medallion + Crisp City Name (enlarged & readable during zoomed-out scenic SBB aerial shots!)
        const mPt = Z.projectIso(dist.cx, dist.cz, 2, camX, camZ);
        if (mPt.sx > -200 - zp.x && mPt.sx < 1480 + zp.x && mPt.sy > -120 - zp.y && mPt.sy < 840 + zp.y) {
          ctx.save();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(mPt.sx, mPt.sy, 66, 33, 0, 0, Math.PI * 2);
          ctx.stroke();
          if (Z.drawCrispText) {
            const sName = (dist.subDistrict && dist.subDistrict.shortLabel) || (Z.getZoneShortName ? Z.getZoneShortName(zone) : zone.shortName);
            Z.drawCrispText(ctx, sName, mPt.sx, mPt.sy + 4, {
              size: camZoom < 0.68 ? 19 : 11.5,
              align: "center",
              color: camZoom < 0.68 ? "#fef08a" : "rgba(254, 240, 138, 0.78)",
              outline: "rgba(9, 13, 22, 0.85)",
              outlineWidth: camZoom < 0.68 ? 4.2 : 2.5
            });
          }
          ctx.restore();
        }

        // GIANT OPEN-AIR INTERNATIONAL AIRPORT APRON, 3 WIDEBODY GATE STANDS & FULL-WIDTH ACTIVE RUNWAY!
        // Covers the ENTIRE southern half of EVERY airport tile (oz+530..1040, FULL 1,280px width — IMMEDIATELY visible on spawn!)
        // and connects seamlessly with adjacent Airfield Expansion tiles to form a huge 2,560px–3,840px international airport!
        const isAirGround = isAirportDistrictCell(dist, zone);
        const waterInfo = getDistrictWaterInfo(zone, dist);
        if (isAirGround) {
          const rwyTag = getAirportRunwayTag(zone, dist);
          const apProfG = Z.getAirportTerminalProfile ? Z.getAirportTerminalProfile(zone, dist) : null;
          const gLbls = (apProfG && apProfG.gateLabels && apProfG.gateLabels.length >= 3) ? apProfG.gateLabels : ["GATE A1", "GATE A2", "GATE B1"];
          // 1. Massive Sunlit Concrete Gate Apron (ox..ox+1280, oz+530..798) — ZERO enclosing walls or cramped city blocks!
          drawQuad(ox, oz + 530, TILE_W, 270, 1.15, "#cbd5e1", "#64748b");
          drawIsoLine(ox, oz + 532, ox + TILE_W, oz + 532, 2.2, "#facc15", 3.6, [20, 14]); // Yellow Airside Apron Perimeter Stripe
          for (const [gx, gLbl] of [[ox + 228, gLbls[0]], [ox + 640, gLbls[1]], [ox + 1052, gLbls[2]]]) {
            drawIsoLine(gx - 155, oz + 648, gx + 155, oz + 648, 1.5, "#facc15", 3.4);
            drawIsoLine(gx, oz + 548, gx, oz + 792, 1.5, "#facc15", 2.8, [16, 12]);
            drawIsoLine(gx - 148, oz + 554, gx + 148, oz + 554, 1.5, "#ef4444", 2.2, [14, 10]);
            drawIsoLine(gx - 148, oz + 784, gx + 148, oz + 784, 1.5, "#ef4444", 2.2, [14, 10]);
            drawLaneLabel(gx, oz + 572, `✈ ${gLbl}`, "#0f172a", true, 2.0);
          }
          // 2. Full-Width Active International Asphalt Runway (oz+800..992) right across the open airport!
          const rwyBottom = waterInfo ? 986 : 996;
          drawQuad(ox, oz + 800, TILE_W, rwyBottom - 800, 1.25, "#262c36", "#94a3b8");
          drawIsoLine(ox, oz + 806, ox + TILE_W, oz + 806, 1.6, "#f8fafc", 3.2);
          drawIsoLine(ox, oz + rwyBottom - 6, ox + TILE_W, oz + rwyBottom - 6, 1.6, "#f8fafc", 3.2);
          drawIsoLine(ox + 140, oz + 894, ox + TILE_W - 140, oz + 894, 1.65, "#f8fafc", 4.4, [48, 36]);
          for (const endX of [ox + 24, ox + TILE_W - 88]) {
            for (let k = 0; k < 6; k++) {
              drawQuad(endX, oz + 816 + k * 27, 62, 13, 1.6, "#f8fafc");
            }
          }
          drawLaneLabel(ox + 165, oz + 894, rwyTag.left, "#ffffff", true, 2.3);
          drawLaneLabel(ox + TILE_W - 165, oz + 894, rwyTag.right, "#ffffff", true, 2.3);
          drawLaneLabel(ox + 640, oz + 826, `🛫 ${rwyTag.label}`, "#fef08a", true, 2.3);
          // Glowing Blue Apron Edge Lights & Runway Edge Beacons
          const rBlink = Math.floor(time / 480) % 2 === 0;
          for (let lx = ox + 72; lx < ox + TILE_W - 40; lx += 128) {
            const bl = Z.projectIso(lx, oz + 796, 2.6, camX, camZ);
            ctx.save();
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath(); ctx.arc(bl.sx, bl.sy, 3.0, 0, Math.PI * 2); ctx.fill();
            const rl = Z.projectIso(lx, oz + 804, 2.6, camX, camZ);
            ctx.fillStyle = rBlink ? "#fef08a" : "#ffffff";
            ctx.beginPath(); ctx.arc(rl.sx, rl.sy, 3.0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          }
          // Waterfront Airports (SFO / PVG / OSL): Reclaimed Concrete Seawall + Shimmering Bay/Sea right beyond the giant runway!
          if (waterInfo) {
            drawQuad(ox, oz + 988, TILE_W, TILE_H - 988, -6, waterInfo.color, "rgba(186, 230, 253, 0.55)");
            drawIsoLine(ox, oz + 987, ox + TILE_W, oz + 987, 2.8, "#e2e8f0", 3.6);
            drawLaneLabel(ox + 260, oz + 1016, `🌊 ${waterInfo.name}`, "rgba(224, 242, 254, 0.94)", true);
          }
        }

        // Real 3D Swiss Waterfronts (Brienzersee/Thunersee, Lake Lucerne, Lake Zürich, Lac Léman, Lake Lugano, Lake Zug, Bodensee, Rhine, Limmat!)
        // Includes a recessed 3D stone quay wall, crystal turquoise glacial shallows, deep Alpine azure basin & lakeside promenade railings!
        if (waterInfo && !isAirGround) {
          const isSwimmable = Boolean(zone.hasSwimmableLake);
          const paintLakeSegment = (wx0, segW) => {
            // 3D Stone Quay Wall dropping from promenade (wy=+2) down to recessed lake level (wy=-10)!
            if (Z.fillIsoWallU) {
              Z.fillIsoWallU(ctx, wx0, oz + 722, -10, segW, 12, "masonry_wall", camX, camZ, "rgba(15, 23, 42, 0.30)", "rgba(30, 41, 59, 0.45)");
            }
            // 3-Tier Glacial Depth Gradient: Shallow Turquoise -> Mid Alpine Azure -> Deep Cobalt Basin
            drawQuad(wx0, oz + 722, segW, 52, -8, "#0891b2", "rgba(186, 230, 253, 0.42)");
            drawQuad(wx0, oz + 774, segW, 122, -8.5, waterInfo.color);
            drawQuad(wx0, oz + 896, segW, TILE_H - 896, -9, "#075985");
            // Granite Quay Coping Stone & Gentle Lapping White Foam Line!
            drawIsoLine(wx0, oz + 721, wx0 + segW, oz + 721, 3.2, "#e2e8f0", 3.6);
            const foamShift = Math.sin(time * 0.004 + wx0 * 0.01) * 4;
            drawIsoLine(wx0 + 10, oz + 730 + foamShift * 0.4, wx0 + segW - 10, oz + 730 + foamShift * 0.4, -7.2, "rgba(224, 242, 254, 0.65)", 1.8, [18, 14]);
          };

          // ALWAYS leave the wide central N-S 3D Swiss Bridge (ox+424..856) dry & unobstructed across EVERY lake/river (both swimmable & scenic)!
          paintLakeSegment(ox, 424);
          paintLakeSegment(ox + 856, TILE_W - 856);
          // Elevated Stone Bridge Deck Paving + Granite Approach Curbs across the water (localZ 722..1040)!
          drawQuad(ox + 424, oz + 722, 32, TILE_H - 722, 4.4, "#cbd5e1", "rgba(15, 23, 42, 0.25)");
          drawQuad(ox + 824, oz + 722, 32, TILE_H - 722, 4.4, "#cbd5e1", "rgba(15, 23, 42, 0.25)");
          ctx.save();
          ctx.strokeStyle = "rgba(224, 242, 254, 0.46)";
          ctx.lineWidth = 1.7;
          const sh = Math.sin(time * 0.0025) * 20;
          for (let wz = oz + 760; wz < oz + TILE_H - 22; wz += 42) {
            for (let wx = ox + 36; wx < ox + TILE_W - 60; wx += 168) {
              if (wx > ox + 382 && wx < ox + 868) continue;
              const wA = Z.projectIso(wx + sh, wz, -7, camX, camZ);
              const wB = Z.projectIso(wx + sh + 54, wz, -7, camX, camZ);
              ctx.beginPath(); ctx.moveTo(wA.sx, wA.sy); ctx.lineTo(wB.sx, wB.sy); ctx.stroke();
            }
          }
          ctx.restore();
          drawLaneLabel(ox + 215, oz + 935, `🌊 ${waterInfo.name}`, "rgba(224, 242, 254, 0.94)", true);
        }
      }
    }

    // Pass 2: Natural Curved Heavy-Rail Ballast, Sweeping Railway Turnouts (Weichen & Gleisbögen — ZERO unnatural 90° '+' crosses!),
    // Buffer Stops (Prellbock) & Curved City Street Tram Turnouts!
    const rCol0 = Math.max(0, col0 - 1);
    const rCol1 = Math.min(GRID_COLS - 1, col1 + 1);
    const rRow0 = Math.max(0, row0 - 1);
    const rRow1 = Math.min(GRID_ROWS - 1, row1 + 1);

    // Cache heavy-rail topology per visible junction J(c, r) = (c * TILE_W + 34, r * TILE_H + 34)
    const railTopoCache = {};
    const getTopo = (cc, rr) => {
      const tk = `${cc}_${rr}`;
      if (!railTopoCache[tk]) railTopoCache[tk] = getCellRailTopology(cc, rr, zones);
      return railTopoCache[tk];
    };

    // Helper: Sweeping Curved Gravel Ballast Band along a 90° Railway Arc (radius R, band [R - 28 .. R + 28])
    const drawCurvedBallastArc = (cxA, czA, R, ang0, ang1, wyVal) => {
      const steps = 14;
      const rOut = R + 28;
      const rIn = Math.max(8, R - 28);
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const a = ang0 + ((ang1 - ang0) * i) / steps;
        const pt = Z.projectIso(cxA + Math.cos(a) * rOut, czA + Math.sin(a) * rOut, wyVal, camX, camZ);
        if (i === 0) ctx.moveTo(pt.sx, pt.sy);
        else ctx.lineTo(pt.sx, pt.sy);
      }
      for (let i = steps; i >= 0; i--) {
        const a = ang0 + ((ang1 - ang0) * i) / steps;
        const pt = Z.projectIso(cxA + Math.cos(a) * rIn, czA + Math.sin(a) * rIn, wyVal, camX, camZ);
        ctx.lineTo(pt.sx, pt.sy);
      }
      ctx.closePath();
      ctx.fillStyle = "#57534e";
      ctx.fill();
      ctx.strokeStyle = "#292524";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    };

    // Helper: Sweeping Parallel Double-Track Railway / Tram Curve (radial sleepers + twin steel rails + dark under-shadow!)
    const drawCurvedDoubleTrack = (cxA, czA, R, ang0, ang1, opts = {}) => {
      const halfSep0 = opts.halfSep0 !== undefined ? opts.halfSep0 : 15;
      const halfSep1 = opts.halfSep1 !== undefined ? opts.halfSep1 : halfSep0;
      const gaugeHalf = opts.gaugeHalf || 8;
      const isMaglev = Boolean(opts.isMaglev);
      const isTram = Boolean(opts.isTram);
      const wySleeper = isTram ? 1.85 : 2.45;
      const wyRail = isTram ? 2.25 : 2.85;
      const arcLen = Math.abs(ang1 - ang0) * R;
      const sleeperCount = Math.max(4, Math.round(arcLen / (isTram ? 46 : 36)));
      const curveSteps = Math.max(10, Math.round(arcLen / 16));

      ctx.save();
      // 1. Radially-oriented sleepers/ties perpendicular to the sweeping track curve
      ctx.strokeStyle = isTram
        ? "rgba(30, 41, 59, 0.30)"
        : isMaglev
        ? "rgba(14, 165, 233, 0.72)"
        : "rgba(41, 37, 36, 0.74)";
      ctx.lineWidth = isTram ? 2.4 : 3.4;
      for (const side of [-1, 1]) {
        for (let i = 1; i < sleeperCount; i++) {
          const t = i / sleeperCount;
          const a = ang0 + (ang1 - ang0) * t;
          const sep = halfSep0 + (halfSep1 - halfSep0) * t;
          const rTrack = R + side * sep;
          const tieHalf = isTram ? 11 : 11;
          const pA = Z.projectIso(cxA + Math.cos(a) * (rTrack - tieHalf), czA + Math.sin(a) * (rTrack - tieHalf), wySleeper, camX, camZ);
          const pB = Z.projectIso(cxA + Math.cos(a) * (rTrack + tieHalf), czA + Math.sin(a) * (rTrack + tieHalf), wySleeper, camX, camZ);
          ctx.beginPath();
          ctx.moveTo(pA.sx, pA.sy);
          ctx.lineTo(pB.sx, pB.sy);
          ctx.stroke();
        }
      }
      // 2. Twin gleaming parallel steel rails along both inner & outer curved tracks
      for (const side of [-1, 1]) {
        for (const railOff of [-gaugeHalf, gaugeHalf]) {
          // Under-rail shadow pass
          ctx.strokeStyle = isTram ? "rgba(15, 23, 42, 0.72)" : isMaglev ? "#0284c7" : "#1c1917";
          ctx.lineWidth = isTram ? 3.5 : 4.2;
          ctx.beginPath();
          for (let i = 0; i <= curveSteps; i++) {
            const t = i / curveSteps;
            const a = ang0 + (ang1 - ang0) * t;
            const sep = halfSep0 + (halfSep1 - halfSep0) * t;
            const rad = R + side * sep + railOff;
            const p = Z.projectIso(cxA + Math.cos(a) * rad, czA + Math.sin(a) * rad, wyRail, camX, camZ);
            if (i === 0) ctx.moveTo(p.sx, p.sy + 1);
            else ctx.lineTo(p.sx, p.sy + 1);
          }
          ctx.stroke();
          // Polished bright steel top edge pass
          ctx.strokeStyle = isTram ? "#e2e8f0" : isMaglev ? "#38bdf8" : "#f8fafc";
          ctx.lineWidth = isTram ? 1.55 : 1.8;
          ctx.beginPath();
          for (let i = 0; i <= curveSteps; i++) {
            const t = i / curveSteps;
            const a = ang0 + (ang1 - ang0) * t;
            const sep = halfSep0 + (halfSep1 - halfSep0) * t;
            const rad = R + side * sep + railOff;
            const p = Z.projectIso(cxA + Math.cos(a) * rad, czA + Math.sin(a) * rad, wyRail, camX, camZ);
            if (i === 0) ctx.moveTo(p.sx, p.sy);
            else ctx.lineTo(p.sx, p.sy);
          }
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    // Helper: Authentic Red-and-White Railway Buffer Stop (Prellbock) at dead-end terminal station tracks!
    const drawRailBufferStop = (bx, bz) => {
      if (Z.drawIsoTexturedBox) {
        Z.drawIsoTexturedBox(ctx, bx - 4, bz - 11, 2.5, 8, 22, 11, {
          topMat: "#ef4444", wallUMat: "#dc2626", wallVMat: "#f8fafc", shadow: false, strokeU: "#7f1d1d", strokeV: "#1e293b"
        }, camX, camZ);
      }
    };

    // Helper: Enumerate active curved heavy-rail turnout arcs for junction J(c, r)
    const getJunctionTurnArcs = (c, r, topo) => {
      const jx = c * TILE_W + 34;
      const jz = r * TILE_H + 34;
      const arcs = [];
      if (topo.hasTurnES) arcs.push({ cx: jx + topo.rES, cz: jz + topo.rES, R: topo.rES, a0: Math.PI, a1: Math.PI * 1.5 });
      if (topo.hasTurnWS) arcs.push({ cx: jx - topo.rWS, cz: jz + topo.rWS, R: topo.rWS, a0: -Math.PI * 0.5, a1: 0 });
      if (topo.hasTurnEN) arcs.push({ cx: jx + topo.rEN, cz: jz - topo.rEN, R: topo.rEN, a0: Math.PI * 0.5, a1: Math.PI });
      if (topo.hasTurnWN) arcs.push({ cx: jx - topo.rWN, cz: jz - topo.rWN, R: topo.rWN, a0: 0, a1: Math.PI * 0.5 });
      return arcs;
    };

    // Pass 2-Ballast: Trimmed Straight Heavy-Rail Gravel Beds + Curved Turnout Ballast Fillets (ZERO square corners or stub crosses!)
    // SHANGHAI GRADE SEPARATION: Shanghai Metro & Maglev NEVER run on ground-level gravel tracks like a street tram — skip surface ballast completely in Shanghai!
    if (!(ACTIVE_WORLD && ACTIVE_WORLD.isShanghaiMetro)) {
    for (let r = rRow0; r <= rRow1; r++) {
      for (let c = rCol0; c <= rCol1; c++) {
        const topo = getTopo(c, r);
        const ox = c * TILE_W;
        const oz = r * TILE_H;
        const ck = `${c}_${r}`;
        const dCell = DISTRICT_BY_CELL[ck];
        const lake = COUNTRYSIDE_LAKES[ck];
        const isBayC = ACTIVE_REGION_ID === "bay_area";
        const wcC = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
        const isHighAlpsC = !isBayC && !wcC && (r >= 8 || (c >= 15 && r >= 6) || (c >= 7 && c <= 14 && r >= 7));
        const balWy = dCell ? 0.9 : 2.0;

        // Straight E-W ballast span (trimmed cleanly at curve tangent points on BOTH ends!)
        if (topo.armE) {
          const nextE = topo.contE ? getTopo(c + 1, r) : null;
          const x0 = ox + 34 + topo.trimE;
          const x1 = topo.contE ? (c + 1) * TILE_W + 34 - nextE.trimW : ox + 1244;
          if (x1 > x0 + 2) {
            if (!dCell && (lake || isHighAlpsC) && Z.fillIsoWallU) {
              Z.fillIsoWallU(ctx, x0, oz + 62, -14, x1 - x0, 18, "zurich_limestone", camX, camZ, "rgba(30, 41, 59, 0.30)", "rgba(15, 23, 42, 0.45)");
              for (let ax = x0 + 75; ax < x1 - 75; ax += 150) {
                drawQuad(ax, oz + 62, 74, 10, -10, lake ? "#075985" : "#1e293b");
              }
            }
            drawQuad(x0, oz + 6, x1 - x0, 56, balWy, "#57534e", "#292524");
          }
        }
        // Straight N-S ballast span (trimmed cleanly at curve tangent points on BOTH ends!)
        if (topo.contS) {
          const nextS = getTopo(c, r + 1);
          const z0 = oz + 34 + topo.trimS;
          const z1 = (r + 1) * TILE_H + 34 - nextS.trimN;
          if (z1 > z0 + 2) {
            drawQuad(ox + 6, z0, 56, z1 - z0, 0.92, "#57534e", "#292524");
          }
        }
        // Curved railway turnout ballast arcs at junction J(c, r)
        for (const arc of getJunctionTurnArcs(c, r, topo)) {
          drawCurvedBallastArc(arc.cx, arc.cz, arc.R, arc.a0, arc.a1, balWy);
        }
      }
    }
    }

    // Pass 2-Rails: Street Tram Tracks + Curved Tram Turnouts + Heavy-Rail Straight & Curved Turnout Tracks!
    ctx.save();
    for (let r = row0; r <= row1; r++) {
      // 2a. Street Tram Lines + Sweeping R=128px Curved Tram Turnout Arcs (Gleisbögen) with Grooved Track Bed & Neighbor-Aware Trimming!
      for (let c = col0; c <= col1; c++) {
        const dist = DISTRICT_BY_CELL[`${c}_${r}`];
        if (!dist || !hasCityStreetTrams(zones[dist.zoneId])) continue;
        const tramTopo = getCellTramTopology(c, r, zones);
        const tCx = dist.ox + (LANE_NS.tramN + LANE_NS.tramS) * 0.5; // ox + 610
        const tCz = dist.oz + (LANE_EW.tramW + LANE_EW.tramE) * 0.5; // oz + 468
        const tR = tramTopo.turnR || 128;

        // Draw curved dark-slate grooved tramway bed beneath every active sweeping R=128px tram turnout arc so curves stand out crisply!
        const drawCurvedTramBed = (cxA, czA, R, ang0, ang1) => {
          const steps = 14;
          const rOut = R + 36;
          const rIn = Math.max(12, R - 36);
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const a = ang0 + ((ang1 - ang0) * i) / steps;
            const pt = Z.projectIso(cxA + Math.cos(a) * rOut, czA + Math.sin(a) * rOut, 1.35, camX, camZ);
            if (i === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          for (let i = steps; i >= 0; i--) {
            const a = ang0 + ((ang1 - ang0) * i) / steps;
            const pt = Z.projectIso(cxA + Math.cos(a) * rIn, czA + Math.sin(a) * rIn, 1.35, camX, camZ);
            ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.closePath();
          ctx.fillStyle = "rgba(43, 50, 61, 0.72)";
          ctx.fill();
          ctx.restore();
        };
        const tramArcs = [];
        if (tramTopo.hasTurnES) tramArcs.push({ cx: tCx + tR, cz: tCz + tR, a0: Math.PI, a1: Math.PI * 1.5, s0: 22, s1: 26 });
        if (tramTopo.hasTurnWS) tramArcs.push({ cx: tCx - tR, cz: tCz + tR, a0: -Math.PI * 0.5, a1: 0, s0: 26, s1: 22 });
        if (tramTopo.hasTurnEN) tramArcs.push({ cx: tCx + tR, cz: tCz - tR, a0: Math.PI * 0.5, a1: Math.PI, s0: 26, s1: 22 });
        if (tramTopo.hasTurnWN) tramArcs.push({ cx: tCx - tR, cz: tCz - tR, a0: 0, a1: Math.PI * 0.5, s0: 22, s1: 26 });
        for (const ta of tramArcs) {
          drawCurvedTramBed(ta.cx, ta.cz, tR, ta.a0, ta.a1);
        }

        // Straight E-W Tram Tracks (trimmed back cleanly to curve tangent points on L-corners / T-junction stems!)
        if (tramTopo.armW || tramTopo.armE) {
          const xA = tramTopo.armW ? dist.ox + 8 : (tramTopo.armN || tramTopo.armS ? tCx + tR : tCx - 160);
          const xB = tramTopo.armE ? dist.ox + TILE_W - 8 : (tramTopo.armN || tramTopo.armS ? tCx - tR : tCx + 160);
          if (xB > xA + 4) {
            for (const trackOff of [LANE_EW.tramW, LANE_EW.tramE]) {
              const railZ = r * TILE_H + trackOff;
              ctx.strokeStyle = "rgba(30, 41, 59, 0.34)";
              ctx.lineWidth = 2.6;
              for (let sx = xA; sx <= xB; sx += 54) {
                const sA = Z.projectIso(sx, railZ - 12, 1.8, camX, camZ);
                const sB = Z.projectIso(sx, railZ + 12, 1.8, camX, camZ);
                ctx.beginPath(); ctx.moveTo(sA.sx, sA.sy); ctx.lineTo(sB.sx, sB.sy); ctx.stroke();
              }
              for (const off of [-9, 9]) {
                const rA = Z.projectIso(xA, railZ + off, 2.2, camX, camZ);
                const rB = Z.projectIso(xB, railZ + off, 2.2, camX, camZ);
                ctx.strokeStyle = "rgba(15, 23, 42, 0.78)";
                ctx.lineWidth = 3.8;
                ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy + 1); ctx.lineTo(rB.sx, rB.sy + 1); ctx.stroke();
                ctx.strokeStyle = "#f1f5f9";
                ctx.lineWidth = 1.7;
                ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy); ctx.lineTo(rB.sx, rB.sy); ctx.stroke();
              }
            }
          }
        }
        // Straight N-S Tram Tracks (trimmed back cleanly to curve tangent points on waterfronts / L-corners / T-stems!)
        if (tramTopo.armN || tramTopo.armS) {
          const zA = tramTopo.armN ? dist.oz + 64 : (tramTopo.armW || tramTopo.armE ? tCz + tR : tCz - 160);
          const zB = tramTopo.armS ? dist.oz + TILE_H - 8 : (tramTopo.armW || tramTopo.armE ? tCz - tR : tCz + 160);
          if (zB > zA + 4) {
            for (const trackOff of [LANE_NS.tramN, LANE_NS.tramS]) {
              const railX = c * TILE_W + trackOff;
              ctx.strokeStyle = "rgba(30, 41, 59, 0.34)";
              ctx.lineWidth = 2.6;
              for (let sz = zA; sz <= zB; sz += 54) {
                const sA = Z.projectIso(railX - 11, sz, 1.8, camX, camZ);
                const sB = Z.projectIso(railX + 11, sz, 1.8, camX, camZ);
                ctx.beginPath(); ctx.moveTo(sA.sx, sA.sy); ctx.lineTo(sB.sx, sB.sy); ctx.stroke();
              }
              for (const off of [-8, 8]) {
                const rA = Z.projectIso(railX + off, zA, 2.2, camX, camZ);
                const rB = Z.projectIso(railX + off, zB, 2.2, camX, camZ);
                ctx.strokeStyle = "rgba(15, 23, 42, 0.78)";
                ctx.lineWidth = 3.8;
                ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy + 1); ctx.lineTo(rB.sx, rB.sy + 1); ctx.stroke();
                ctx.strokeStyle = "#f1f5f9";
                ctx.lineWidth = 1.7;
                ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy); ctx.lineTo(rB.sx, rB.sy); ctx.stroke();
              }
            }
          }
        }
        // Bold Sweeping R=128px Curved Street Tram Turnouts (Gleisbögen) connecting E-W & N-S tram corridors naturally!
        for (const ta of tramArcs) {
          drawCurvedDoubleTrack(ta.cx, ta.cz, tR, ta.a0, ta.a1, {
            isTram: true,
            halfSep0: ta.s0,
            halfSep1: ta.s1,
            gaugeHalf: 8.5
          });
        }
      }
    }

    // 2b. Trimmed Straight Heavy-Rail Double Tracks + Sweeping Curved Railway Turnouts + Terminal Buffer Stops!
    // SHANGHAI GRADE SEPARATION: NEVER draw ground-level railway tracks or surface Platform-2 sidings in Shanghai —
    // Shanghai Metro runs strictly on 56px Elevated Concrete Viaducts OR completely Underground!
    if (!(ACTIVE_WORLD && ACTIVE_WORLD.isShanghaiMetro)) {
    for (let r = rRow0; r <= rRow1; r++) {
      for (let c = rCol0; c <= rCol1; c++) {
        const topo = getTopo(c, r);
        const ox = c * TILE_W;
        const oz = r * TILE_H;
        const isMaglevGuide = Boolean(ACTIVE_WORLD.isShanghaiMetro && r === 4 && c >= 6);

        // Straight E-W double track (starts cleanly at J(c, r) + trimE, ends cleanly at J(c+1, r) - next.trimW or terminal buffer!)
        if (topo.armE) {
          const nextE = topo.contE ? getTopo(c + 1, r) : null;
          const xStart = ox + 34 + topo.trimE;
          const xEnd = topo.contE ? (c + 1) * TILE_W + 34 - nextE.trimW : ox + 1236;
          if (xEnd > xStart + 2) {
            for (const trackOff of [LANE_EW.trainW, LANE_EW.trainE]) {
              const railZ = oz + trackOff;
              ctx.strokeStyle = isMaglevGuide ? "rgba(14, 165, 233, 0.72)" : "rgba(41, 37, 36, 0.72)";
              ctx.lineWidth = 3.4;
              for (let sx = xStart + 16; sx <= xEnd - 10; sx += 42) {
                const sA = Z.projectIso(sx, railZ - 11, 2.4, camX, camZ);
                const sB = Z.projectIso(sx, railZ + 11, 2.4, camX, camZ);
                ctx.beginPath(); ctx.moveTo(sA.sx, sA.sy); ctx.lineTo(sB.sx, sB.sy); ctx.stroke();
              }
              for (const off of [-8, 8]) {
                const rA = Z.projectIso(xStart, railZ + off, 2.8, camX, camZ);
                const rB = Z.projectIso(xEnd, railZ + off, 2.8, camX, camZ);
                ctx.strokeStyle = isMaglevGuide ? "#0284c7" : "#1c1917";
                ctx.lineWidth = 4.2;
                ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy + 1); ctx.lineTo(rB.sx, rB.sy + 1); ctx.stroke();
                ctx.strokeStyle = isMaglevGuide ? "#38bdf8" : "#f8fafc";
                ctx.lineWidth = 1.8;
                ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy); ctx.lineTo(rB.sx, rB.sy); ctx.stroke();
              }
            }
            // Authentic red-and-white buffer stops (Prellbock) on dead-end terminal stations!
            if (!topo.contE) {
              drawRailBufferStop(xEnd, oz + LANE_EW.trainW);
              drawRailBufferStop(xEnd, oz + LANE_EW.trainE);
            }
            if (!topo.armW && !topo.armN && !topo.armS) {
              drawRailBufferStop(xStart, oz + LANE_EW.trainW);
              drawRailBufferStop(xStart, oz + LANE_EW.trainE);
            }
          }
        }

        // Straight N-S double track (starts cleanly at J(c, r) + trimS, ends cleanly at J(c, r+1) - next.trimN!)
        if (topo.contS) {
          const nextS = getTopo(c, r + 1);
          const zStart = oz + 34 + topo.trimS;
          const zEnd = (r + 1) * TILE_H + 34 - nextS.trimN;
          if (zEnd > zStart + 2) {
            for (const trackOff of [LANE_NS.trainN, LANE_NS.trainS]) {
              const railX = ox + trackOff;
              ctx.strokeStyle = "rgba(41, 37, 36, 0.72)";
              ctx.lineWidth = 3.4;
              for (let sz = zStart + 16; sz <= zEnd - 10; sz += 42) {
                const sA = Z.projectIso(railX - 11, sz, 2.4, camX, camZ);
                const sB = Z.projectIso(railX + 11, sz, 2.4, camX, camZ);
                ctx.beginPath(); ctx.moveTo(sA.sx, sA.sy); ctx.lineTo(sB.sx, sB.sy); ctx.stroke();
              }
              for (const off of [-8, 8]) {
                const rA = Z.projectIso(railX + off, zStart, 2.8, camX, camZ);
                const rB = Z.projectIso(railX + off, zEnd, 2.8, camX, camZ);
                ctx.strokeStyle = "#1c1917";
                ctx.lineWidth = 4.2;
                ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy + 1); ctx.lineTo(rB.sx, rB.sy + 1); ctx.stroke();
                ctx.strokeStyle = "#f8fafc";
                ctx.lineWidth = 1.8;
                ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy); ctx.lineTo(rB.sx, rB.sy); ctx.stroke();
              }
            }
          }
        }

        // Sweeping Curved Double-Track Railway Turnouts (Weichen & Gleisbögen) at junction J(c, r) + Yellow/Black Curve Chevron Markers!
        for (const arc of getJunctionTurnArcs(c, r, topo)) {
          drawCurvedDoubleTrack(arc.cx, arc.cz, arc.R, arc.a0, arc.a1, {
            halfSep0: 15,
            halfSep1: 15,
            gaugeHalf: 8,
            isMaglev: isMaglevGuide
          });
          // Crisp Railway Curve Chevron Markers along outer ballast shoulder so sweeping curves pop clearly!
          for (const frac of [0.28, 0.50, 0.72]) {
            const angM = arc.a0 + (arc.a1 - arc.a0) * frac;
            const mPt = Z.projectIso(arc.cx + Math.cos(angM) * (arc.R + 30), arc.cz + Math.sin(angM) * (arc.R + 30), 6, camX, camZ);
            ctx.save();
            ctx.fillStyle = "#facc15";
            ctx.strokeStyle = "#0f172a";
            ctx.lineWidth = 1.2;
            ctx.fillRect(mPt.sx - 4.5, mPt.sy - 6, 9, 7);
            ctx.strokeRect(mPt.sx - 4.5, mPt.sy - 6, 9, 7);
            ctx.restore();
          }
        }

        // GRAND SWEEPING CURVED STATION-THROAT TURNOUT (Gleisvorfeld / Platform 2 S-Curve Siding) right in the wide-open central gap (ox+436..848)
        // of EVERY heavy-rail city station — IMMEDIATELY visible at the top-center of your screen on arrival in Zürich HB, Basel, Bern, St. Gallen, Oslo, Shanghai, etc.!
        if (topo.isCityRail) {
          const sR = 128;
          // Curved gravel ballast + twin gleaming steel rails sweeping smoothly south off main track (ox+436, oz+49) into Platform 2 siding (oz+154, ox+678..846)!
          const curvePts = [];
          const p0x = ox + 436, p0z = oz + LANE_EW.trainE; // (436, 49)
          const p1x = ox + 558, p1z = oz + LANE_EW.trainE; // Tangent horizontal control 1
          const p2x = ox + 564, p2z = oz + 154;            // Tangent horizontal control 2
          const p3x = ox + 686, p3z = oz + 154;            // Merges smoothly horizontal at (686, 154)!
          const sSteps = 18;
          for (let si = 0; si <= sSteps; si++) {
            const t = si / sSteps;
            const u = 1 - t;
            const x = u * u * u * p0x + 3 * u * u * t * p1x + 3 * u * t * t * p2x + t * t * t * p3x;
            const z = u * u * u * p0z + 3 * u * u * t * p1z + 3 * u * t * t * p2z + t * t * t * p3z;
            const tx = 3 * u * u * (p1x - p0x) + 6 * u * t * (p2x - p1x) + 3 * t * t * (p3x - p2x);
            const tz = 3 * u * u * (p1z - p0z) + 6 * u * t * (p2z - p1z) + 3 * t * t * (p3z - p2z);
            const tLen = Math.hypot(tx, tz) || 1;
            curvePts.push({ x, z, nx: -tz / tLen, nz: tx / tLen });
          }
          // Append straight Platform Track 2 bay (ox+686 .. ox+842, oz+154)
          curvePts.push({ x: ox + 764, z: oz + 154, nx: 0, nz: 1 });
          curvePts.push({ x: ox + 842, z: oz + 154, nx: 0, nz: 1 });
          // 1. Curved Gravel Ballast Band
          ctx.save();
          ctx.beginPath();
          for (let i = 0; i < curvePts.length; i++) {
            const pt = Z.projectIso(curvePts[i].x + curvePts[i].nx * 18, curvePts[i].z + curvePts[i].nz * 18, 1.5, camX, camZ);
            if (i === 0) ctx.moveTo(pt.sx, pt.sy); else ctx.lineTo(pt.sx, pt.sy);
          }
          for (let i = curvePts.length - 1; i >= 0; i--) {
            const pt = Z.projectIso(curvePts[i].x - curvePts[i].nx * 18, curvePts[i].z - curvePts[i].nz * 18, 1.5, camX, camZ);
            ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.closePath();
          ctx.fillStyle = "#57534e";
          ctx.fill();
          ctx.strokeStyle = "#292524";
          ctx.lineWidth = 1.3;
          ctx.stroke();
          // 2. Radially-oriented wooden sleepers along the sweeping S-curve turnout
          ctx.strokeStyle = isMaglevGuide ? "rgba(14, 165, 233, 0.72)" : "rgba(41, 37, 36, 0.78)";
          ctx.lineWidth = 3.2;
          for (let i = 1; i < curvePts.length; i++) {
            const cp = curvePts[i];
            const sA = Z.projectIso(cp.x - cp.nx * 11, cp.z - cp.nz * 11, 2.35, camX, camZ);
            const sB = Z.projectIso(cp.x + cp.nx * 11, cp.z + cp.nz * 11, 2.35, camX, camZ);
            ctx.beginPath(); ctx.moveTo(sA.sx, sA.sy); ctx.lineTo(sB.sx, sB.sy); ctx.stroke();
          }
          // 3. Twin Gleaming Curved Steel Rails along the S-curve turnout + Platform 2 Buffer Stop!
          for (const rOff of [-8, 8]) {
            ctx.strokeStyle = isMaglevGuide ? "#0284c7" : "#1c1917";
            ctx.lineWidth = 4.2;
            ctx.beginPath();
            for (let i = 0; i < curvePts.length; i++) {
              const pt = Z.projectIso(curvePts[i].x + curvePts[i].nx * rOff, curvePts[i].z + curvePts[i].nz * rOff, 2.75, camX, camZ);
              if (i === 0) ctx.moveTo(pt.sx, pt.sy + 1); else ctx.lineTo(pt.sx, pt.sy + 1);
            }
            ctx.stroke();
            ctx.strokeStyle = isMaglevGuide ? "#38bdf8" : "#f8fafc";
            ctx.lineWidth = 1.85;
            ctx.beginPath();
            for (let i = 0; i < curvePts.length; i++) {
              const pt = Z.projectIso(curvePts[i].x + curvePts[i].nx * rOff, curvePts[i].z + curvePts[i].nz * rOff, 2.75, camX, camZ);
              if (i === 0) ctx.moveTo(pt.sx, pt.sy); else ctx.lineTo(pt.sx, pt.sy);
            }
            ctx.stroke();
          }
          ctx.restore();
          drawRailBufferStop(ox + 842, oz + 154);
          void sR;
        }
      }
    }
    }
    ctx.restore();

    // Pass 3a: ELEVATED HIGH-BRIDGE CAST GROUND SHADOWS & CONCRETE PIERS (桥墩) — Drawn BEFORE Ground-Layer Entities
    // so ground walkers, enemies & SBB trains visibly pass BETWEEN concrete piers UNDERNEATH the elevated bridge deck!
    const drawViaductPierGround = (px, pz, topY, baseY) => {
      const hCol = Math.max(8, topY - baseY);
      if (Z.drawIsoTexturedBox) {
        Z.drawIsoTexturedBox(ctx, px - 18, pz - 18, baseY, 36, 36, Math.max(4, hCol - 8), {
          topMat: "#cbd5e1", wallUMat: "#cbd5e1", wallVMat: "#94a3b8", shadow: baseY >= 0, strokeU: "#475569", strokeV: "#334155"
        }, camX, camZ);
        Z.drawIsoTexturedBox(ctx, px - 24, pz - 24, topY - 8, 48, 48, 8, {
          topMat: "#e2e8f0", wallUMat: "#cbd5e1", wallVMat: "#94a3b8", shadow: false, strokeU: "#475569", strokeV: "#334155"
        }, camX, camZ);
      }
    };
    const rwViaG = getLocalRoadWidthSpec(ACTIVE_REGION_ID);
    const gVz0 = rwViaG.viaEwZ0;
    const gVz1 = rwViaG.viaEwZ1;
    const gVx0 = rwViaG.viaNsX0;
    const gVx1 = rwViaG.viaNsX1;
    const gHubW = gVx1 - gVx0;
    const gHubD = gVz1 - gVz0;
    for (let r = row0; r <= row1; r++) {
      for (let c = col1; c >= col0; c--) {
        if (!isElevatedViaductCell(c, r)) continue;
        const ck = `${c}_${r}`;
        const ox = c * TILE_W;
        const oz = r * TILE_H;
        const conn = getCellRoadConnections(c, r);
        const lake = COUNTRYSIDE_LAKES[ck];
        const pierBaseY = lake ? -10 : 0;
        const shCol = "rgba(9, 13, 22, 0.34)";
        // Elevated High-Bridge Cast Ground Shadow (wy = 1.1)
        drawQuad(ox + gVx0 + 38, oz + gVz0 + 26, gHubW, gHubD, 1.1, shCol);
        if (conn.connW) drawQuad(ox + (conn.rampW ? 70 : 0) + 38, oz + gVz0 + 26, gVx0 - (conn.rampW ? 70 : 0), gHubD, 1.1, shCol);
        if (conn.connE) drawQuad(ox + gVx1 + 38, oz + gVz0 + 26, (TILE_W - gVx1) - (conn.rampE ? 70 : 0), gHubD, 1.1, shCol);
        if (conn.connN) drawQuad(ox + gVx0 + 38, oz + (conn.rampN ? 70 : 0) + 26, gHubW, gVz0 - (conn.rampN ? 70 : 0), 1.1, shCol);
        if (conn.connS) drawQuad(ox + gVx0 + 38, oz + gVz1 + 26, gHubW, (TILE_H - gVz1) - (conn.rampS ? 70 : 0), 1.1, shCol);
        // Reinforced 3D Concrete Bridge Piers (桥墩)
        const pierY = VIADUCT_DECK_H - 12;
        for (const pr of getViaductPierPositions(c, r)) {
          drawViaductPierGround(pr.x, pr.z, pierY, pierBaseY);
        }
      }
    }

    // Pass 3a-Shanghai: ELEVATED SHANGHAI METRO & MAGLEV RAIL VIADUCT GROUND SHADOWS & CONCRETE T-PIERS (轨交高架桥墩)!
    // Drawn BEFORE ground-layer entities so pedestrians, cars, buses & the hero pass cleanly UNDERNEATH the 56px elevated rail bridge!
    if (ACTIVE_WORLD && ACTIVE_WORLD.isShanghaiMetro) {
      const shPierTop = SH_METRO_VIADUCT_H - 12;
      const shShadowCol = "rgba(9, 13, 22, 0.30)";
      const drawShRailPier = (px, pz, baseY) => {
        const hCol = Math.max(8, shPierTop - baseY);
        if (Z.drawIsoTexturedBox) {
          Z.drawIsoTexturedBox(ctx, px - 12, pz - 12, baseY, 24, 24, Math.max(4, hCol - 8), {
            topMat: "#cbd5e1", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: baseY >= 0, strokeU: "#475569", strokeV: "#334155"
          }, camX, camZ);
          Z.drawIsoTexturedBox(ctx, px - 22, pz - 22, shPierTop - 8, 44, 44, 8, {
            topMat: "#f1f5f9", wallUMat: "#cbd5e1", wallVMat: "#94a3b8", shadow: false, strokeU: "#475569", strokeV: "#334155"
          }, camX, camZ);
        }
      };
      for (let r = rRow0; r <= rRow1; r++) {
        for (let c = rCol1; c >= rCol0; c--) {
          const hasEwEl = isShanghaiElevatedRailCorridor(c, r, "x");
          const hasNsEl = isShanghaiElevatedRailCorridor(c, r, "z");
          if (!hasEwEl && !hasNsEl) continue;
          const ox = c * TILE_W;
          const oz = r * TILE_H;
          const lake = COUNTRYSIDE_LAKES[`${c}_${r}`];
          const pBase = lake ? -10 : 0;
          if (hasEwEl) {
            drawQuad(ox + 34, oz + 34, TILE_W, 52, 1.08, shShadowCol);
            // Place concrete T-piers cleanly outside the central N-S roadway (ox+430..880) so cars/buses flow unobstructed below!
            for (const lx of [140, 360, 940, 1160]) {
              drawShRailPier(ox + lx, oz + 34, pBase);
            }
          }
          if (hasNsEl) {
            drawQuad(ox + 34, oz + 34, 52, TILE_H, 1.08, shShadowCol);
            // Place concrete T-piers cleanly outside the central E-W roadway (oz+270..750) so street traffic flows unobstructed below!
            for (const lz of [160, 820, 980]) {
              drawShRailPier(ox + 34, oz + lz, pBase);
            }
          }
        }
      }
    }
  }

  // Pass 3b: TRUE 3D ELEVATED HIGH-BRIDGE DECKS (高架桥面) — Per-Cell Depth-Sorted!
  // Ensures elevated highways behind skyscrapers (North/East) NEVER clip over taller city towers/landmarks,
  // while STILL cleanly roofing over ground-layer entities walking underneath and supporting upper-layer cars on top!
  function createViaductDeckDrawer(ctx, camX, camZ, time) {
    const Z = window.ZCR;
    if (!Z || !Z.projectIso) return null;
    const zp = Z.getZoomCullPad ? Z.getZoomCullPad() : { x: 0, y: 0 };

    const drawLaneLabel = (wx, wz, txt, color, big = false, altY = 1.6) => {
      const pt = Z.projectIso(wx, wz, altY, camX, camZ);
      if (pt.sx < -160 - zp.x || pt.sx > 1440 + zp.x || pt.sy < -80 - zp.y || pt.sy > 800 + zp.y) return;
      if (Z.drawCrispText) {
        Z.drawCrispText(ctx, txt, pt.sx, pt.sy, {
          size: big ? 11.5 : 8.5,
          align: "center",
          family: Z.FONT_MONO,
          color,
          outline: "rgba(9, 13, 22, 0.72)",
          outlineWidth: 2
        });
      }
    };
    const drawPoly3D = (pts, fillCol, strokeCol = null, lw = 1.2) => {
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const pp = Z.projectIso(pts[i][0], pts[i][1], pts[i][2], camX, camZ);
        if (i === 0) ctx.moveTo(pp.sx, pp.sy);
        else ctx.lineTo(pp.sx, pp.sy);
      }
      ctx.closePath();
      ctx.fillStyle = fillCol;
      ctx.fill();
      if (strokeCol) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = lw;
        ctx.stroke();
      }
      ctx.restore();
    };
    const drawLine3D = (x0, z0, y0, x1, z1, y1, color, lw, dash = null) => {
      const a = Z.projectIso(x0, z0, y0, camX, camZ);
      const b = Z.projectIso(x1, z1, y1, camX, camZ);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
      ctx.restore();
    };
    const drawViaductParapetU = (x0, x1, z0, z1, y0, y1, isUS) => {
      const ph = 7.5;
      drawPoly3D([[x0, z1, y0], [x1, z1, y1], [x1, z1, y1 + ph], [x0, z1, y0 + ph]], "#cbd5e1", "#475569", 1.1);
      drawPoly3D([[x0, z0, y0 + ph], [x1, z0, y1 + ph], [x1, z1, y1 + ph], [x0, z1, y0 + ph]], "#e2e8f0", "#64748b", 1.0);
      drawLine3D(x0 + 8, (z0 + z1) * 0.5, y0 + ph + 0.6, x1 - 8, (z0 + z1) * 0.5, y1 + ph + 0.6, isUS ? "#facc15" : "#15803d", 2.0, [18, 22]);
    };
    const drawViaductParapetV = (x0, x1, z0, z1, y0, y1, isUS) => {
      const ph = 7.5;
      drawPoly3D([[x0, z0, y0], [x0, z1, y1], [x0, z1, y1 + ph], [x0, z0, y0 + ph]], "#94a3b8", "#334155", 1.1);
      drawPoly3D([[x0, z0, y0 + ph], [x1, z0, y0 + ph], [x1, z1, y1 + ph], [x0, z1, y1 + ph]], "#e2e8f0", "#64748b", 1.0);
      drawLine3D((x0 + x1) * 0.5, z0 + 8, y0 + ph + 0.6, (x0 + x1) * 0.5, z1 - 8, y1 + ph + 0.6, isUS ? "#facc15" : "#15803d", 2.0, [18, 22]);
    };
    const rwVia = getLocalRoadWidthSpec(ACTIVE_REGION_ID);
    const vz0 = rwVia.viaEwZ0;
    const vz1 = rwVia.viaEwZ1;
    const vx0 = rwVia.viaNsX0;
    const vx1 = rwVia.viaNsX1;
    const isWideVia = rwVia.tier === "wide_us_cn";

    const drawViaductEWSegment = (x0, x1, oz, y0, y1, isRamp, hwStyle, drawMedian) => {
      const girderH = 12;
      const isUS = Boolean(hwStyle && hwStyle.usStyle);
      const b0 = Math.max(0, y0 - girderH);
      const b1 = Math.max(0, y1 - girderH);
      drawPoly3D(
        [[x0, oz + vz1, isRamp ? 0 : b0], [x1, oz + vz1, isRamp ? 0 : b1], [x1, oz + vz1, y1], [x0, oz + vz1, y0]],
        "#cbd5e1",
        "#475569",
        1.3
      );
      if (!isRamp) {
        drawPoly3D(
          [[x0, oz + vz1, b0], [x1, oz + vz1, b1], [x1, oz + vz1, b1 + 4.5], [x0, oz + vz1, b0 + 4.5]],
          "#64748b",
          null
        );
      }
      drawPoly3D(
        [[x0, oz + vz0, y0], [x1, oz + vz0, y1], [x1, oz + vz1, y1], [x0, oz + vz1, y0]],
        "#2d3440",
        "#1e293b",
        1.0
      );
      drawLine3D(x0, oz + vz0 + 16, y0 + 0.7, x1, oz + vz0 + 16, y1 + 0.7, "#f8fafc", 2.2);
      if (isWideVia) {
        for (const lz of [348, 412, 474, 532, 642, 682]) {
          drawLine3D(x0, oz + lz, y0 + 0.7, x1, oz + lz, y1 + 0.7, "rgba(248, 250, 252, 0.80)", 1.8, [22, 18]);
        }
      } else {
        drawLine3D(x0, oz + 436, y0 + 0.7, x1, oz + 436, y1 + 0.7, "rgba(248, 250, 252, 0.75)", 1.8, [22, 18]);
        drawLine3D(x0, oz + 518, y0 + 0.7, x1, oz + 518, y1 + 0.7, "#f8fafc", 1.8, [22, 18]);
        if (vz1 >= 682) {
          drawLine3D(x0, oz + 654, y0 + 0.7, x1, oz + 654, y1 + 0.7, "rgba(248, 250, 252, 0.75)", 1.8, [22, 18]);
        }
      }
      drawLine3D(x0, oz + vz1 - 16, y0 + 0.7, x1, oz + vz1 - 16, y1 + 0.7, "#f8fafc", 2.2);
      if (drawMedian) {
        drawPoly3D(
          [[x0, oz + 592, y0], [x1, oz + 592, y1], [x1, oz + 592, y1 + 6], [x0, oz + 592, y0 + 6]],
          "#94a3b8", "#475569", 0.9
        );
        drawPoly3D(
          [[x0, oz + 580, y0 + 6], [x1, oz + 580, y1 + 6], [x1, oz + 592, y1 + 6], [x0, oz + 592, y0 + 6]],
          "#e2e8f0", "#64748b", 0.9
        );
        drawLine3D(x0, oz + 586, y0 + 6.5, x1, oz + 586, y1 + 6.5, isUS || isWideVia ? "#facc15" : "#ffffff", 1.6, [14, 20]);
      }
      drawViaductParapetU(x0, x1, oz + vz0, oz + vz0 + 10, y0, y1, isUS);
      drawViaductParapetU(x0, x1, oz + vz1 - 10, oz + vz1, y0, y1, isUS);
    };
    const drawViaductNSSegment = (ox, z0, z1, y0, y1, isRamp, hwStyle, drawMedian) => {
      const girderH = 12;
      const isUS = Boolean(hwStyle && hwStyle.usStyle);
      const b0 = Math.max(0, y0 - girderH);
      const b1 = Math.max(0, y1 - girderH);
      drawPoly3D(
        [[ox + vx0, z0, isRamp ? 0 : b0], [ox + vx0, z1, isRamp ? 0 : b1], [ox + vx0, z1, y1], [ox + vx0, z0, y0]],
        "#94a3b8",
        "#334155",
        1.3
      );
      if (!isRamp) {
        drawPoly3D(
          [[ox + vx0, z0, b0], [ox + vx0, z1, b1], [ox + vx0, z1, b1 + 4.5], [ox + vx0, z0, b0 + 4.5]],
          "#475569",
          null
        );
      }
      drawPoly3D(
        [[ox + vx0, z0, y0], [ox + vx1, z0, y0], [ox + vx1, z1, y1], [ox + vx0, z1, y1]],
        "#2d3440",
        "#1e293b",
        1.0
      );
      drawLine3D(ox + vx0 + 16, z0, y0 + 0.7, ox + vx0 + 16, z1, y1 + 0.7, "#f8fafc", 2.2);
      if (isWideVia) {
        for (const lx of [504, 566, 620, 666, 768]) {
          drawLine3D(ox + lx, z0, y0 + 0.7, ox + lx, z1, y1 + 0.7, "rgba(248, 250, 252, 0.80)", 1.8, [22, 18]);
        }
      } else {
        drawLine3D(ox + 580, z0, y0 + 0.7, ox + 580, z1, y1 + 0.7, "rgba(248, 250, 252, 0.75)", 1.8, [22, 18]);
        drawLine3D(ox + 654, z0, y0 + 0.7, ox + 654, z1, y1 + 0.7, "#f8fafc", 1.8, [22, 18]);
        if (vx1 >= 804) {
          drawLine3D(ox + 778, z0, y0 + 0.7, ox + 778, z1, y1 + 0.7, "rgba(248, 250, 252, 0.75)", 1.8, [22, 18]);
        }
      }
      drawLine3D(ox + vx1 - 16, z0, y0 + 0.7, ox + vx1 - 16, z1, y1 + 0.7, "#f8fafc", 2.2);
      if (drawMedian) {
        drawPoly3D(
          [[ox + 710, z0, y0], [ox + 710, z1, y1], [ox + 710, z1, y1 + 6], [ox + 710, z0, y0 + 6]],
          "#64748b", "#334155", 0.9
        );
        drawPoly3D(
          [[ox + 710, z0, y0 + 6], [ox + 722, z0, y0 + 6], [ox + 722, z1, y1 + 6], [ox + 710, z1, y1 + 6]],
          "#e2e8f0", "#64748b", 0.9
        );
        drawLine3D(ox + 716, z0, y0 + 6.5, ox + 716, z1, y1 + 6.5, isUS || isWideVia ? "#facc15" : "#ffffff", 1.6, [14, 20]);
      }
      drawViaductParapetV(ox + vx0, ox + vx0 + 10, z0, z1, y0, y1, isUS);
      drawViaductParapetV(ox + vx1 - 10, ox + vx1, z0, z1, y0, y1, isUS);
    };

    const drawHighwayCell = (c, r) => {
      if (!isElevatedViaductCell(c, r)) return;
      const ck = `${c}_${r}`;
      const ox = c * TILE_W;
      const oz = r * TILE_H;
      const conn = getCellRoadConnections(c, r);
      const hwEW = CELL_HIGHWAY_EW[ck];
      const hwNS = CELL_HIGHWAY_NS[ck];
      const hwMain = hwEW || hwNS;
      const isUS = Boolean(hwMain && hwMain.usStyle);
      const H = VIADUCT_DECK_H;
      const R = VIADUCT_RAMP_LEN;

      if (conn.connN) {
        if (conn.rampN) {
          drawViaductNSSegment(ox, oz, oz + R, 0, H, true, hwNS || hwMain, true);
          drawViaductNSSegment(ox, oz + R, oz + vz0, H, H, false, hwNS || hwMain, true);
        } else {
          drawViaductNSSegment(ox, oz, oz + vz0, H, H, false, hwNS || hwMain, true);
        }
      }
      if (conn.connE) {
        if (conn.rampE) {
          drawViaductEWSegment(ox + vx1, ox + TILE_W - R, oz, H, H, false, hwEW || hwMain, true);
          drawViaductEWSegment(ox + TILE_W - R, ox + TILE_W, oz, H, 0, true, hwEW || hwMain, true);
        } else {
          drawViaductEWSegment(ox + vx1, ox + TILE_W, oz, H, H, false, hwEW || hwMain, true);
        }
      }

      if (!conn.connS) {
        drawPoly3D([[ox + vx0, oz + vz1, H - 12], [ox + vx1, oz + vz1, H - 12], [ox + vx1, oz + vz1, H], [ox + vx0, oz + vz1, H]], "#cbd5e1", "#475569", 1.3);
        drawPoly3D([[ox + vx0, oz + vz1, H - 12], [ox + vx1, oz + vz1, H - 12], [ox + vx1, oz + vz1, H - 7.5], [ox + vx0, oz + vz1, H - 7.5]], "#64748b", null);
      }
      if (!conn.connW) {
        drawPoly3D([[ox + vx0, oz + vz0, H - 12], [ox + vx0, oz + vz1, H - 12], [ox + vx0, oz + vz1, H], [ox + vx0, oz + vz0, H]], "#94a3b8", "#334155", 1.3);
        drawPoly3D([[ox + vx0, oz + vz0, H - 12], [ox + vx0, oz + vz1, H - 12], [ox + vx0, oz + vz1, H - 7.5], [ox + vx0, oz + vz0, H - 7.5]], "#475569", null);
      }
      drawPoly3D(
        [[ox + vx0, oz + vz0, H], [ox + vx1, oz + vz0, H], [ox + vx1, oz + vz1, H], [ox + vx0, oz + vz1, H]],
        "#2d3440", "#1e293b", 0.9
      );
      if (!conn.connN && !conn.connS && (conn.connW || conn.connE)) {
        drawLine3D(ox + vx0, oz + vz0 + 16, H + 0.7, ox + vx1, oz + vz0 + 16, H + 0.7, "#f8fafc", 2.2);
        drawLine3D(ox + vx0, oz + vz1 - 16, H + 0.7, ox + vx1, oz + vz1 - 16, H + 0.7, "#f8fafc", 2.2);
        if (conn.connW && conn.connE) {
          drawPoly3D([[ox + vx0, oz + 592, H], [ox + vx1, oz + 592, H], [ox + vx1, oz + 592, H + 6], [ox + vx0, oz + 592, H + 6]], "#94a3b8", "#475569", 0.9);
          drawPoly3D([[ox + vx0, oz + 580, H + 6], [ox + vx1, oz + 580, H + 6], [ox + vx1, oz + 592, H + 6], [ox + vx0, oz + 592, H + 6]], "#e2e8f0", "#64748b", 0.9);
          drawLine3D(ox + vx0, oz + 586, H + 6.5, ox + vx1, oz + 586, H + 6.5, isUS || isWideVia ? "#facc15" : "#ffffff", 1.6, [14, 20]);
        }
      } else if (!conn.connW && !conn.connE && (conn.connN || conn.connS)) {
        drawLine3D(ox + vx0 + 16, oz + vz0, H + 0.7, ox + vx0 + 16, oz + vz1, H + 0.7, "#f8fafc", 2.2);
        drawLine3D(ox + vx1 - 16, oz + vz0, H + 0.7, ox + vx1 - 16, oz + vz1, H + 0.7, "#f8fafc", 2.2);
        if (conn.connN && conn.connS) {
          drawPoly3D([[ox + 710, oz + vz0, H], [ox + 710, oz + vz1, H], [ox + 710, oz + vz1, H + 6], [ox + 710, oz + vz0, H + 6]], "#64748b", "#334155", 0.9);
          drawPoly3D([[ox + 710, oz + vz0, H + 6], [ox + 722, oz + vz0, H + 6], [ox + 722, oz + vz1, H + 6], [ox + 710, oz + vz1, H + 6]], "#e2e8f0", "#64748b", 0.9);
          drawLine3D(ox + 716, oz + vz0, H + 6.5, ox + 716, oz + vz1, H + 6.5, isUS || isWideVia ? "#facc15" : "#ffffff", 1.6, [14, 20]);
        }
      }
      if (!conn.connN) drawViaductParapetU(ox + vx0, ox + vx1, oz + vz0, oz + vz0 + 10, H, H, isUS);
      if (!conn.connE) drawViaductParapetV(ox + vx1 - 10, ox + vx1, oz + vz0, oz + vz1, H, H, isUS);
      if (!conn.connS) drawViaductParapetU(ox + vx0, ox + vx1, oz + vz1 - 10, oz + vz1, H, H, isUS);
      if (!conn.connW) drawViaductParapetV(ox + vx0, ox + vx0 + 10, oz + vz0, oz + vz1, H, H, isUS);

      if (conn.connW) {
        if (conn.rampW) {
          drawViaductEWSegment(ox, ox + R, oz, 0, H, true, hwEW || hwMain, true);
          drawViaductEWSegment(ox + R, ox + vx0, oz, H, H, false, hwEW || hwMain, true);
        } else {
          drawViaductEWSegment(ox, ox + vx0, oz, H, H, false, hwEW || hwMain, true);
        }
      }
      if (conn.connS) {
        if (conn.rampS) {
          drawViaductNSSegment(ox, oz + vz1, oz + TILE_H - R, H, H, false, hwNS || hwMain, true);
          drawViaductNSSegment(ox, oz + TILE_H - R, oz + TILE_H, H, 0, true, hwNS || hwMain, true);
        } else {
          drawViaductNSSegment(ox, oz + vz1, oz + TILE_H, H, H, false, hwNS || hwMain, true);
        }
      }

      const spdTag = hwMain.usStyle ? `${hwMain.speedMph || 65} MPH` : `${hwMain.speedKmh || 120}`;
      const labelCol = hwMain.usStyle ? "#fef08a" : "#bbf7d0";
      if (conn.connW) {
        const sxW = ox + (conn.rampW ? 340 : 240);
        drawLaneLabel(sxW, oz + LANE_EW.carW, `◄ ${hwMain.code}  ${spdTag}`, labelCol, true, H + 1.2);
        drawLaneLabel(sxW, oz + LANE_EW.carE, `${hwMain.code}  ${spdTag} ►`, labelCol, true, H + 1.2);
      }
      if (conn.connE) {
        const sxE = ox + (conn.rampE ? 940 : 1020);
        drawLaneLabel(sxE, oz + LANE_EW.carW, `◄ ${hwMain.code}  ${spdTag}`, labelCol, true, H + 1.2);
        drawLaneLabel(sxE, oz + LANE_EW.carE, `${hwMain.code}  ${spdTag} ►`, labelCol, true, H + 1.2);
      }
      if (conn.connN && !conn.rampN) {
        drawLaneLabel(ox + LANE_NS.carN, oz + 175, `▲ ${hwMain.code}`, labelCol, true, H + 1.2);
      }
      if (conn.connS && !conn.rampS) {
        drawLaneLabel(ox + LANE_NS.carS, oz + 855, `${hwMain.code} ▼`, labelCol, true, H + 1.2);
      }
    };

    const MH = SH_METRO_VIADUCT_H;
    const gH = 12;
    const drawShElevatedRailEW = (ox, oz, isMaglev) => {
      const z0 = oz + 8;
      const z1 = oz + 60;
      const x0 = ox;
      const x1 = ox + TILE_W;
      drawPoly3D([[x0, z1, MH - gH], [x1, z1, MH - gH], [x1, z1, MH], [x0, z1, MH]], "#cbd5e1", "#475569", 1.2);
      drawPoly3D([[x0, z1, MH - gH], [x1, z1, MH - gH], [x1, z1, MH - gH + 4], [x0, z1, MH - gH + 4]], "#64748b", null);
      drawPoly3D([[x0, z0, MH], [x1, z0, MH], [x1, z1, MH], [x0, z1, MH]], isMaglev ? "#e2e8f0" : "#475569", "#1e293b", 1.0);
      drawPoly3D([[x0, z0, MH], [x1, z0, MH], [x1, z0, MH + 11], [x0, z0, MH + 11]], isMaglev ? "rgba(14, 165, 233, 0.38)" : "rgba(148, 163, 184, 0.56)", "#475569", 1.0);
      for (const trackOff of [LANE_EW.trainW, LANE_EW.trainE]) {
        const rz = oz + trackOff;
        if (isMaglev) {
          drawLine3D(x0, rz, MH + 1.2, x1, rz, MH + 1.2, "#0284c7", 6.0);
          drawLine3D(x0, rz, MH + 1.8, x1, rz, MH + 1.8, "#38bdf8", 2.4);
        } else {
          for (const rOff of [-7, 7]) {
            drawLine3D(x0, rz + rOff, MH + 1.2, x1, rz + rOff, MH + 1.2, "#0f172a", 3.4);
            drawLine3D(x0, rz + rOff, MH + 1.5, x1, rz + rOff, MH + 1.5, "#f8fafc", 1.5);
          }
        }
      }
      drawPoly3D([[x0, z1, MH], [x1, z1, MH], [x1, z1, MH + 10], [x0, z1, MH + 10]], isMaglev ? "rgba(56, 189, 248, 0.34)" : "rgba(186, 230, 253, 0.42)", "#334155", 1.0);
      if (!isMaglev) {
        for (let px = ox + 160; px < ox + TILE_W; px += 320) {
          drawLine3D(px, z0 + 2, MH + 10, px, z0 + 2, MH + 42, "#94a3b8", 2.0);
          drawLine3D(px, z1 - 2, MH + 10, px, z1 - 2, MH + 42, "#94a3b8", 2.0);
          drawLine3D(px, z0 + 2, MH + 42, px, z1 - 2, MH + 42, "#cbd5e1", 2.0);
        }
        drawLaneLabel(ox + 640, oz + 34, "🚇 高架轨交桥 ELEVATED METRO", "#bae6fd", false, MH + 3.0);
      } else {
        drawLaneLabel(ox + 640, oz + 34, "🚄 MAGLEV 431 磁浮高架专道", "#e0f2fe", false, MH + 3.0);
      }
    };
    const drawShElevatedRailNS = (ox, oz) => {
      const x0 = ox + 8;
      const x1 = ox + 60;
      const z0 = oz;
      const z1 = oz + TILE_H;
      drawPoly3D([[x0, z0, MH - gH], [x0, z1, MH - gH], [x0, z1, MH], [x0, z0, MH]], "#94a3b8", "#334155", 1.2);
      drawPoly3D([[x0, z0, MH - gH], [x0, z1, MH - gH], [x0, z1, MH - gH + 4], [x0, z0, MH - gH + 4]], "#475569", null);
      drawPoly3D([[x0, z0, MH], [x1, z0, MH], [x1, z1, MH], [x0, z1, MH]], "#475569", "#1e293b", 1.0);
      drawPoly3D([[x1, z0, MH], [x1, z1, MH], [x1, z1, MH + 11], [x1, z0, MH + 11]], "rgba(148, 163, 184, 0.56)", "#475569", 1.0);
      for (const trackOff of [LANE_NS.trainN, LANE_NS.trainS]) {
        const rx = ox + trackOff;
        for (const rOff of [-7, 7]) {
          drawLine3D(rx + rOff, z0, MH + 1.2, rx + rOff, z1, MH + 1.2, "#0f172a", 3.4);
          drawLine3D(rx + rOff, z0, MH + 1.5, rx + rOff, z1, MH + 1.5, "#f8fafc", 1.5);
        }
      }
      drawPoly3D([[x0, z0, MH], [x0, z1, MH], [x0, z1, MH + 10], [x0, z0, MH + 10]], "rgba(186, 230, 253, 0.42)", "#334155", 1.0);
      for (let pz = oz + 160; pz < oz + TILE_H; pz += 320) {
        drawLine3D(x0 + 2, pz, MH + 10, x0 + 2, pz, MH + 42, "#94a3b8", 2.0);
        drawLine3D(x1 - 2, pz, MH + 10, x1 - 2, pz, MH + 42, "#94a3b8", 2.0);
        drawLine3D(x0 + 2, pz, MH + 42, x1 - 2, pz, MH + 42, "#cbd5e1", 2.0);
      }
      drawLaneLabel(ox + 34, oz + 520, "🚇 M3 高架", "#fde047", false, MH + 3.0);
    };

    return { drawHighwayCell, drawShElevatedRailEW, drawShElevatedRailNS };
  }

  function drawOpenWorldViaductDecks(ctx, zones, camX, camZ, time) {
    const Z = window.ZCR;
    if (!Z || !Z.projectIso) return;
    const drawer = createViaductDeckDrawer(ctx, camX, camZ, time);
    if (!drawer) return;
    const camZoom = Z.getCameraZoom ? Z.getCameraZoom() : 1.0;
    const spanX = Math.ceil(1550 / camZoom);
    const spanZ = Math.ceil(1250 / camZoom);
    const col0 = Math.max(0, Math.floor((camX - spanX) / TILE_W));
    const col1 = Math.min(GRID_COLS - 1, Math.floor((camX + spanX) / TILE_W));
    const row0 = Math.max(0, Math.floor((camZ - spanZ) / TILE_H));
    const row1 = Math.min(GRID_ROWS - 1, Math.floor((camZ + spanZ) / TILE_H));
    for (let r = row0; r <= row1; r++) {
      for (let c = col1; c >= col0; c--) {
        drawer.drawHighwayCell(c, r);
      }
    }
    if (ACTIVE_WORLD && ACTIVE_WORLD.isShanghaiMetro) {
      for (let r = row0; r <= row1; r++) {
        for (let c = col1; c >= col0; c--) {
          const ox = c * TILE_W;
          const oz = r * TILE_H;
          if (isShanghaiElevatedRailCorridor(c, r, "x")) drawer.drawShElevatedRailEW(ox, oz, r === 4 && c >= 6);
          if (isShanghaiElevatedRailCorridor(c, r, "z")) drawer.drawShElevatedRailNS(ox, oz);
        }
      }
    }
  }

  // Unified 3D Depth-Sorted Open-World Layer Renderer:
  // Each elevated highway viaduct cell & Shanghai elevated rail viaduct is depth-sorted by its true 3D cell position
  // alongside ALL city skyscrapers & landmarks — so highways NORTH/EAST of downtown NEVER chop off tall towers,
  // while entities walking underneath a viaduct draw BEFORE its deck and vehicles riding on top draw AFTER its deck!
  function renderOpenWorldLayeredRenderables(ctx, zones, renderables, sortIsoList, drawIsoList, camX, camZ, time) {
    const Z = window.ZCR;
    const drawer = createViaductDeckDrawer(ctx, camX, camZ, time);
    if (!drawer) {
      sortIsoList(renderables);
      drawIsoList(renderables);
      return;
    }
    const camZoom = Z && Z.getCameraZoom ? Z.getCameraZoom() : 1.0;
    const spanX = Math.ceil(1550 / camZoom);
    const spanZ = Math.ceil(1250 / camZoom);
    const col0 = Math.max(0, Math.floor((camX - spanX) / TILE_W));
    const col1 = Math.min(GRID_COLS - 1, Math.floor((camX + spanX) / TILE_W));
    const row0 = Math.max(0, Math.floor((camZ - spanZ) / TILE_H));
    const row1 = Math.min(GRID_ROWS - 1, Math.floor((camZ + spanZ) / TILE_H));

    const hwBuckets = new Map();
    const shRailEWBuckets = new Map();
    const shRailNSBuckets = new Map();
    const isShMetro = Boolean(ACTIVE_WORLD && ACTIVE_WORLD.isShanghaiMetro);

    for (let r = row0; r <= row1; r++) {
      for (let c = col0; c <= col1; c++) {
        const ck = `${c}_${r}`;
        if (isElevatedViaductCell(c, r)) {
          hwBuckets.set(ck, { c, r, ox: c * TILE_W, oz: r * TILE_H, under: [], over: [] });
        }
        if (isShMetro && isShanghaiElevatedRailCorridor(c, r, "x")) {
          shRailEWBuckets.set(ck, { c, r, ox: c * TILE_W, oz: r * TILE_H, isMaglev: r === 4 && c >= 6, over: [] });
        }
        if (isShMetro && isShanghaiElevatedRailCorridor(c, r, "z")) {
          shRailNSBuckets.set(ck, { c, r, ox: c * TILE_W, oz: r * TILE_H, over: [] });
        }
      }
    }

    const unified = [];
    for (const item of renderables) {
      const ix = typeof item.wx === "number" ? item.wx : camX;
      const iz = typeof item.wz === "number" ? item.wz : (typeof item.z === "number" ? item.z : camZ);
      const ic = Math.floor(ix / TILE_W);
      const ir = Math.floor(iz / TILE_H);
      const ck = `${ic}_${ir}`;
      const localX = ix - ic * TILE_W;
      const localZ = iz - ir * TILE_H;

      // 1) Upper-layer Shanghai elevated Metro / Maglev trains sit on top of their 56px elevated rail viaduct!
      if (item.roadLayer === 1 && isShMetro) {
        const ewRail = shRailEWBuckets.get(ck);
        if (ewRail && localZ <= 110) {
          ewRail.over.push(item);
          continue;
        }
        const nsRail = shRailNSBuckets.get(ck);
        if (nsRail && localX <= 110) {
          nsRail.over.push(item);
          continue;
        }
      }
      // 2) Entities inside an elevated highway viaduct cell partition cleanly into UNDER (roadLayer 0) vs OVER (roadLayer 1)!
      const hb = hwBuckets.get(ck);
      if (hb && !item.isCityStructure) {
        if (item.roadLayer === 1) hb.over.push(item);
        else hb.under.push(item);
        continue;
      }
      unified.push(item);
    }

    // Push each elevated highway cell as ONE depth-sorted composite (under -> deck -> over) at its true 3D cell center!
    for (const hb of hwBuckets.values()) {
      unified.push({
        wx: hb.ox + TILE_W * 0.5,
        wz: hb.oz + TILE_H * 0.5,
        z: hb.oz + TILE_H * 0.5,
        nativeIso: true,
        draw: () => {
          if (hb.under.length > 0) {
            sortIsoList(hb.under);
            drawIsoList(hb.under);
          }
          drawer.drawHighwayCell(hb.c, hb.r);
          if (hb.over.length > 0) {
            sortIsoList(hb.over);
            drawIsoList(hb.over);
          }
        }
      });
    }
    // Push Shanghai elevated rail viaduct segments at their true north/west strip positions (NEVER occluding city blocks behind/in front!)
    for (const rb of shRailEWBuckets.values()) {
      unified.push({
        wx: rb.ox + TILE_W * 0.5,
        wz: rb.oz + 34,
        z: rb.oz + 34,
        nativeIso: true,
        draw: () => {
          drawer.drawShElevatedRailEW(rb.ox, rb.oz, rb.isMaglev);
          if (rb.over.length > 0) {
            sortIsoList(rb.over);
            drawIsoList(rb.over);
          }
        }
      });
    }
    for (const rb of shRailNSBuckets.values()) {
      unified.push({
        wx: rb.ox + 34,
        wz: rb.oz + TILE_H * 0.5,
        z: rb.oz + TILE_H * 0.5,
        nativeIso: true,
        draw: () => {
          drawer.drawShElevatedRailNS(rb.ox, rb.oz);
          if (rb.over.length > 0) {
            sortIsoList(rb.over);
            drawIsoList(rb.over);
          }
        }
      });
    }

    sortIsoList(unified);
    drawIsoList(unified);
  }

  // Push all visible 3D Open-World City Blocks, Landmarks, Shop Archways, Trees & ALL Live Multi-Modal Vehicles into Unified Depth Sort!
  function pushOpenWorldRenderables(renderables, ctx, zones, gameEnv, camX, camZ, time, nearDoor, nearTransit) {
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena) {
      pushSpecialArenaOpenWorldRenderables(renderables, ctx, zones, gameEnv, camX, camZ, time, nearDoor, nearTransit);
      return;
    }
    const Z = window.ZCR;
    if (!Z || !Z.drawIsoTexturedBox || !Z.getZoneCityProfile) return;
    const p = gameEnv.player;
    const isNight = Boolean(gameEnv && gameEnv.timePhase === "night");
    const camZoom = Z.getCameraZoom ? Z.getCameraZoom() : 1.0;
    const spanX = Math.ceil(1500 / camZoom);
    const spanZ = Math.ceil(1200 / camZoom);
    const col0 = Math.max(0, Math.floor((camX - spanX) / TILE_W));
    const col1 = Math.min(GRID_COLS - 1, Math.floor((camX + spanX) / TILE_W));
    const row0 = Math.max(0, Math.floor((camZ - spanZ) / TILE_H));
    const row1 = Math.min(GRID_ROWS - 1, Math.floor((camZ + spanZ) / TILE_H));

    for (let r = row0; r <= row1; r++) {
      for (let c = col0; c <= col1; c++) {
        const cellKey = `${c}_${r}`;
        const dist = DISTRICT_BY_CELL[cellKey];
        if (!dist) {
          const ox = c * TILE_W;
          const oz = r * TILE_H;
          const lake = COUNTRYSIDE_LAKES[cellKey];
          const isBay = ACTIVE_REGION_ID === "bay_area";
          const wc = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
          const isSwiss = ACTIVE_REGION_ID === "switzerland";
          const isHighAlps = isSwiss && (r >= 8 || (c >= 15 && r >= 6) || (c >= 7 && c <= 14 && r >= 7));
          const isJura = isSwiss && c <= 5 && r <= 4;
          const isBayHills = isBay && (c <= 1 || c >= 6 || r === 0);

          if (lake && Z.drawIsoSwissLakePierAndBoat3D) {
            const wcZone = ACTIVE_WORLD && ACTIVE_WORLD.worldCity && zones ? zones[ACTIVE_WORLD.worldCity.zoneId] : null;
            const regionFlagCode =
              (wcZone && (Z.getZoneCountryCode ? Z.getZoneCountryCode(wcZone) : wcZone.country)) ||
              (isBay ? "US" : "CH");
            // Animated 3D River Cruiser / Ferry Steamer & Sailboat flying the authentic local country flag!
            renderables.push({
              wx: ox + 240,
              wz: oz + 220,
              z: oz + 220,
              nativeIso: true,
              draw: () =>
                Z.drawIsoSwissLakePierAndBoat3D(
                  ctx,
                  null,
                  null,
                  ox + 240,
                  oz + 220,
                  { boatKind: "steamer", cruiseSpan: 95, countryCode: regionFlagCode },
                  camX,
                  camZ,
                  time
                )
            });
            renderables.push({
              wx: ox + 1010,
              wz: oz + 840,
              z: oz + 840,
              nativeIso: true,
              draw: () =>
                Z.drawIsoSwissLakePierAndBoat3D(
                  ctx,
                  null,
                  null,
                  ox + 1010,
                  oz + 840,
                  { boatKind: "sailboat", cruiseSpan: 80, countryCode: regionFlagCode },
                  camX,
                  camZ,
                  time
                )
            });
            // 3D Stone / Timber Swiss Lake Bridge Parapets flanking EVERY dry crossing over this countryside lake (cleanly split at 4-way lake interchanges!)
            if (Z.drawIsoSwissBridgeSide3D) {
              const hasEW = Boolean(CELL_EW_ROAD[cellKey]);
              const hasNS = Boolean(CELL_NS_ROAD[cellKey]);
              if (hasEW) {
                const ewSpans = hasNS
                  ? [[ox + 36, 412, `🌉 ${lake.name} BRIDGE`], [ox + 832, 412, null]]
                  : [[ox + 36, TILE_W - 72, `🌉 ${lake.name} BRIDGE`]];
                for (const [bz, showLbl] of [[oz + 296, true], [oz + 712, false]]) {
                  for (const [sx, sLen, lbl] of ewSpans) {
                    renderables.push({
                      wx: sx + sLen * 0.5,
                      wz: bz,
                      z: bz,
                      nativeIso: true,
                      draw: () => Z.drawIsoSwissBridgeSide3D(ctx, sx, bz, "x", sLen, { isNight, label: showLbl ? lbl : null }, camX, camZ, time)
                    });
                  }
                }
              }
              if (hasNS) {
                const nsSpans = hasEW
                  ? [[oz + 34, 262], [oz + 712, TILE_H - 746]]
                  : [[oz + 34, TILE_H - 68]];
                for (const [bx, showLbl] of [[ox + 448, !hasEW], [ox + 832, false]]) {
                  for (const [sz, sLen] of nsSpans) {
                    renderables.push({
                      wx: bx,
                      wz: sz + sLen * 0.5,
                      z: sz + sLen * 0.5,
                      nativeIso: true,
                      draw: () =>
                        Z.drawIsoSwissBridgeSide3D(
                          ctx,
                          bx,
                          sz,
                          "z",
                          sLen,
                          { isNight, withLamps: true, label: showLbl && sz < oz + 400 ? `🌉 ${lake.name} BRIDGE` : null },
                          camX,
                          camZ,
                          time
                        )
                    });
                  }
                }
              }
              if (!hasEW && !hasNS) {
                for (const [bx, lbl] of [[ox + 562, `🌉 ${lake.name} BRIDGE`], [ox + 718, null]]) {
                  renderables.push({
                    wx: bx,
                    wz: oz + 520,
                    z: oz + 520,
                    nativeIso: true,
                    draw: () => Z.drawIsoSwissBridgeSide3D(ctx, bx, oz + 34, "z", TILE_H - 68, { isWood: true, isNight, withLamps: true, label: lbl }, camX, camZ, time)
                  });
                }
              }
            }
          } else {
            const airfieldExpR = getAirportAirfieldExpansion(c, r, zones);
            if (airfieldExpR) {
              // === GIANT MULTI-TILE OPEN-AIR AIRPORT AIRFIELD EXPANSION 3D FACILITIES ===
              // Multi-Terminal Satellite Concourse (e.g., ZRH Dock E, PVG S1/S2 Magnolia, DXB Concourse A, SIN T4, LHR T5B, PEK T3E!) + Aviation Maintenance Hangar + Remote Widebody Jets!
              const apProfExp = Z.getAirportTerminalProfile ? Z.getAirportTerminalProfile(airfieldExpR.parentZone, airfieldExpR.parentDist) : null;
              const hasSatTerm = Boolean(apProfExp && apProfExp.satelliteTerm && Z.drawIsoAirportSatelliteTerminal3D);
              if (hasSatTerm) {
                renderables.push({
                  wx: ox + 400,
                  wz: oz + 235,
                  z: oz + 235,
                  nativeIso: true,
                  isCityStructure: true,
                  draw: () => Z.drawIsoAirportSatelliteTerminal3D(ctx, ox + 400, oz + 235, apProfExp, isNight, camX, camZ, time)
                });
              }
              if (Z.drawIsoAirportHangar3D) {
                const hLbl =
                  airfieldExpR.country === "CH"
                    ? "✈ SWISS TECHNICS HANGAR"
                    : airfieldExpR.country === "US"
                    ? "✈ TECH OPS HANGAR"
                    : airfieldExpR.country === "CN"
                    ? "✈ INT'L AVIATION HANGAR"
                    : `✈ ${airfieldExpR.rwy.left}/${airfieldExpR.rwy.right} HANGAR`;
                const hAcc = airfieldExpR.country === "CH" ? "#dc2626" : airfieldExpR.country === "US" ? "#1d4ed8" : "#0284c7";
                const hx = hasSatTerm ? ox + 995 : ox + 640;
                const hw = hasSatTerm ? 245 : 280;
                renderables.push({
                  wx: hx,
                  wz: oz + 235,
                  z: oz + 235,
                  nativeIso: true,
                  draw: () => Z.drawIsoAirportHangar3D(ctx, hx, oz + 235, { w: hw, label: hLbl, accentColor: hAcc }, camX, camZ, time)
                });
              }
              if (Z.drawIsoParkedAirliner3D) {
                for (const [px, pz, pf, glbl] of [
                  [ox + 300, oz + 545, 1, "STAND C1"],
                  [ox + 980, oz + 545, -1, "STAND C2"]
                ]) {
                  renderables.push({
                    wx: px,
                    wz: pz,
                    z: pz,
                    nativeIso: true,
                    draw: () => Z.drawIsoParkedAirliner3D(ctx, px, pz, { facing: pf, country: airfieldExpR.country, gateLabel: glbl, scale: 1.38 }, camX, camZ, time)
                  });
                }
                // Live Animated Commercial Jet Rolling & Climbing off the International Runway!
                const rCycle = ((time * 0.00018 + (c * 0.31 + r * 0.17)) % 1 + 1) % 1;
                const jetX = ox + 110 + rCycle * 1060;
                const jetAlt = rCycle > 0.56 ? Math.pow((rCycle - 0.56) / 0.44, 1.55) * 210 : 0;
                renderables.push({
                  wx: jetX,
                  wz: oz + 896,
                  z: oz + 896,
                  nativeIso: true,
                  draw: () =>
                    Z.drawIsoParkedAirliner3D(
                      ctx,
                      jetX,
                      oz + 896,
                      { facing: 1, country: airfieldExpR.country, gateLabel: `RWY ${airfieldExpR.rwy.left}`, scale: 1.32, altY: jetAlt, isRolling: true },
                      camX,
                      camZ,
                      time
                    )
                });
              }
            } else if (isBay) {
              // Scenic California Bay Area Countryside: Santa Cruz Mtns / Golden East Bay Hills + Silicon Valley Office Parks + Palm & Redwood Groves!
              if (isBayHills && Z.drawIsoMountainPeak3D) {
                const mStyle = c <= 1 ? "bay_redwood" : "bay_hills";
                for (const [mx, mz, mh] of [[ox + 235, oz + 165, 195], [ox + 1055, oz + 870, 180]]) {
                  renderables.push({
                    wx: mx,
                    wz: mz,
                    z: mz,
                    nativeIso: true,
                    draw: () => {
                      const heroBehind = Boolean(p && p.z < mz + 60 && Math.abs(p.x - mx) < 190 && Z.getIsoDepth(p.x, p.z) < Z.getIsoDepth(mx, mz));
                      ctx.save();
                      if (heroBehind) ctx.globalAlpha = 0.38;
                      Z.drawIsoMountainPeak3D(ctx, mx, mz, 325, 180, mh, { style: mStyle, isNight }, camX, camZ, time);
                      ctx.restore();
                    }
                  });
                }
              } else {
                // Sleek Glass Silicon Valley Suburban Tech Office Campuses flanking US-101 / San Mateo / Sunnyvale!
                for (const [chX, chZ] of [[ox + 215, oz + 155], [ox + 1015, oz + 820]]) {
                  renderables.push({
                    wx: chX,
                    wz: chZ,
                    z: chZ,
                    nativeIso: true,
                    draw: () => {
                      Z.drawIsoTexturedBox(ctx, chX - 66, chZ - 42, 0, 132, 84, 58, {
                        topMat: "#e2e8f0",
                        wallMat: "modern_glass",
                        windows: true,
                        isNight,
                        shadow: true
                      }, camX, camZ);
                    }
                  });
                }
              }
              if (Z.drawIsoTree3D) {
                const bTree = c <= 1 ? "pine" : "palm";
                for (const [tx, tz] of [
                  [ox + 145, oz + 235],
                  [ox + 360, oz + 240],
                  [ox + 980, oz + 185],
                  [ox + 220, oz + 845],
                  [ox + 930, oz + 915]
                ]) {
                  renderables.push({
                    wx: tx,
                    wz: tz,
                    z: tz,
                    nativeIso: true,
                    draw: () => Z.drawIsoTree3D(ctx, tx, tz, bTree, camX, camZ, time)
                  });
                }
              }
            } else if ((isHighAlps || isJura) && Z.drawIsoMountainPeak3D) {
              const mStyle = isHighAlps ? "alpine" : "jura";
              const mH = isHighAlps ? 275 : 170;
              const peakSpots = isHighAlps
                ? [
                    [ox + 235, oz + 165, mH],
                    [ox + 1045, oz + 170, Math.round(mH * 0.94)],
                    [ox + 255, oz + 885, Math.round(mH * 0.86)],
                    [ox + 1055, oz + 870, Math.round(mH * 0.96)]
                  ]
                : [
                    [ox + 235, oz + 165, mH],
                    [ox + 1055, oz + 870, Math.round(mH * 0.92)]
                  ];
              for (const [mx, mz, mh] of peakSpots) {
                renderables.push({
                  wx: mx,
                  wz: mz,
                  z: mz,
                  nativeIso: true,
                  draw: () => {
                    const heroBehind = Boolean(p && p.z < mz + 60 && Math.abs(p.x - mx) < 190 && Z.getIsoDepth(p.x, p.z) < Z.getIsoDepth(mx, mz));
                    ctx.save();
                    if (heroBehind) ctx.globalAlpha = 0.38;
                    Z.drawIsoMountainPeak3D(ctx, mx, mz, 325, 180, mh, { style: mStyle, isNight }, camX, camZ, time);
                    ctx.restore();
                  }
                });
              }
            } else if (isSwiss && !isHighAlps && !isJura) {
              // Charming 3D Red-Roof Swiss Alpine Farmhouse Chalets & Grazing Simmental Dairy Cows on Mittelland Pastures!
              for (const [chX, chZ] of [[ox + 215, oz + 155], [ox + 1015, oz + 820]]) {
                renderables.push({
                  wx: chX,
                  wz: chZ,
                  z: chZ,
                  nativeIso: true,
                  draw: () => {
                    Z.drawIsoTexturedBox(ctx, chX - 54, chZ - 36, 0, 108, 72, 54, {
                      topMat: "alpine_terracotta",
                      wallMat: "chalet_timber",
                      roofStyle: "chalet",
                      roofMat: "alpine_terracotta",
                      roofH: 30,
                      windows: true,
                      flowerBoxes: true,
                      isNight,
                      shadow: true
                    }, camX, camZ);
                    // Tiny Grazing White-and-Brown Swiss Simmental Cows beside the chalet!
                    for (const [dx, dz] of [[86, 18], [116, 36], [-82, 24]]) {
                      const cPt = Z.projectIso(chX + dx, chZ + dz, 4, camX, camZ);
                      ctx.save();
                      ctx.fillStyle = "#f8fafc";
                      ctx.fillRect(cPt.sx - 6, cPt.sy - 5, 12, 6);
                      ctx.fillStyle = "#7c2d12";
                      ctx.fillRect(cPt.sx - 2, cPt.sy - 5, 5, 5);
                      ctx.fillStyle = "#0f172a";
                      ctx.fillRect(cPt.sx - 5, cPt.sy + 1, 2, 3);
                      ctx.fillRect(cPt.sx + 3, cPt.sy + 1, 2, 3);
                      ctx.restore();
                    }
                  }
                });
              }
            }
            // Lush 3D Countryside Groves (Swiss Pines in Switzerland / Regional Trees in World Cities!) — skip inside open-air Airport Airfield Expansions!
            const wcTree = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
            if (!airfieldExpR && !isBay && Z.drawIsoTree3D) {
              const groveKind = wcTree
                ? (wcTree.regionTheme === "ae" || wcTree.regionTheme === "sg" || wcTree.regionTheme === "au" || wcTree.regionTheme === "nz" || wcTree.regionTheme === "hk" || wcTree.regionTheme === "es" || wcTree.regionTheme === "pt"
                    ? "palm"
                    : wcTree.regionTheme === "it"
                    ? "cypress"
                    : wcTree.regionTheme === "no" || wcTree.regionTheme === "se" || wcTree.regionTheme === "fi" || wcTree.regionTheme === "is" || wcTree.regionTheme === "ca"
                    ? "pine"
                    : "tree")
                : "pine";
              for (const [tx, tz] of [
                [ox + 145, oz + 235],
                [ox + 360, oz + 240],
                [ox + 980, oz + 185],
                [ox + 220, oz + 845],
                [ox + 930, oz + 915]
              ]) {
                renderables.push({
                  wx: tx,
                  wz: tz,
                  z: tz,
                  nativeIso: true,
                  draw: () => Z.drawIsoTree3D(ctx, tx, tz, groveKind, camX, camZ, time)
                });
              }
            }
          }
          // 3D OVERHEAD SWISS AUTOBAHN / CALTRANS US-101 & I-280 FREEWAY GANTRIES!
          const hwEW = CELL_HIGHWAY_EW[cellKey];
          const hwNS = CELL_HIGHWAY_NS[cellKey];
          if (ACTIVE_WORLD.hasRoundabouts && !lake && CELL_EW_ROAD[cellKey] && CELL_NS_ROAD[cellKey] && !hwEW && !hwNS) {
            // Rural 4-Way Swiss Kantonsstrasse Roundabout (Kreisel) & Pedestrian Traffic Islands!
            if (Z.drawIsoSwissRoundabout3D) {
              renderables.push({
                wx: ox + 716,
                wz: oz + 586,
                z: oz + 586,
                nativeIso: true,
                draw: () => Z.drawIsoSwissRoundabout3D(ctx, ox + 716, oz + 586, { radius: 22, variant: "pine", isNight }, camX, camZ, time)
              });
            }
            if (Z.drawIsoSwissTrafficIsland3D) {
              for (const ix of [ox + 382, ox + 892]) {
                renderables.push({
                  wx: ix,
                  wz: oz + 586,
                  z: oz + 586,
                  nativeIso: true,
                  draw: () => Z.drawIsoSwissTrafficIsland3D(ctx, ix, oz + 586, { axis: "x", len: 82, wid: 16, kind: "pedestrian", isNight }, camX, camZ, time)
                });
              }
            }
          }
          const rwHwy = getLocalRoadWidthSpec(ACTIVE_REGION_ID);
          if (hwEW && Z.drawIsoHighwayGantry3D) {
            const gx = ox + 640;
            const gz = oz + Math.round((rwHwy.viaEwZ0 + rwHwy.viaEwZ1) * 0.5);
            const isTunnel = isHighwayTunnelCell(c, r) && (hwEW.code === "A2" || hwEW.code === "A13" || hwEW.code === "A8");
            const hwGantryInfo = { ...hwEW, baseY: isElevatedViaductCell(c, r) ? VIADUCT_DECK_H : 0, halfSpan: rwHwy.gantryHalfEW };
            renderables.push({
              wx: gx,
              wz: gz + rwHwy.gantryHalfEW,
              z: gz + rwHwy.gantryHalfEW,
              roadLayer: isElevatedViaductCell(c, r) ? 1 : 0,
              nativeIso: true,
              draw: () =>
                isTunnel && Z.drawIsoHighwayTunnelPortal3D
                  ? Z.drawIsoHighwayTunnelPortal3D(ctx, gx, gz, "x", hwEW.code, `${hwEW.code} ALPINE TUNNEL`, camX, camZ, time, 0, rwHwy.gantryHalfEW)
                  : Z.drawIsoHighwayGantry3D(ctx, gx, gz, "x", hwGantryInfo, camX, camZ, time)
            });
          } else if (hwNS && Z.drawIsoHighwayGantry3D) {
            const gx = ox + Math.round((rwHwy.viaNsX0 + rwHwy.viaNsX1) * 0.5);
            const gz = oz + 503;
            const isTunnelNS = isHighwayTunnelCell(c, r);
            const isGotthard = isTunnelNS && hwNS.code === "A2" && r >= 9;
            const isSanBern = isTunnelNS && hwNS.code === "A13" && r >= 8;
            const hwGantryInfo = { ...hwNS, baseY: isElevatedViaductCell(c, r) ? VIADUCT_DECK_H : 0, halfSpan: rwHwy.gantryHalfNS };
            renderables.push({
              wx: gx,
              wz: gz + 40,
              z: gz + 40,
              roadLayer: isElevatedViaductCell(c, r) ? 1 : 0,
              nativeIso: true,
              draw: () =>
                (isGotthard || isSanBern) && Z.drawIsoHighwayTunnelPortal3D
                  ? Z.drawIsoHighwayTunnelPortal3D(
                      ctx,
                      gx,
                      gz,
                      "z",
                      hwNS.code,
                      isGotthard ? "A2 GOTTHARD TUNNEL 16.9 km" : "A13 SAN BERNARDINO TUNNEL",
                      camX,
                      camZ,
                      time,
                      0,
                      rwHwy.gantryHalfNS
                    )
                  : Z.drawIsoHighwayGantry3D(ctx, gx, gz, "z", hwGantryInfo, camX, camZ, time)
            });
          }
          continue;
        }
        const zone = zones[dist.zoneId];
        const prof = Z.getZoneCityProfile(zone, dist);
        const blocks = getDistrictCityBlocks(dist, zone);

        // Signature 3D Snow-Capped Swiss Mountain Massif Rising Behind Alpine & Lakeside Swiss Towns (Eiger/Mönch/Jungfrau in Interlaken, Matterhorn in Zermatt, Pilatus in Luzern, Säntis in Appenzell, etc.!)
        const mtnInfo = MOUNTAIN_BACKDROP_BY_ZONE[zone.id];
        if (mtnInfo && Z.drawIsoMountainPeak3D) {
          const mx = dist.ox + 640;
          const mz = dist.oz + 32;
          renderables.push({
            wx: mx,
            wz: mz,
            z: mz,
            nativeIso: true,
            draw: () => Z.drawIsoMountainPeak3D(ctx, mx, mz, 420, 140, mtnInfo.h, { style: mtnInfo.style, label: mtnInfo.label, isNight }, camX, camZ, time)
          });
        }

        // 3D Wooden Waterfront Ferry Pier (with Local National Flag!) & Animated River Cruiser / Paddle Steamer / Sailboat (skip on open-air Airports!)
        const isAirCellEarly = isAirportDistrictCell(dist, zone);
        const wInfo = getDistrictWaterInfo(zone, dist);
        const lmSpec = Z.getZoneLandmarkSpec ? Z.getZoneLandmarkSpec(zone, dist) : null;
        if (wInfo && !isAirCellEarly && Z.drawIsoSwissLakePierAndBoat3D) {
          const distFlagCode = (Z.getZoneCountryCode ? Z.getZoneCountryCode(zone) : zone.country) || "CH";
          const pierX = dist.ox + 180;
          const pierZ = dist.oz + 722;
          const boatX = dist.ox + 1065;
          const boatZ = dist.oz + 860;
          const bKind = zone.id === 40 || zone.id === 42 || zone.id === 104 || zone.id === 108 ? "sailboat" : "steamer";
          renderables.push({
            wx: pierX,
            wz: pierZ + 40,
            z: pierZ + 40,
            nativeIso: true,
            draw: () => {
              const heroBehind = Boolean(p && p.z < pierZ + 90 && p.z > pierZ - 35 && Math.abs(p.x - pierX) < 95);
              ctx.save();
              if (heroBehind) ctx.globalAlpha = 0.45;
              Z.drawIsoSwissLakePierAndBoat3D(ctx, pierX, pierZ, null, null, { countryCode: distFlagCode }, camX, camZ, time);
              ctx.restore();
            }
          });
          renderables.push({
            wx: boatX,
            wz: boatZ,
            z: boatZ,
            nativeIso: true,
            draw: () =>
              Z.drawIsoSwissLakePierAndBoat3D(
                ctx,
                null,
                null,
                boatX,
                boatZ,
                { boatKind: bKind, cruiseSpan: 78, countryCode: distFlagCode },
                camX,
                camZ,
                time
              )
          });
          // 3D ARCHED WATERFRONT BRIDGE PARAPETS & BRIDGE LAMPS FLANKING THE DRY CENTRAL BRIDGE (ox+424..856, oz+722..1040)!
          if (Z.drawIsoSwissBridgeSide3D) {
            const cUp = String(zone.city || "").toUpperCase();
            const brName = wInfo.bridgeName
              ? wInfo.bridgeName
              : cUp.includes("ZÜRICH")
              ? "🌉 QUAIBRÜCKE"
              : cUp.includes("LUZERN")
              ? "🌉 SEEBRÜCKE"
              : cUp.includes("GENÈVE")
              ? "🌉 PONT MONT-BLANC"
              : cUp.includes("BASEL")
              ? "🌉 MITTLERE BRÜCKE"
              : cUp.includes("LUGANO")
              ? "🌉 PONTE DI LUGANO"
              : cUp.includes("INTERLAKEN") || cUp.includes("THUN")
              ? "🌉 AARBRÜCKE"
              : distFlagCode === "CH"
              ? "🌉 SWISS BRIDGE"
              : `🌉 ${cUp || "HARBOUR"} BRIDGE`;
            for (const [bx, lbl] of [[dist.ox + 424, brName], [dist.ox + 856, null]]) {
              renderables.push({
                wx: bx,
                wz: dist.oz + 880,
                z: dist.oz + 880,
                nativeIso: true,
                draw: () => Z.drawIsoSwissBridgeSide3D(ctx, bx, dist.oz + 722, "z", TILE_H - 722, { isNight, withLamps: true, label: lbl }, camX, camZ, time)
              });
            }
          }
        }

        // ICONIC WATERFRONT 3D SWISS LANDMARKS (Jet d'Eau in Lac Léman, Kapellbrücke & Wasserturm in Luzern, Château de Chillon, Rheinfall!)
        if (lmSpec && lmSpec.placement === "water" && Z.drawCityLandmarkTower) {
          const lmX = dist.ox + 318;
          const lmZ = dist.oz + 812;
          renderables.push({
            wx: lmX + 36,
            wz: lmZ,
            z: lmZ,
            nativeIso: true,
            draw: () => {
              const heroBehind = Boolean(p && p.z < lmZ + 40 && Math.abs(p.x - lmX) < 120 && Z.getIsoDepth(p.x, p.z) < Z.getIsoDepth(lmX + 36, lmZ));
              ctx.save();
              if (heroBehind) ctx.globalAlpha = 0.42;
              Z.drawCityLandmarkTower(ctx, lmSpec.style, lmX, lmZ, camX, camZ, time, lmSpec.label);
              ctx.restore();
            }
          });
        }

        for (const b of blocks) {
          renderables.push({
            wx: b.x + b.w * 0.5,
            wz: b.z + b.d * 0.5,
            z: b.z + b.d * 0.5,
            nativeIso: true,
            isCityStructure: true,
            draw: () => {
              const fadeBehindZ = Math.max(160, Math.round((b.h || 160) * 0.96));
              const heroBehind = Boolean(
                p &&
                  p.z < b.z + b.d &&
                  p.z > b.z - fadeBehindZ &&
                  p.x > b.x - 105 &&
                  p.x < b.x + b.w + 105 &&
                  Z.getIsoDepth(p.x, p.z) < Z.getIsoDepth(b.x + b.w * 0.5, b.z + b.d * 0.5)
              );
              ctx.save();
              if (heroBehind) ctx.globalAlpha = 0.36;

              const isBahnhofLuxury = Boolean(zone.id === 1 && Z.drawIsoBahnhofstrasseBoutique3D);
              const loc = Z.locText || ((o) => (o && o.en) || "");
              const enterPrompt = loc({ en: "▲ ENTER BOUTIQUE [E]", de: "▲ BOUTIQUE BETRETEN [E]", zh: "▲ 进入精品店 [E]" });

              if (isBahnhofLuxury && b.corner === "nw") {
                // === BAHNHOFSTRASSE NW BLOCK: CONFISERIE SPRÜNGLI 1836 FLAGSHIP + FRAUMÜNSTER SPIRE ===
                const lmSlotW = 136;
                const shopW = b.w - lmSlotW;
                const dSprungli = zone.doors && zone.doors[0];
                const isNSpr = Boolean(nearDoor && dSprungli && nearDoor.shopId === dSprungli.shopId);
                Z.drawIsoBahnhofstrasseBoutique3D(ctx, b.x + lmSlotW, b.z, shopW, b.d, b.h + 8, {
                  brand: "CONFISERIE SPRÜNGLI • 1836",
                  storeColor: "#581124",
                  awningColor: "#881337",
                  carpetColor: "#881337",
                  displayKind: "patisserie",
                  roofMat: "slate_roof",
                  hasDome: true,
                  doorCenterX: dist.ox + SHOP_DOOR_OX,
                  doorLabel: "",
                  badgeColor: "#881337",
                  isNear: isNSpr,
                  prompt: enterPrompt,
                  signY: 102,
                  isNight
                }, camX, camZ, time);
                if (lmSpec && Z.drawCityLandmarkTower) {
                  Z.drawCityLandmarkTower(ctx, lmSpec.style, b.x + 6, b.z + b.d - 6, camX, camZ, time, lmSpec.label);
                }
              } else if (isBahnhofLuxury && b.corner === "ne") {
                // === BAHNHOFSTRASSE NE BLOCK: BUCHERER HAUTE HORLOGERIE (EAST) + GLOBUS PARADEPLATZ PALAIS & VBZ TRAM 6/11 HALTESTELLE (WEST) ===
                const splitW = 192;
                const eastW = b.w - splitW;
                const isNWatch = Boolean(nearDoor && nearDoor.shopId === "swiss_watch_boutique");
                // 1) East Flagship FIRST (+wx): Bucherer & Chronométrie Helvetia — Enterable Swiss Watch Boutique!
                Z.drawIsoBahnhofstrasseBoutique3D(ctx, b.x + splitW, b.z, eastW, b.d, b.h + 6, {
                  brand: "⌚ BUCHERER • HORLOGERIE",
                  storeColor: "#064e3b",
                  awningColor: "#065f46",
                  carpetColor: "#065f46",
                  displayKind: "watches",
                  roofMat: "slate_roof",
                  hasWatchClock: true,
                  doorCenterX: dist.ox + 1146,
                  doorLabel: "",
                  badgeColor: "#065f46",
                  isNear: isNWatch,
                  prompt: enterPrompt,
                  signY: 102,
                  isNight
                }, camX, camZ, time);
                // 2) West Flagship SECOND (-wx): Globus & Paradeplatz Palais with Copper Cupola + N-S Avenue Vitrines!
                Z.drawIsoBahnhofstrasseBoutique3D(ctx, b.x, b.z, splitW, b.d, b.h + 14, {
                  brand: "🏛️ GLOBUS • PARADEPLATZ",
                  westBrand: "🏛️ BAHNHOFSTRASSE PALAIS",
                  storeColor: "#6b5539",
                  awningColor: "#1e3a8a",
                  westAwning: true,
                  displayKind: "dept",
                  roofMat: "copper_roof",
                  hasDome: true,
                  signY: 142,
                  isNight
                }, camX, camZ, time);
                // 3) Authentic Blue-White VBZ / ZVV Paradeplatz Tram 6/11 Glass Shelter Canopy in front of Globus!
                const st = (zone.transitStops && zone.transitStops[0]) || { label: "PARADEPLATZ TRAM 6/11" };
                const sX = dist.ox + STATION_DOOR_OX;
                const sZ = b.z + b.d;
                const isNTr = Boolean(nearTransit && nearTransit.portalType !== "metro" && Math.abs(nearTransit.x - sX) < 105);
                if (Z.drawIsoTexturedBox) {
                  Z.drawIsoTexturedBox(ctx, sX - 66, sZ - 8, 52, 132, 26, 7, {
                    topMat: "#005bbb", wallUMat: "#e0f2fe", wallVMat: "#003d82", strokeU: "#0f172a", strokeV: "#0f172a", shadow: false
                  }, camX, camZ);
                }
                const totemPt = Z.projectIso(sX - 78, sZ + 8, 44, camX, camZ);
                ctx.save();
                ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3.2;
                ctx.beginPath(); ctx.moveTo(totemPt.sx, totemPt.sy + 34); ctx.lineTo(totemPt.sx, totemPt.sy - 14); ctx.stroke();
                if (Z.drawRoundedBox && Z.drawCrispText) {
                  Z.drawRoundedBox(ctx, totemPt.sx - 22, totemPt.sy - 30, 44, 22, 4, "#005bbb", "#ffffff", 1.6);
                  Z.drawCrispText(ctx, "VBZ", totemPt.sx, totemPt.sy - 15, { size: 9.8, align: "center", family: Z.FONT_MONO, color: "#ffffff", outline: null });
                }
                ctx.restore();
                if (Z.drawIsoArchedEntrance) {
                  Z.drawIsoArchedEntrance(ctx, sX, sZ, 84, 78, {
                    label: "",
                    doorColor: "rgba(0, 91, 187, 0.72)",
                    isNear: isNTr,
                    prompt: loc({ en: "🚋 PARADEPLATZ TRAM [E]", de: "🚋 PARADEPLATZ TRAM [E]", zh: "🚋 阅兵广场电车站 [E]" }),
                    time
                  }, camX, camZ);
                }
                if (Z.drawRoundedBox && Z.drawCrispText) {
                  const sPt = Z.projectIso(sX, sZ + 4, 110, camX, camZ);
                  const bw = Math.max(150, st.label.length * 7.5 + 24);
                  Z.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 13, bw, 24, 5, "#005bbb", isNTr ? "#fde047" : "#ffffff", isNTr ? 2.4 : 1.8);
                  Z.drawCrispText(ctx, st.label, sPt.sx, sPt.sy + 4, { size: 11, align: "center", family: Z.FONT_MONO, color: "#ffffff", outline: null });
                  const ledPt = Z.projectIso(sX, sZ + 8, 66, camX, camZ);
                  Z.drawRoundedBox(ctx, ledPt.sx - 56, ledPt.sy - 8, 112, 16, 3, "#090d16", "#334155", 1.2);
                  Z.drawCrispText(ctx, "ZVV  6 • 11  2'", ledPt.sx, ledPt.sy + 3, { size: 9.0, align: "center", family: Z.FONT_MONO, color: "#fb923c", outline: null });
                }
              } else if (isBahnhofLuxury && b.corner === "sw") {
                // === BAHNHOFSTRASSE SW BLOCK: MAISON VALOIS HAUTE COUTURE (EAST) + MAISON LÉMAN MAROQUINERIE & SILK (WEST) ===
                const splitW = 178;
                const eastW = b.w - splitW;
                const isNCouture = Boolean(nearDoor && nearDoor.shopId === "bahnhof_couture");
                // East Flagship FIRST (+wx): Maison Valois Haute Couture
                Z.drawIsoBahnhofstrasseBoutique3D(ctx, b.x + splitW, b.z + 8, eastW, b.d - 8, b.h + 18, {
                  brand: "👗 MAISON VALOIS • COUTURE",
                  storeColor: "#111827",
                  awningColor: "#18181b",
                  displayKind: "couture",
                  roofMat: "slate_roof",
                  isNear: isNCouture,
                  isNight
                }, camX, camZ, time);
                // West Flagship SECOND (-wx): Maison Léman Maroquinerie & Silk
                Z.drawIsoBahnhofstrasseBoutique3D(ctx, b.x, b.z, splitW, b.d, b.h + 6, {
                  brand: "👜 MAISON LÉMAN • SILK",
                  storeColor: "#7c2d12",
                  awningColor: "#c2410c",
                  displayKind: "leather",
                  roofMat: "terracotta_roof",
                  isNight
                }, camX, camZ, time);
              } else if (isBahnhofLuxury && b.corner === "se") {
                // === BAHNHOFSTRASSE SE BLOCK: ORELL FÜSSLI BAHNHOFSTRASSE (EAST) + MAISON AURUM HAUTE JOAILLERIE (WEST, N-S AVENUE ENTRANCE!) ===
                const splitW = 198;
                const eastW = b.w - splitW;
                const isNOrell = Boolean(nearDoor && nearDoor.shopId === "orell");
                const isNJewel = Boolean(nearDoor && nearDoor.shopId === "bahnhof_joaillerie");
                // East Flagship FIRST (+wx): Orell Füssli Bahnhofstrasse Heritage Bookstore
                Z.drawIsoBahnhofstrasseBoutique3D(ctx, b.x + splitW, b.z + 8, eastW, b.d - 8, b.h + 12, {
                  brand: "📚 ORELL FÜSSLI • BOOKS",
                  storeColor: "#115e59",
                  awningColor: "#0f766e",
                  displayKind: "books",
                  roofMat: "slate_roof",
                  isNear: isNOrell,
                  isNight
                }, camX, camZ, time);
                // West Flagship SECOND (-wx): Maison Aurum & Beyer Haute Joaillerie — Prominent West Wall + Enterable Avenue Door!
                Z.drawIsoBahnhofstrasseBoutique3D(ctx, b.x, b.z, splitW, b.d, b.h + 22, {
                  brand: "💎 MAISON AURUM • ZÜRICH",
                  westBrand: "💎 MAISON AURUM • JOAILLERIE",
                  storeColor: "#172554",
                  awningColor: "#1e3a8a",
                  carpetColor: "#1e3a8a",
                  westAwning: true,
                  displayKind: "jewelry",
                  roofMat: "copper_roof",
                  hasDome: true,
                  doorWestZ: dist.oz + 845,
                  isNear: isNJewel,
                  prompt: enterPrompt,
                  isNight
                }, camX, camZ, time);
              } else if (b.hasStop && Z.drawRealSwissStation3D && Z.getZoneStationStyle) {
                const st = (zone.transitStops && zone.transitStops[0]) || { label: zone.shortName };
                const wcSt = WORLD_CITY_CONFIGS[zone.id];
                const subD = dist.subDistrict;
                const sX = dist.ox + STATION_DOOR_OX;
                const isN = Boolean(nearTransit && nearTransit.portalType !== "metro" && Math.abs(nearTransit.x - sX) < 105);
                const apProfSt = isAirCellEarly && Z.getAirportTerminalProfile ? Z.getAirportTerminalProfile(zone, dist) : null;
                Z.drawRealSwissStation3D(
                  ctx,
                  Z.getZoneStationStyle(zone, dist),
                  b.x,
                  b.z,
                  b.w,
                  b.d,
                  b.h,
                  {
                    doorX: sX,
                    isNear: isN,
                    isNight,
                    airportProfile: apProfSt,
                    stationLabel: (subD && subD.stationLabel) || (wcSt && wcSt.stationLabel) || st.label,
                    metroLineCode: subD && subD.metroLineCode,
                    metroLineColor: subD && subD.metroLineColor,
                    isElevatedMetro: Boolean(subD && subD.metroStationKind === "elevated"),
                    metroLines: (subD && subD.metroLines) || null
                  },
                  camX,
                  camZ,
                  time
                );
              } else {
                // MULTI-WING STEPPED 3D SWISS TOWNHOUSE / AUTHENTIC SHANGHAI METROPOLIS ARCHITECTURE + 100% UNOCCLUDED CITY LANDMARK MONUMENTS!
                // Painter's order in 45° Iso (+wx = NE/back, -wx = SW/front): ALWAYS draw East wing FIRST, West wing/Landmark SECOND!
                const baseRoofH = prof.roofStyle === "chalet" ? 42 : 50;
                const altRoofMat = prof.roofMat === "terracotta_roof" ? "slate_roof" : prof.roofMat === "slate_roof" ? "copper_roof" : "terracotta_roof";
                const distDoors = getOpenWorldShopDoors(dist, zone);
                const primaryDoor = distDoors[0] || (zone.doors && zone.doors[0]) || null;
                const hasFrontLandmark = Boolean(b.hasDoor && lmSpec && lmSpec.placement === "nw_front" && Z.drawCityLandmarkTower);
                const shSf = zone.id === 24 && dist.subDistrict && dist.subDistrict.storefronts ? dist.subDistrict.storefronts : null;
                // Preserve dedicated regional skyscraper textures (Dubai gold glass, NYC cast-iron/limestone, HK pastel mosaic, Tokyo concrete, Seoul granite, Sydney sandstone) instead of flattening tall towers to generic blue glass!
                const KEEP_TALL_WALL_MATS = {
                  modern_glass: true,
                  dubai_gold_glass: true,
                  nyc_soho_castiron: true,
                  hk_pastel_mosaic: true,
                  tokyo_tile_concrete: true,
                  seoul_granite_brick: true,
                  bern_sandstone: true,
                  london_stock_brick: true,
                  red_brick: true,
                  singapore_peranakan: true
                };
                const resolveTallWallMat = (mat, isFlatTall) => {
                  if (!isFlatTall) return mat;
                  return KEEP_TALL_WALL_MATS[mat] ? mat : "modern_glass";
                };

                const apProfNw = isAirCellEarly && b.hasDoor && Z.getAirportTerminalProfile ? Z.getAirportTerminalProfile(zone, dist) : null;
                if (apProfNw && Z.drawIsoAirportSisterTerminal3D) {
                  // === AUTHENTIC REAL-WORLD SISTER TERMINAL ON NW AIRPORT BLOCK (T1/T2/T4/HARVEY MILK/THE CIRCLE/DOMESTIC/SKYPARK!) ===
                  Z.drawIsoAirportSisterTerminal3D(ctx, apProfNw, b.x, b.z, b.w, b.d, b.h, { isNight }, camX, camZ, time);
                  if (primaryDoor && Z.drawIsoArchedEntrance) {
                    const dX = dist.ox + SHOP_DOOR_OX;
                    const dZ = dist.oz + SHOP_DOOR_OZ;
                    const isN = Boolean(nearDoor && nearDoor.shopId === primaryDoor.shopId);
                    Z.drawIsoArchedEntrance(ctx, dX, dZ, 82, 82, {
                      label: primaryDoor.label,
                      modernAirport: true,
                      accentColor: apProfNw.trimCol || apProfNw.accentCol || "#0284c7",
                      badgeColor: primaryDoor.awning || apProfNw.accentCol || "#0f172a",
                      openRatio: 0,
                      isNear: isN,
                      prompt: loc({ en: "▲ ENTER TERMINAL SHOP [E]", de: "▲ TERMINAL-SHOP [E]", zh: "▲ 进入航站楼免税店 [E]" }),
                      time
                    }, camX, camZ);
                  }
                } else if (shSf && Z.drawIsoShanghaiBuilding3D && b.hasDoor) {
                  // === AUTHENTIC SHANGHAI DISTRICT NW FLAGSHIP BLOCK (IFC / PEACE HOTEL / PLAZA 66 / WUKANG CAFÉ / ZHANGJIANG AI LAB / SUNRISE DUTY FREE!) ===
                  const shDoor = primaryDoor;
                  const shKind = (dist.subDistrict.shopDoor && dist.subDistrict.shopDoor.displayKind) || "mall";
                  const lmSlotW = hasFrontLandmark ? 136 : 0;
                  const shopW = b.w - lmSlotW;
                  Z.drawIsoShanghaiBuilding3D(ctx, b.x + lmSlotW, b.z, shopW, b.d, b.h + (shKind === "mall" || shKind === "tech" ? 28 : 12), {
                    label: "",
                    accentColor: shSf.nwAccent || (shDoor && shDoor.awning) || "#0284c7",
                    kind: shKind,
                    wallMat: prof.wallMat,
                    doorCenterX: shDoor ? dist.ox + SHOP_DOOR_OX : null,
                    isNight
                  }, camX, camZ, time);
                  if (shDoor && Z.drawIsoArchedEntrance) {
                    const dX = dist.ox + SHOP_DOOR_OX;
                    const dZ = dist.oz + SHOP_DOOR_OZ;
                    const isN = Boolean(nearDoor && nearDoor.shopId === shDoor.shopId);
                    Z.drawIsoArchedEntrance(ctx, dX, dZ, 82, 88, {
                      label: shDoor.label,
                      badgeColor: shDoor.awning || "#0284c7",
                      openRatio: 0,
                      isNear: isN,
                      prompt: loc({ en: "▲ ENTER VENUE [E]", de: "▲ BETRETEN [E]", zh: "▲ 进入商铺 [E]" }),
                      time
                    }, camX, camZ);
                  }
                  if (hasFrontLandmark) {
                    Z.drawCityLandmarkTower(ctx, lmSpec.style, b.x + 6, b.z + b.d - 6, camX, camZ, time, lmSpec.label);
                  }
                } else if (shSf && Z.drawIsoShanghaiBuilding3D && b.isSouth) {
                  // === AUTHENTIC SHANGHAI DISTRICT SW & SE COMMERCIAL BLOCKS (REAL MALLS, BANKS, CAFÉS, BOOKSTORES & TECH HUBS!) ===
                  const splitLeft = b.corner === "sw" ? Math.round(b.w * 0.52) : Math.round(b.w * 0.48);
                  const splitRight = b.w - splitLeft;
                  const sfLeft = b.corner === "sw" ? shSf.swLeft : shSf.seLeft;
                  const sfRight = b.corner === "sw" ? shSf.swRight : shSf.seRight;
                  const hLeft = b.corner === "sw" ? b.h + 46 : b.h + 16;
                  const hRight = b.corner === "sw" ? b.h + 14 : b.h + 52;
                  // East Wing FIRST (+wx), West Wing SECOND (-wx) for crisp 45° Iso Painter's Order!
                  Z.drawIsoShanghaiBuilding3D(ctx, b.x + splitLeft, b.z + 10, splitRight, b.d - 10, hRight, {
                    label: sfRight && sfRight.label,
                    accentColor: (sfRight && sfRight.color) || "#0284c7",
                    kind: (sfRight && sfRight.kind) || "mall",
                    wallMat: sfRight && (sfRight.kind === "heritage" || sfRight.kind === "books") ? prof.wallMat : undefined,
                    isNight
                  }, camX, camZ, time);
                  Z.drawIsoShanghaiBuilding3D(ctx, b.x, b.z, splitLeft, b.d, hLeft, {
                    label: sfLeft && sfLeft.label,
                    accentColor: (sfLeft && sfLeft.color) || "#0369a1",
                    kind: (sfLeft && sfLeft.kind) || "glass",
                    wallMat: sfLeft && (sfLeft.kind === "heritage" || sfLeft.kind === "books") ? prof.wallMat : undefined,
                    isNight
                  }, camX, camZ, time);
                } else if (hasFrontLandmark) {
                  // 1) East Shop Wing (ox+202..424, w=222, holds Vaulted Shop Entrance centered cleanly at ox+245!) — drawn FIRST (back)!
                  const lmSlotW = 136;
                  const shopW = b.w - lmSlotW;
                  const effRoofStyle = b.roofOverride || (b.h >= 205 ? "flat" : prof.roofStyle);
                  const isFlatTall = b.roofOverride === "flat" && b.h >= 205;
                  const effWallMat = resolveTallWallMat(prof.wallMat, isFlatTall);
                  Z.drawIsoTexturedBox(ctx, b.x + lmSlotW, b.z, 0, shopW, b.d, b.h, {
                    topMat: effRoofStyle === "flat" ? "slate_roof" : prof.roofMat,
                    wallMat: effWallMat,
                    roofStyle: effRoofStyle,
                    roofMat: effRoofStyle === "flat" ? "slate_roof" : prof.roofMat,
                    roofH: effRoofStyle === "flat" ? 0 : baseRoofH,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade && effRoofStyle !== "flat"),
                    hasErker: Boolean(prof.hasErker && effRoofStyle !== "flat"),
                    shutterColor: effRoofStyle === "flat" ? null : prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes && effRoofStyle !== "flat"),
                    facadeStyle: prof.facadeStyle || null,
                    awningColor: prof.awningColor,
                    doorCenterX: primaryDoor ? dist.ox + SHOP_DOOR_OX : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);

                  // Vaulted Shop Entrance drawn cleanly on the East Shop Wing BEFORE the West Landmark so depth never clips!
                  if (primaryDoor && Z.drawIsoArchedEntrance) {
                    const door = primaryDoor;
                    const dX = dist.ox + SHOP_DOOR_OX;
                    const dZ = dist.oz + SHOP_DOOR_OZ;
                    const isN = Boolean(nearDoor && nearDoor.shopId === door.shopId);
                    const loc = Z.locText || ((o) => (o && o.en) || "");
                    Z.drawIsoArchedEntrance(ctx, dX, dZ, 78, 86, {
                      label: door.label,
                      badgeColor: door.awning || "#7c2d12",
                      openRatio: 0,
                      isNear: isN,
                      prompt: loc({ en: "▲ ENTER SHOP [E]", de: "▲ LADEN BETRETEN [E]", zh: "▲ 进入商店 [E]" }),
                      time
                    }, camX, camZ);
                  }

                  // 2) ICONIC 3D SWISS CITY LANDMARK MONUMENT on the unobstructed West Street-Front Corner Plot (ox+72..198, oz+264) — drawn SECOND (100% UNOCCLUDED)!
                  Z.drawCityLandmarkTower(ctx, lmSpec.style, b.x + 6, b.z + b.d - 6, camX, camZ, time, lmSpec.label);
                } else if (b.hasDoor && !prof.isFortress) {
                  // NW Shop Block without front tower (Airports / Waterfront-landmark cities / Modern CBDs): East Taller Corner Wing FIRST, West Shop Wing SECOND!
                  const effRoofStyle = b.roofOverride || (b.h >= 205 ? "flat" : prof.roofStyle);
                  const isFlatTall = b.roofOverride === "flat" && b.h >= 205;
                  const effWallMat = resolveTallWallMat(prof.wallMat, isFlatTall);
                  const effAccentMat = resolveTallWallMat(prof.accentWallMat || prof.wallMat, isFlatTall);
                  const wMain = 246;
                  const wWing = b.w - wMain;
                  const wingAdd = b.tier === "supertall" ? 44 : b.tier === "highrise" ? 30 : b.tier === "lowrise" ? 8 : 22;
                  const wingH = b.h + wingAdd;
                  Z.drawIsoTexturedBox(ctx, b.x + wMain, b.z + 10, 0, wWing, b.d - 10, wingH, {
                    topMat: effRoofStyle === "flat" ? "slate_roof" : altRoofMat,
                    wallMat: effAccentMat,
                    roofStyle: effRoofStyle === "chalet" ? "chalet" : effRoofStyle === "flat" ? "flat" : "mansard",
                    roofMat: altRoofMat,
                    roofH: effRoofStyle === "flat" ? 0 : 40,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade && effRoofStyle !== "flat"),
                    shutterColor: effRoofStyle === "flat" ? null : prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes && effRoofStyle !== "flat"),
                    facadeStyle: prof.facadeStyle || null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
                  Z.drawIsoTexturedBox(ctx, b.x, b.z, 0, wMain, b.d, b.h, {
                    topMat: effRoofStyle === "flat" ? "slate_roof" : prof.roofMat,
                    wallMat: effWallMat,
                    roofStyle: effRoofStyle,
                    roofMat: prof.roofMat,
                    roofH: effRoofStyle === "flat" ? 0 : baseRoofH,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade && effRoofStyle !== "flat"),
                    hasErker: Boolean(prof.hasErker && effRoofStyle !== "flat"),
                    shutterColor: effRoofStyle === "flat" ? null : prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes && effRoofStyle !== "flat"),
                    facadeStyle: prof.facadeStyle || null,
                    awningColor: prof.awningColor,
                    doorCenterX: primaryDoor ? dist.ox + SHOP_DOOR_OX : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
                  if (effRoofStyle === "flat" && wingH >= 225) {
                    const cX = b.x + wMain + Math.round(wWing * 0.16);
                    const cZ = b.z + 10 + Math.round((b.d - 10) * 0.18);
                    const cW = Math.max(36, Math.round(wWing * 0.68));
                    const cD = Math.max(36, Math.round((b.d - 10) * 0.64));
                    const cH = b.tier === "supertall" ? 48 : 28;
                    Z.drawIsoTexturedBox(ctx, cX, cZ, wingH, cW, cD, cH, {
                      topMat: "#0f172a",
                      wallMat: effAccentMat,
                      roofStyle: "flat",
                      windows: true,
                      isNight,
                      shadow: false,
                      relief: false
                    }, camX, camZ);
                    // Aviation red beacon spire on supertall towers
                    if (b.tier === "supertall") {
                      const spBase = Z.projectIso(cX + cW * 0.5, cZ + cD * 0.5, wingH + cH, camX, camZ);
                      const spTip = Z.projectIso(cX + cW * 0.5, cZ + cD * 0.5, wingH + cH + 34, camX, camZ);
                      ctx.save();
                      ctx.strokeStyle = "#cbd5e1";
                      ctx.lineWidth = 2;
                      ctx.beginPath();
                      ctx.moveTo(spBase.sx, spBase.sy);
                      ctx.lineTo(spTip.sx, spTip.sy);
                      ctx.stroke();
                      if (Math.sin((time || 0) * 0.008 + b.x) > -0.15) {
                        ctx.fillStyle = "#ef4444";
                        ctx.beginPath();
                        ctx.arc(spTip.sx, spTip.sy, 3.2, 0, Math.PI * 2);
                        ctx.fill();
                      }
                      ctx.restore();
                    }
                  }
                } else if (b.isSouth && !prof.isFortress) {
                  // SW & SE South Blocks: Stepped Twin Architectural Wings Reflecting Real City Skyline Heights!
                  const effRoofStyle = b.roofOverride || (b.h >= 205 ? "flat" : prof.roofStyle);
                  const isFlatTall = b.roofOverride === "flat" && b.h >= 205;
                  const effWallMat = resolveTallWallMat(prof.wallMat, isFlatTall);
                  const effAccentMat = resolveTallWallMat(prof.accentWallMat || prof.wallMat, isFlatTall);
                  const splitLeft = b.corner === "sw" ? Math.round(b.w * 0.56) : Math.round(b.w * 0.44);
                  const splitRight = b.w - splitLeft;
                  const tallAdd = b.tier === "supertall" ? 44 : b.tier === "highrise" ? 32 : b.tier === "lowrise" ? 8 : 18;
                  const hLeft = b.corner === "sw" ? b.h + tallAdd : Math.max(76, b.h - 10);
                  const hRight = b.corner === "sw" ? Math.max(76, b.h - 12) : b.h + tallAdd + 6;
                  const wingRoofStyle = effRoofStyle === "chalet" ? "chalet" : effRoofStyle === "flat" ? "flat" : "gable";
                  Z.drawIsoTexturedBox(ctx, b.x + splitLeft, b.z + 12, 0, splitRight, b.d - 12, hRight, {
                    topMat: effRoofStyle === "flat" ? "slate_roof" : altRoofMat,
                    wallMat: b.corner === "sw" ? effWallMat : effAccentMat,
                    roofStyle: wingRoofStyle,
                    roofMat: altRoofMat,
                    roofH: effRoofStyle === "flat" ? 0 : 42,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade && effRoofStyle !== "flat"),
                    hasErker: Boolean(prof.hasErker && b.corner === "se" && effRoofStyle !== "flat"),
                    shutterColor: effRoofStyle === "flat" ? null : prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes && effRoofStyle !== "flat"),
                    facadeStyle: prof.facadeStyle || null,
                    awningColor: b.corner === "se" ? prof.awningColor : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
                  if (effRoofStyle === "flat" && hRight >= 225) {
                    const cX = b.x + splitLeft + Math.round(splitRight * 0.16);
                    const cZ = b.z + 12 + Math.round((b.d - 12) * 0.18);
                    const cW = Math.max(40, Math.round(splitRight * 0.68));
                    const cD = Math.max(40, Math.round((b.d - 12) * 0.64));
                    const cH = b.tier === "supertall" ? 54 : 30;
                    Z.drawIsoTexturedBox(ctx, cX, cZ, hRight, cW, cD, cH, {
                      topMat: "#0f172a",
                      wallMat: b.corner === "sw" ? effWallMat : effAccentMat,
                      roofStyle: "flat",
                      windows: true,
                      isNight,
                      shadow: false,
                      relief: false
                    }, camX, camZ);
                    if (b.tier === "supertall") {
                      const spBase = Z.projectIso(cX + cW * 0.5, cZ + cD * 0.5, hRight + cH, camX, camZ);
                      const spTip = Z.projectIso(cX + cW * 0.5, cZ + cD * 0.5, hRight + cH + 38, camX, camZ);
                      ctx.save();
                      ctx.strokeStyle = "#cbd5e1";
                      ctx.lineWidth = 2.2;
                      ctx.beginPath();
                      ctx.moveTo(spBase.sx, spBase.sy);
                      ctx.lineTo(spTip.sx, spTip.sy);
                      ctx.stroke();
                      if (Math.sin((time || 0) * 0.008 + b.z) > -0.15) {
                        ctx.fillStyle = "#ef4444";
                        ctx.beginPath();
                        ctx.arc(spTip.sx, spTip.sy, 3.2, 0, Math.PI * 2);
                        ctx.fill();
                      }
                      ctx.restore();
                    }
                  }
                  Z.drawIsoTexturedBox(ctx, b.x, b.z, 0, splitLeft, b.d, hLeft, {
                    topMat: effRoofStyle === "flat" ? "slate_roof" : prof.roofMat,
                    wallMat: b.corner === "sw" ? effAccentMat : effWallMat,
                    roofStyle: effRoofStyle,
                    roofMat: prof.roofMat,
                    roofH: effRoofStyle === "flat" ? 0 : baseRoofH,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade && effRoofStyle !== "flat"),
                    hasErker: Boolean(prof.hasErker && b.corner === "sw" && effRoofStyle !== "flat"),
                    shutterColor: effRoofStyle === "flat" ? null : prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes && effRoofStyle !== "flat"),
                    facadeStyle: prof.facadeStyle || null,
                    awningColor: b.corner === "se" ? prof.awningColor : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
                  if (effRoofStyle === "flat" && hLeft >= 225) {
                    const cX = b.x + Math.round(splitLeft * 0.16);
                    const cZ = b.z + Math.round(b.d * 0.18);
                    const cW = Math.max(40, Math.round(splitLeft * 0.68));
                    const cD = Math.max(40, Math.round(b.d * 0.64));
                    const cH = b.tier === "supertall" ? 50 : 28;
                    Z.drawIsoTexturedBox(ctx, cX, cZ, hLeft, cW, cD, cH, {
                      topMat: "#0f172a",
                      wallMat: b.corner === "sw" ? effAccentMat : effWallMat,
                      roofStyle: "flat",
                      windows: true,
                      isNight,
                      shadow: false,
                      relief: false
                    }, camX, camZ);
                  }
                } else {
                  const wMat = b.corner === "sw" ? prof.accentWallMat : prof.wallMat;
                  Z.drawIsoTexturedBox(ctx, b.x, b.z, 0, b.w, b.d, b.h, {
                    topMat: prof.roofStyle === "battlement" ? "swiss_cobble" : prof.roofMat,
                    wallMat: wMat,
                    roofStyle: prof.roofStyle,
                    roofMat: prof.roofMat,
                    roofH: baseRoofH,
                    windows: !prof.isFortress,
                    groundArcade: Boolean(prof.groundArcade && !b.hasDoor),
                    hasErker: Boolean(prof.hasErker),
                    shutterColor: prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes),
                    facadeStyle: prof.facadeStyle || null,
                    awningColor: b.corner === "nw" || b.corner === "se" ? prof.awningColor : null,
                    doorCenterX: b.hasDoor && primaryDoor ? dist.ox + SHOP_DOOR_OX : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
                }

                // Vaulted Shop Entrance on NW Block (when not already drawn in the airport sister terminal, hasFrontLandmark or Shanghai branch above)
                if (!apProfNw && !(shSf && Z.drawIsoShanghaiBuilding3D) && !hasFrontLandmark && b.hasDoor && primaryDoor && Z.drawIsoArchedEntrance) {
                  const door = primaryDoor;
                  const dX = dist.ox + SHOP_DOOR_OX;
                  const dZ = dist.oz + SHOP_DOOR_OZ;
                  const isN = Boolean(nearDoor && nearDoor.shopId === door.shopId);
                  const loc = Z.locText || ((o) => (o && o.en) || "");
                  Z.drawIsoArchedEntrance(ctx, dX, dZ, 78, 86, {
                    label: door.label,
                    badgeColor: door.awning || "#7c2d12",
                    openRatio: 0,
                    isNear: isN,
                    prompt: loc({ en: "▲ ENTER SHOP [E]", de: "▲ LADEN BETRETEN [E]", zh: "▲ 进入商店 [E]" }),
                    time
                  }, camX, camZ);
                }
              }

              ctx.restore();
            }
          });
        }

        // PHYSICAL 3D BUILDING ENTRANCE PORTALS FOR LINKED INTERIORS & SPECIAL ARENAS (Hallenbad Oerlikon, Prime Tower 18F/35F, Gotthard Bunker, KKW Leibstadt, Meiringen Air Base, Thun Tank Arena, Botanical Lawn, Titlis & First Cableways!)
        const bldgPortals = getOpenWorldBuildingPortals(dist, zone);
        if (bldgPortals.length > 0) {
          const locBp = Z.locText || ((o) => (o && o.en) || "");
          const bpPrompt = locBp({ en: "▲ ENTER BUILDING [E]", de: "▲ GEBÄUDE BETRETEN [E]", zh: "▲ 进入建筑场景 [E]" });
          for (const bp of bldgPortals) {
            const isNearBp = Boolean(p && Math.hypot(p.x - bp.x, p.z - bp.z) <= 104);
            if (bp.side === "south" && Z.drawIsoBoutiquePromenadeEntry3D) {
              renderables.push({
                wx: bp.x,
                wz: bp.z - 6,
                z: bp.z - 6,
                nativeIso: true,
                draw: () =>
                  Z.drawIsoBoutiquePromenadeEntry3D(
                    ctx,
                    bp.x,
                    bp.z,
                    { label: bp.label, color: bp.accentColor || "#0284c7", carpetColor: bp.carpetColor || "#0369a1", isNear: isNearBp, prompt: bpPrompt },
                    camX,
                    camZ,
                    time
                  )
              });
            } else if (Z.drawIsoArchedEntrance) {
              renderables.push({
                wx: bp.x,
                wz: bp.z + 1,
                z: bp.z + 1,
                nativeIso: true,
                draw: () =>
                  Z.drawIsoArchedEntrance(
                    ctx,
                    bp.x,
                    bp.z,
                    82,
                    90,
                    { label: bp.label, badgeColor: bp.accentColor || "#0284c7", isNear: isNearBp, prompt: bpPrompt, time },
                    camX,
                    camZ
                  )
              });
            }
          }
        }

        // BAHNHOFSTRASSE LUXURY PROMENADE ENHANCEMENTS: South-Curb Flagship Entrances, Sprüngli Sidewalk Café Terrace, Zürcher Brunnen, Linden Boulevard Trees & Overhead "Lucy" Fairy-Light Canopies!
        if (zone.id === 1) {
          const locBhf = Z.locText || ((o) => (o && o.en) || "");
          const bhfPrompt = locBhf({ en: "▲ ENTER BOUTIQUE [E]", de: "▲ BOUTIQUE BETRETEN [E]", zh: "▲ 进入精品店 [E]" });
          // 1) South Promenade Enterable Luxury Flagship Entrances (Maison Valois Couture & Orell Füssli Books!)
          if (Z.drawIsoBoutiquePromenadeEntry3D) {
            const southBoutiques = [
              { x: dist.ox + 334, z: dist.oz + 732, shopId: "bahnhof_couture", label: "👗 MAISON VALOIS COUTURE", color: "#111827", carpetColor: "#881337" },
              { x: dist.ox + 1148, z: dist.oz + 732, shopId: "orell", label: "📚 ORELL FÜSSLI BOOKS", color: "#115e59", carpetColor: "#0f766e" }
            ];
            for (const sb of southBoutiques) {
              const isN = Boolean(nearDoor && nearDoor.shopId === sb.shopId);
              renderables.push({
                wx: sb.x,
                wz: sb.z - 6,
                z: sb.z - 6,
                nativeIso: true,
                draw: () => Z.drawIsoBoutiquePromenadeEntry3D(ctx, sb.x, sb.z, { label: sb.label, color: sb.color, carpetColor: sb.carpetColor, isNear: isN, prompt: bhfPrompt }, camX, camZ, time)
              });
            }
          }
          // 2) Confiserie Sprüngli Outdoor Sidewalk Café Terrace (Burgundy-Cream Parasols & Luxemburgerli Bistro Tables!)
          if (Z.drawIsoCafeTerrace3D) {
            const cTx = dist.ox + 314;
            const cTz = dist.oz + 324;
            renderables.push({
              wx: cTx,
              wz: cTz,
              z: cTz,
              nativeIso: true,
              draw: () => Z.drawIsoCafeTerrace3D(ctx, cTx, cTz, { parasolColor: "#881337" }, camX, camZ, time)
            });
          }
          // 3) Historic Zürich Cast-Iron & Granite Drinking Fountain (Zürcher Brunnen) at Paradeplatz Corner!
          if (Z.drawIsoZurichFountain3D) {
            const fX = dist.ox + 462;
            const fZ = dist.oz + 694;
            renderables.push({
              wx: fX,
              wz: fZ,
              z: fZ,
              nativeIso: true,
              draw: () => Z.drawIsoZurichFountain3D(ctx, fX, fZ, {}, camX, camZ, time)
            });
          }
          // 4) Manicured Bahnhofstrasse Linden Trees (Lindenbäume) lining BOTH sides of the Luxury Promenade!
          if (Z.drawIsoTree3D) {
            const lindenCoords = [
              [dist.ox + 126, dist.oz + 340],
              [dist.ox + 848, dist.oz + 340],
              [dist.ox + 1222, dist.oz + 340],
              [dist.ox + 126, dist.oz + 676],
              [dist.ox + 236, dist.oz + 676],
              [dist.ox + 952, dist.oz + 676],
              [dist.ox + 1228, dist.oz + 676],
              [dist.ox + 474, dist.oz + 168],
              [dist.ox + 798, dist.oz + 168],
              [dist.ox + 474, dist.oz + 884],
              [dist.ox + 798, dist.oz + 942]
            ];
            for (const [lx, lz] of lindenCoords) {
              renderables.push({
                wx: lx,
                wz: lz,
                z: lz,
                nativeIso: true,
                draw: () => Z.drawIsoTree3D(ctx, lx, lz, "tree", camX, camZ, time)
              });
            }
          }
          // 5) Iconic Overhead Zürich Bahnhofstrasse "Lucy" Crystalline Fairy-Light Canopies spanning above the promenade!
          if (Z.drawIsoBahnhofLucyLights3D) {
            const isHol = Boolean(Z.isHolidayMode && Z.isHolidayMode());
            const lucySpans = [
              [dist.ox + 185, dist.oz + 278, dist.ox + 185, dist.oz + 732, 18],
              [dist.ox + 385, dist.oz + 278, dist.ox + 385, dist.oz + 732, 18],
              [dist.ox + 895, dist.oz + 278, dist.ox + 895, dist.oz + 732, 18],
              [dist.ox + 1110, dist.oz + 278, dist.ox + 1110, dist.oz + 732, 18],
              [dist.ox + 430, dist.oz + 180, dist.ox + 850, dist.oz + 180, 16],
              [dist.ox + 430, dist.oz + 845, dist.ox + 850, dist.oz + 845, 16]
            ];
            for (const [x0, z0, x1, z1, stCnt] of lucySpans) {
              renderables.push({
                wx: (x0 + x1) * 0.5,
                wz: Math.max(z0, z1) + 40,
                z: Math.max(z0, z1) + 40,
                nativeIso: true,
                draw: () => Z.drawIsoBahnhofLucyLights3D(ctx, x0, z0, x1, z1, { isNight, isHoliday: isHol, strands: stCnt, wy: 140 }, camX, camZ, time)
              });
            }
          }
        }

        // OPEN-AIR AIRPORT FACILITIES: Elevated Inter-Terminal Skybridge/APM + 3 GIANT Parked 3D Widebody Airliners with Authentic Gate Numbers + Live Takeoff Jet + Dedicated Bus Station + Separate Tram/Rail/Metro Pavilion!
        const isAirDistNow = isAirportDistrictCell(dist, zone);
        if (isAirDistNow) {
          const airCountry = (Z.getZoneCountryCode ? Z.getZoneCountryCode(zone) : zone.country) || "CH";
          const airRwy = getAirportRunwayTag(zone, dist);
          const apProfNow = Z.getAirportTerminalProfile ? Z.getAirportTerminalProfile(zone, dist) : null;
          const gateTagsNow = (apProfNow && apProfNow.gateLabels && apProfNow.gateLabels.length >= 3) ? apProfNow.gateLabels : ["GATE A1", "GATE A2", "GATE B1"];
          // 0) Elevated Inter-Terminal Skybridge / People-Mover (APM / AirTrain / Skytrain / CDGVAL / Skymetro) spanning NW Sister Terminal <-> NE Flagship Terminal!
          if (apProfNow && apProfNow.hasSkybridge && Z.drawIsoAirportSkybridge3D) {
            const sbZ = dist.oz + 188;
            renderables.push({
              wx: dist.ox + 640,
              wz: sbZ,
              z: sbZ,
              nativeIso: true,
              isCityStructure: true,
              draw: () => {
                const heroUnder = Boolean(p && p.z < sbZ + 38 && p.z > sbZ - 75 && p.x > dist.ox + 410 && p.x < dist.ox + 870);
                ctx.save();
                if (heroUnder) ctx.globalAlpha = 0.42;
                Z.drawIsoAirportSkybridge3D(ctx, dist.ox + 422, dist.ox + 858, sbZ, apProfNow, isNight, camX, camZ, time);
                ctx.restore();
              }
            });
          }
          // 1) 3 BIG Parked 3D Widebody Commercial Airliners at Authentic Terminal Gates (oz+648 — IMMEDIATELY visible on arrival!)
          if (Z.drawIsoParkedAirliner3D) {
            const standList = [
              [dist.ox + 228, dist.oz + 648, 1, gateTagsNow[0]],
              [dist.ox + 640, dist.oz + 648, 1, gateTagsNow[1]],
              [dist.ox + 1052, dist.oz + 648, -1, gateTagsNow[2]]
            ];
            for (const [px, pz, pf, glbl] of standList) {
              renderables.push({
                wx: px,
                wz: pz,
                z: pz,
                nativeIso: true,
                draw: () => Z.drawIsoParkedAirliner3D(ctx, px, pz, { facing: pf, country: airCountry, gateLabel: glbl, scale: 1.34 }, camX, camZ, time)
              });
            }
            // Live Animated Commercial Jet Rolling & Climbing off the Main Airport International Runway (oz+894)!
            const rCycleMain = ((time * 0.00016 + dist.col * 0.23) % 1 + 1) % 1;
            const mainJetX = dist.ox + 115 + rCycleMain * 1050;
            const mainJetAlt = rCycleMain > 0.58 ? Math.pow((rCycleMain - 0.58) / 0.42, 1.55) * 205 : 0;
            renderables.push({
              wx: mainJetX,
              wz: dist.oz + 894,
              z: dist.oz + 894,
              nativeIso: true,
              draw: () =>
                Z.drawIsoParkedAirliner3D(
                  ctx,
                  mainJetX,
                  dist.oz + 894,
                  { facing: 1, country: airCountry, gateLabel: `RWY ${airRwy.left}`, scale: 1.30, altY: mainJetAlt, isRolling: true },
                  camX,
                  camZ,
                  time
                )
            });
          }
          // 2) Dedicated 3D Airport Bus Station Canopy on NW Ground Transport Plaza (ox+108, oz+292) — strictly separated from Flight Terminal!
          if (Z.drawIsoAirportBusBay3D) {
            const bx = dist.ox + BUS_STATION_OX;
            const bz = dist.oz + BUS_STATION_OZ;
            const nearBus = Boolean(nearTransit && nearTransit.portalType === "bus_bay" && Math.hypot(nearTransit.x - bx, nearTransit.z - bz) < 110);
            const busTitle =
              zone.id === 4
                ? "KLOTEN ZRH • VBG BUS 768"
                : zone.id === 12 || zone.id === 15
                ? "AIRPORT BUS TERMINAL"
                : "AIRPORT BUS STATION";
            renderables.push({
              wx: bx,
              wz: bz,
              z: bz,
              nativeIso: true,
              draw: () => Z.drawIsoAirportBusBay3D(ctx, bx, bz, { isNear: nearBus, label: busTitle, accentColor: "#eab308" }, camX, camZ, time)
            });
          }
        }

        // SEPARATE 3D TRAM / RAIL / METRO TRANSFER PAVILION at EVERY Airport (ZRH, BSL, GVA, SFO, SJC, PVG, SHA, OSL, LHR, CDG, HND, JFK, PEK, etc.)!
        if (isAirDistNow && Z.drawIsoArchedEntrance) {
          const mX = dist.ox + METRO_TRANSFER_OX;
          const mZ = dist.oz + METRO_TRANSFER_OZ;
          const subD = dist.subDistrict;
          const isPvg = Boolean(subD && subD.id === "pvg");
          const isShAir = Boolean(subD && (subD.id === "pvg" || subD.id === "hongqiao"));
          const isSwissAir = zone.id === 4 || zone.id === 12 || zone.id === 15;
          const isBayAir = zone.id === 22 || zone.id === 139;
          const expBadge =
            (subD && subD.expressBadge) ||
            (isPvg
              ? "磁浮431•M2"
              : isShAir
              ? "地铁M2•M10"
              : zone.id === 4
              ? "KLOTEN • SBB/TRAM 10"
              : isSwissAir
              ? "SBB RAIL•TRAM"
              : isBayAir
              ? "BART • CALTRAIN"
              : "METRO / EXP");
          const expCol = isPvg ? "#0891b2" : isShAir ? "#15803d" : isSwissAir ? "#dc2626" : (ACTIVE_WORLD && ACTIVE_WORLD.transitColor) || "#0284c7";
          const nearMetro = Boolean(nearTransit && nearTransit.portalType === "metro" && Math.hypot(nearTransit.x - mX, nearTransit.z - mZ) < 110);
          const loc = Z.locText || ((o) => (o && o.en) || "");
          renderables.push({
            wx: mX,
            wz: mZ + 4,
            z: mZ + 4,
            nativeIso: true,
            draw: () => {
              Z.drawIsoTexturedBox(ctx, mX - 44, mZ - 20, 74, 88, 30, 10, {
                topMat: "#e0f2fe",
                wallUMat: expCol,
                wallVMat: "#0f172a",
                shadow: false,
                relief: false
              }, camX, camZ);
              Z.drawIsoArchedEntrance(ctx, mX, mZ, 76, 74, {
                label: "",
                modernAirport: true,
                accentColor: expCol,
                doorColor: isPvg ? "rgba(6, 182, 212, 0.86)" : isSwissAir ? "rgba(220, 38, 38, 0.84)" : "rgba(2, 132, 199, 0.84)",
                isNear: nearMetro,
                prompt: loc(
                  isPvg
                    ? { en: "🚇 SHANGHAI METRO M2 / MAGLEV 431 [E]", de: "🚇 SHANGHAI METRO M2 / MAGLEV [E]", zh: "🚇 上海地铁2号线 / 磁浮431 入口 [E]" }
                    : isShAir
                    ? { en: "🚇 HONGQIAO METRO M2/M10/APX [E]", de: "🚇 HONGQIAO METRO M2/M10 [E]", zh: "🚇 虹桥地铁 M2/M10/机场线 入口 [E]" }
                    : isSwissAir
                    ? { en: `🚋 ${expBadge} STATION [E]`, de: `🚋 ${expBadge} BAHNHOF [E]`, zh: `🚋 ${expBadge} 火车与电车站 [E]` }
                    : { en: `🚇 ${expBadge} • CITY RAIL [E]`, de: `🚇 ${expBadge} • STADTBAHN [E]`, zh: `🚇 ${expBadge} • 市区轨道交通入口 [E]` }
                ),
                time
              }, camX, camZ);
              const badgePt = Z.projectIso(mX, mZ + 6, 102, camX, camZ);
              ctx.save();
              ctx.fillStyle = isShAir || isSwissAir ? "#dc2626" : expCol;
              ctx.strokeStyle = "#ffffff";
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.arc(badgePt.sx - 44, badgePt.sy, 11.5, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
              if (Z.drawRoundedBox && Z.drawCrispText) {
                Z.drawCrispText(ctx, isSwissAir ? "S" : "M", badgePt.sx - 44, badgePt.sy + 4, {
                  size: 11,
                  align: "center",
                  family: Z.FONT_MONO,
                  color: "#ffffff",
                  outline: null
                });
                Z.drawRoundedBox(ctx, badgePt.sx - 28, badgePt.sy - 10, 96, 20, 5, expCol, "#ffffff", 1.6);
                Z.drawCrispText(ctx, expBadge.slice(0, 13), badgePt.sx + 20, badgePt.sy + 3.5, {
                  size: 9.0,
                  align: "center",
                  family: Z.FONT_MONO,
                  color: "#ffffff",
                  outline: null
                });
              }
              ctx.restore();
            }
          });
        }

        // Boulevard Trees + Authentic Local Self-Rental Bike Dock & Car-Sharing Bay (PubliBike/Mobility CH, Bay Wheels/Zipcar SF, HelloBike/BYD Shanghai, Vélib' Paris, Santander London, Citi Bike NYC, etc.!)
        const isBayDist = BAY_AREA_ZONE_IDS.has(zone.id);
        const wcDistObj = WORLD_CITY_CONFIGS[zone.id] || null;
        if (Z.drawIsoPubliBikeDock3D) {
          const dkX = dist.ox + PUBLIBIKE_DOCK_OX;
          const dkZ = dist.oz + PUBLIBIKE_DOCK_OZ;
          const nearDk = Boolean(p && !p.ridingTramId && !p.inMobilityCar && Math.hypot(p.x - dkX, p.z - dkZ) <= 112);
          const dockArg = wcDistObj
            ? { ...wcDistObj.bikeShare, prompt: `🚲 [V] RENT ${wcDistObj.bikeShare.brand}` }
            : isBayDist;
          renderables.push({
            wx: dkX,
            wz: dkZ,
            z: dkZ,
            nativeIso: true,
            draw: () => Z.drawIsoPubliBikeDock3D(ctx, dkX, dkZ, nearDk, camX, camZ, time, dockArg)
          });
        }
        if (Z.drawIsoMobilityCar3D && !isPedestrianTramBoulevard(zone)) {
          const isShAirDist = Boolean(dist.subDistrict && dist.subDistrict.isAirport);
          const mbX = dist.ox + (isShAirDist ? 1090 : MOBILITY_BAY_OX);
          const mbZ = dist.oz + (isShAirDist ? 704 : MOBILITY_BAY_OZ);
          const nearMb = Boolean(p && !p.ridingTramId && !p.inMobilityCar && Math.hypot(p.x - mbX, p.z - mbZ) <= 118);
          const loc = Z.locText || ((o) => (o && o.en) || "");
          const mbLbl = wcDistObj
            ? nearMb
              ? `🚗 [E] RENT ${wcDistObj.carShare.brand}`
              : `⚡ ${wcDistObj.carShare.brand}`
            : isBayDist
            ? nearMb
              ? loc({ en: "🚗 [E] RENT ZIPCAR / EV", de: "🚗 [E] ZIPCAR / EV MIETEN", zh: "🚗 按 [E] 租借湾区共享电动车" })
              : "⚡ EV SHARE"
            : nearMb
            ? loc({ en: "🚗 [E] RENT MOBILITY CAR", de: "🚗 [E] MOBILITY AUTO MIETEN", zh: "🚗 按 [E] 租借共享汽车自驾" })
            : "🚗 MOBILITY";
          const mbStyle = wcDistObj
            ? { isNear: nearMb, label: mbLbl, topCol: wcDistObj.carShare.topCol, wallCol: wcDistObj.carShare.wallCol, darkCol: wcDistObj.carShare.darkCol }
            : { isNear: nearMb, label: mbLbl, isUS: isBayDist };
          renderables.push({
            wx: mbX,
            wz: mbZ,
            z: mbZ,
            nativeIso: true,
            draw: () => Z.drawIsoMobilityCar3D(ctx, mbX, mbZ, "x", 1, mbStyle, camX, camZ, time)
          });
        }
        const rwFurn = getLocalRoadWidthSpec(ACTIVE_REGION_ID, zone);
        const cornerW = Math.min(438, rwFurn.nsX0 - 12);
        const cornerE = Math.max(840, rwFurn.nsX1 + 14);
        const svHere = Z.getCityStreetViewProfile ? Z.getCityStreetViewProfile(zone, dist) : null;
        const cornerN = Math.max(276, rwFurn.ewZ0 - 14);
        const cornerS = wInfo ? Math.min(712, rwFurn.ewZ1 + 10) : Math.min(726, rwFurn.ewZ1 + 14);
        if (Z.drawIsoTree3D && !prof.isFortress) {
          const tk = (svHere && svHere.treeKind) || prof.treeKind || "tree";
          for (const [tx, tz] of [
            [dist.ox + cornerW, dist.oz + Math.min(290, cornerN)],
            [dist.ox + cornerE, dist.oz + Math.min(290, cornerN)]
          ]) {
            renderables.push({
              wx: tx,
              wz: tz,
              z: tz,
              nativeIso: true,
              draw: () => Z.drawIsoTree3D(ctx, tx, tz, tk, camX, camZ, time)
            });
          }
        }
        // Authentic 3D Regional Street Lamps (Paris Green Iron, London Victorian, Tokyo/Shanghai LED Mast, NYC Cobra-Head, Dubai Arch, Swiss Heritage!)
        if (Z.drawIsoStreetLamp3D && !prof.isFortress) {
          const lampW = rwFurn.tier === "narrow_eu" ? dist.ox + 452 : dist.ox + 412;
          const lampE = rwFurn.tier === "narrow_eu" ? dist.ox + 826 : dist.ox + 868;
          const lampN = rwFurn.tier === "narrow_eu" ? dist.oz + 314 : dist.oz + Math.max(276, rwFurn.ewZ0 - 4);
          const lampSouthZ = wInfo ? dist.oz + Math.min(716, rwFurn.ewZ1 + 8) : dist.oz + Math.min(726, rwFurn.ewZ1 + 14);
          const lStyle = (svHere && svHere.lampStyle) || "swiss";
          for (const [lx, lz] of [
            [lampW, lampN],
            [lampE, lampN],
            [lampW, lampSouthZ],
            [lampE, lampSouthZ]
          ]) {
            renderables.push({
              wx: lx,
              wz: lz,
              z: lz,
              nativeIso: true,
              draw: () => Z.drawIsoStreetLamp3D(ctx, lx, lz, isNight, camX, camZ, time, lStyle)
            });
          }
        }
        // Iconic Real Street-View Sidewalk Furniture per Global City (London K6 Phone Box, Paris Morris Column & Wallace Fountain, Tokyo Vending Machines, NYC Steam Chimney, Amsterdam Bikes & XXX Bollards, Rome Nasone & Vespa, Dubai A/C Shelter, Seoul Pocha, Lisbon Quiosque, etc.!)
        if (Z.drawIsoCityStreetProp3D && !prof.isFortress && !isAirDistNow && svHere && svHere.streetProps && svHere.streetProps.length > 0) {
          const propSpots = [
            [dist.ox + 332, dist.oz + Math.max(280, rwFurn.ewZ0 - 12), svHere.streetProps[0]],
            [dist.ox + 926, wInfo ? dist.oz + Math.min(712, rwFurn.ewZ1 + 8) : dist.oz + Math.min(724, rwFurn.ewZ1 + 12), svHere.streetProps[1] || svHere.streetProps[0]]
          ];
          for (const [px, pz, pKind] of propSpots) {
            if (!pKind) continue;
            renderables.push({
              wx: px,
              wz: pz,
              z: pz,
              nativeIso: true,
              draw: () => Z.drawIsoCityStreetProp3D(ctx, px, pz, pKind, isNight, camX, camZ, time)
            });
          }
        }

        // Authentic 3D Street-Name Plaques, Directional Arrows & Speed-Limit Road Signs anchored cleanly on the local sidewalk corners!
        if (Z.drawIsoSwissRoadSign3D) {
          const stNames = getDistrictStreetNames(zone, dist);
          const cityHwys = ZONE_HIGHWAYS[zone.id] || [];
          const primaryHwy = (dist.subDistrict && dist.subDistrict.highway) || cityHwys[0] || null;
          const nbrIds = CORRIDOR_ADJ[zone.id] || [];
          let eastNbr = null;
          let westNbr = null;
          for (const nid of nbrIds) {
            const nd = DISTRICT_BY_ZONE[nid];
            const nz = zones[nid];
            if (!nd || !nz) continue;
            const nShort = String(nz.shortName || nz.city || "").split("•")[0].trim().slice(0, 14);
            if (!eastNbr && nd.col > dist.col) eastNbr = nShort;
            if (!westNbr && nd.col < dist.col) westNbr = nShort;
            if (!eastNbr && nd.row !== dist.row) eastNbr = nShort;
          }
          const isPedBlvd = isPedestrianTramBoulevard(zone);
          // 1) NW Intersection Corner Signpost: Real E-W & N-S Street Plaques + Autobahn / Neighbor Arrow + Speed Sign!
          const nwSignX = dist.ox + Math.max(428, rwFurn.nsX0 - 10);
          const nwSignZ = dist.oz + Math.max(276, rwFurn.ewZ0 - 8);
          renderables.push({
            wx: nwSignX,
            wz: nwSignZ,
            z: nwSignZ,
            nativeIso: true,
            draw: () =>
              Z.drawIsoSwissRoadSign3D(
                ctx,
                nwSignX,
                nwSignZ,
                {
                  ewStreet: stNames.ew,
                  nsStreet: stNames.ns,
                  highwayCode: primaryHwy ? primaryHwy.code : null,
                  highwayDest: primaryHwy ? (eastNbr || westNbr || (wcDistObj ? wcDistObj.mapSub.split("•")[0].trim() : isBayDist ? "FREEWAY" : "AUTOBAHN")) : null,
                  cityDest: !primaryHwy ? (eastNbr || westNbr) : null,
                  arrowDir: 1,
                  speedLimit: isPedBlvd ? null : wcDistObj ? wcDistObj.speedLimit : isBayDist ? 35 : 50,
                  isPedestrianZone: isPedBlvd,
                  isUS: isBayDist || Boolean(wcDistObj && wcDistObj.isImperial),
                  regionTheme: wcDistObj ? wcDistObj.regionTheme : isBayDist ? "us" : "ch",
                  signStyle: svHere ? svHere.signStyle : "ch",
                  isNight
                },
                camX,
                camZ,
                time
              )
          });
          // 2) SE Intersection Corner Signpost: Secondary Regional City Pointer + Street Name!
          if (westNbr || eastNbr || wcDistObj) {
            const seSignX = dist.ox + Math.min(838, rwFurn.nsX1 + 10);
            const seSignZ = wInfo ? dist.oz + Math.min(716, rwFurn.ewZ1 + 4) : dist.oz + Math.min(726, rwFurn.ewZ1 + 10);
            renderables.push({
              wx: seSignX,
              wz: seSignZ,
              z: seSignZ,
              nativeIso: true,
              draw: () =>
                Z.drawIsoSwissRoadSign3D(
                  ctx,
                  seSignX,
                  seSignZ,
                  {
                    ewStreet: stNames.ew,
                    nsStreet: null,
                    highwayCode: wcDistObj && primaryHwy ? primaryHwy.code : null,
                    highwayDest: wcDistObj ? ((dist.subDistrict && dist.subDistrict.shortLabel) || wcDistObj.cityName) : null,
                    cityDest: wcDistObj ? null : (westNbr || eastNbr),
                    arrowDir: westNbr ? -1 : 1,
                    speedLimit: isPedBlvd ? null : wcDistObj ? wcDistObj.speedLimit : isBayDist ? 35 : 50,
                    isPedestrianZone: isPedBlvd,
                    isUS: isBayDist || Boolean(wcDistObj && wcDistObj.isImperial),
                    regionTheme: wcDistObj ? wcDistObj.regionTheme : isBayDist ? "us" : "ch",
                    signStyle: svHere ? svHere.signStyle : "ch",
                    isNight
                  },
                  camX,
                  camZ,
                  time
                )
            });
          }
        }

        // Authentic 3D Tram & Bus Haltestelle Platform Shelters (skip overlapping the Airport Flight Terminal — Airports use dedicated Bus Station + Rail/Tram Pavilion!)
        if (Z.drawIsoTramStopShelter3D && !isAirDistNow) {
          const stNames = getDistrictStreetNames(zone, dist);
          const agInfo = getCityTransitAgency(zone);
          const hasTramHere = hasCityStreetTrams(zone);
          const badgeCol = hasTramHere ? agInfo.tramCol : agInfo.busCol;
          const liveTrams = gameEnv.openWorldTrams || [];
          // Check whether ANY live E-W or N-S tram/bus is currently stopped at THIS city's Haltestelle!
          const ewStopped = liveTrams.find(
            (t) =>
              (t.kind === "tram" || t.kind === "bus") &&
              t.axis === "x" &&
              isVehicleAtStationStop(t) &&
              Math.abs(t.x - (dist.ox + STATION_DOOR_OX)) < 160 &&
              Math.floor(t.z / TILE_H) === dist.row
          );
          const ewStopX = dist.ox + 1038;
          const ewStopZ = dist.oz + Math.max(280, rwFurn.ewZ0 - 8);
          renderables.push({
            wx: ewStopX,
            wz: ewStopZ,
            z: ewStopZ,
            nativeIso: true,
            draw: () =>
              Z.drawIsoTramStopShelter3D(
                ctx,
                ewStopX,
                ewStopZ,
                {
                  axis: "x",
                  stopName: stNames.stop,
                  agency: (ewStopped && ewStopped.agency) || agInfo.agency,
                  network: (ewStopped && ewStopped.network) || agInfo.network,
                  badgeColor: badgeCol,
                  hasStoppedVehicle: Boolean(ewStopped),
                  isNight
                },
                camX,
                camZ,
                time
              )
          });
          // Dry North-West N-S Haltestelle Shelter for cities with North-South tram/bus corridors (e.g. Zürich HB, Bahnhofstrasse, Oerlikon, Irchel, ZRH, Google, Landesmuseum!)
          if (CELL_NS_ROAD[`${dist.col}_${dist.row}`]) {
            const nsStopped = liveTrams.find(
              (t) =>
                (t.kind === "tram" || t.kind === "bus") &&
                t.axis === "z" &&
                isVehicleAtStationStop(t) &&
                Math.abs(t.z - (dist.oz + 248)) < 160 &&
                Math.floor(t.x / TILE_W) === dist.col
            );
            const nsStopX = dist.ox + 436;
            const nsStopZ = dist.oz + 224;
            renderables.push({
              wx: nsStopX,
              wz: nsStopZ,
              z: nsStopZ,
              nativeIso: true,
              draw: () =>
                Z.drawIsoTramStopShelter3D(
                  ctx,
                  nsStopX,
                  nsStopZ,
                  {
                    axis: "z",
                    stopName: stNames.stop,
                    agency: (nsStopped && nsStopped.agency) || agInfo.agency,
                    network: (nsStopped && nsStopped.network) || agInfo.network,
                    badgeColor: badgeCol,
                    hasStoppedVehicle: Boolean(nsStopped),
                    isNight
                  },
                  camX,
                  camZ,
                  time
                )
            });
          }
        }

        // Authentic 3D Swiss Roundabout Central Island (Switzerland ONLY!) & Raised 3D Pedestrian/Transit Traffic Islands (skip on open-air Airports!)
        if (!isPedestrianTramBoulevard(zone) && !isAirDistNow) {
          if (ACTIVE_WORLD.hasRoundabouts && Z.drawIsoSwissRoundabout3D) {
            const rbVariant = zone.id % 3 === 0 ? "fountain" : zone.id % 3 === 1 ? "flowers" : "pine";
            const rbX = dist.ox + 716;
            const rbZ = dist.oz + 586;
            renderables.push({
              wx: rbX,
              wz: rbZ,
              z: rbZ,
              nativeIso: true,
              draw: () =>
                Z.drawIsoSwissRoundabout3D(
                  ctx,
                  rbX,
                  rbZ,
                  { radius: 21, height: 10.5, variant: rbVariant, isNight },
                  camX,
                  camZ,
                  time
                )
            });
          }
          if (Z.drawIsoSwissTrafficIsland3D) {
            // 1) West & East Boulevard Raised Pedestrian Refuge Traffic Islands (Verkehrsinseln) splitting the yellow Swiss zebra crossings!
            for (const ix of [dist.ox + 382, dist.ox + 892]) {
              const iz = dist.oz + 586;
              renderables.push({
                wx: ix,
                wz: iz,
                z: iz,
                nativeIso: true,
                draw: () =>
                  Z.drawIsoSwissTrafficIsland3D(
                    ctx,
                    ix,
                    iz,
                    { axis: "x", len: 86, wid: 18, kind: "pedestrian", isNight },
                    camX,
                    camZ,
                    time
                  )
              });
            }
            // 2) North Cross-Street Traffic Island (always dry!) + South Cross-Street Traffic Island (inland cities!)
            const nsIslands = wInfo ? [dist.oz + 252] : [dist.oz + 252, dist.oz + 748];
            for (const iz of nsIslands) {
              const ix = dist.ox + 716;
              renderables.push({
                wx: ix,
                wz: iz,
                z: iz,
                nativeIso: true,
                draw: () =>
                  Z.drawIsoSwissTrafficIsland3D(
                    ctx,
                    ix,
                    iz,
                    { axis: "z", len: 74, wid: 16, kind: "pedestrian", isNight },
                    camX,
                    camZ,
                    time
                  )
              });
            }
            // 3) Slender Swiss Tram/Bus Boarding Safety Island (Tram-Schutzinsel) with stainless pedestrian guardrail beside Haltestelle!
            const tgX = dist.ox + 1018;
            const tgZ = dist.oz + 522;
            renderables.push({
              wx: tgX,
              wz: tgZ,
              z: tgZ,
              nativeIso: true,
              draw: () =>
                Z.drawIsoSwissTrafficIsland3D(
                  ctx,
                  tgX,
                  tgZ,
                  { axis: "x", len: 92, wid: 10, kind: "tram_guard", isNight },
                  camX,
                  camZ,
                  time
                )
            });
          }

          // Authentic 3D Swiss Cantilevered Traffic Lights (Ampeln / Lichtsignalanlage — Red, Red+Amber Rot-Gelb, Green, Amber + Fussgängerampel!)
          if (Z.drawIsoSwissTrafficLight3D) {
            const sig = getSwissTrafficLightState(time, dist.col, dist.row);
            const hasTramHere = hasCityStreetTrams(zone);
            const southSigZ = wInfo ? dist.oz + Math.min(718, rwFurn.ewZ1 + 4) : dist.oz + Math.min(726, rwFurn.ewZ1 + 8);
            const northSigZ = dist.oz + Math.max(276, rwFurn.ewZ0 - 2);
            const westSigX = dist.ox + Math.max(430, rwFurn.nsX0 - 4);
            const eastSigX = dist.ox + Math.min(836, rwFurn.nsX1 + 4);
            const lightSpecs = [
              // SW approach signal governing Eastbound cars (carE) + West crosswalk pedestrians
              { wx: dist.ox + 358, wz: southSigZ,     state: sig.ew, pedState: sig.pedNS, armDirX: 0,  armDirZ: -1, hasTramSignal: hasTramHere },
              // NE approach signal governing Westbound cars (carW) + East crosswalk pedestrians
              { wx: dist.ox + 914, wz: northSigZ,     state: sig.ew, pedState: sig.pedNS, armDirX: 0,  armDirZ: 1,  hasTramSignal: hasTramHere },
              // NW approach signal governing Southbound cars (carS) + North crosswalk pedestrians
              { wx: westSigX,      wz: dist.oz + 228, state: sig.ns, pedState: sig.pedEW, armDirX: 1,  armDirZ: 0,  hasTramSignal: false },
              // SE approach signal governing Northbound cars (carN) + South crosswalk pedestrians
              { wx: eastSigX,      wz: southSigZ,     state: sig.ns, pedState: sig.pedEW, armDirX: -1, armDirZ: 0,  hasTramSignal: false }
            ];
            for (const ls of lightSpecs) {
              renderables.push({
                wx: ls.wx,
                wz: ls.wz,
                z: ls.wz,
                nativeIso: true,
                draw: () =>
                  Z.drawIsoSwissTrafficLight3D(
                    ctx,
                    ls.wx,
                    ls.wz,
                    { state: ls.state, pedState: ls.pedState, armDirX: ls.armDirX, armDirZ: ls.armDirZ, hasTramSignal: ls.hasTramSignal, isUS: isBayDist || zone.id === 131, isBerlin: Boolean(svHere && svHere.isBerlin), isNight },
                    camX,
                    camZ,
                    time
                  )
              });
            }
          }
        }
      }
    }

    // Push All Live 3D Street Trams, Segregated SBB Trains, PostAuto Buses, Mobility Cars, Taxis & E-Bikes!
    for (const tr of gameEnv.openWorldTrams || []) {
      const isRiding = Boolean(p && p.ridingTramId === tr.id);
      const shEl = getShanghaiMetroElevationAt(tr.x, tr.z, tr);
      if (shEl) {
        // Real Shanghai Grade Separation:
        // - Underground Shanghai Metro lines run COMPLETELY UNDERGROUND (NEVER rendered on surface streets when ambient!)
        // - Elevated Shanghai Metro & Maglev lines soar high on the 56px concrete viaduct bridge (roadLayer = 1)!
        if (shEl.mode === "underground" && !isRiding) continue;
        renderables.push({
          wx: tr.x,
          wz: tr.z,
          z: tr.z,
          roadLayer: 1,
          nativeIso: true,
          draw: () => drawOpenWorldTram3D(ctx, tr, camX, camZ, time, false, isRiding)
        });
        continue;
      }
      // Heavy SBB trains travel underground in the Weinberg / Hirschengraben tunnels when passing beneath non-SBB urban districts (Irchel, Landesmuseum, Grossmünster)!
      if (tr.kind === "train" && !isRiding) {
        const curCell = getExactCityCellAt(tr.x, tr.z);
        if (curCell && !hasSbbHeavyRail(zones[curCell.zoneId])) continue;
      }
      // Strict Swiss Boarding Prompt:
      // - SBB Trains NEVER show street-level [E] boarding!
      // - Trams & Buses ONLY show [E] BOARD when STOPPED AT A PROPER HALTESTELLE STATION (isVehicleAtStationStop)!
      const canBoard = isVehicleAtStationStop(tr);
      const boardRadius = tr.kind === "car" ? 148 : 218;
      const isNear = Boolean(canBoard && p && !p.ridingTramId && Math.hypot(p.x - tr.x, p.z - tr.z) <= boardRadius);
      const trElev = tr.kind === "train" ? 0 : getOpenWorldRoadElevation(tr.x, tr.z);
      renderables.push({
        wx: tr.x,
        wz: tr.z,
        z: tr.z,
        roadLayer: trElev >= 12 ? 1 : 0,
        nativeIso: true,
        draw: () => drawOpenWorldTram3D(ctx, tr, camX, camZ, time, isNear, isRiding)
      });
    }

    // Push All Harmless Ambient Swiss Civilian Traffic (Cars, Die Post/Migros/Coop Vans & Radstreifen Cyclists)!
    if (Z.drawIsoSwissCivilianVehicle3D && Array.isArray(gameEnv.civVehicles)) {
      for (const cv of gameEnv.civVehicles) {
        if (!cv) continue;
        renderables.push({
          wx: cv.x,
          wz: cv.z,
          z: cv.z,
          roadLayer: (cv.altY || 0) >= 12 ? 1 : 0,
          nativeIso: true,
          draw: () => Z.drawIsoSwissCivilianVehicle3D(ctx, cv, camX, camZ, time)
        });
      }
    }
  }

  // Real Geographic Switzerland National Border Silhouette (Normalized [0..1] x [0..1] matching 19x12 Full 91-Hub Swiss Map!)
  const SWISS_BORDER_POLY = [
    [0.010, 0.85], [0.008, 0.75], [0.105, 0.72], [0.135, 0.56],
    [0.145, 0.36], [0.195, 0.14], [0.245, 0.02], [0.465, 0.02],
    [0.545, 0.06], [0.575, 0.015], [0.665, 0.02], [0.765, 0.03],
    [0.865, 0.14], [0.905, 0.28], [0.895, 0.48], [0.975, 0.58],
    [0.988, 0.76], [0.885, 0.78], [0.785, 0.78], [0.785, 0.98],
    [0.655, 0.985], [0.585, 0.88], [0.515, 0.84], [0.455, 0.985],
    [0.365, 0.94], [0.245, 0.86], [0.145, 0.87]
  ];

  // Real Geographic Swiss Lakes Polygons on the Minimap (Lac Léman, Neuchâtel, Thun/Brienz, Vierwaldstättersee, Zugersee, Zürichsee, Bodensee, Lago di Lugano/Maggiore!)
  const SWISS_MINIMAP_LAKES = [
    [[0.10, 0.81], [0.14, 0.73], [0.19, 0.67], [0.25, 0.69], [0.26, 0.74], [0.19, 0.74], [0.13, 0.79]], // Lac Léman
    [[0.17, 0.45], [0.22, 0.36], [0.24, 0.39], [0.19, 0.48]],                                           // Lac de Neuchâtel
    [[0.32, 0.48], [0.39, 0.54], [0.42, 0.58], [0.39, 0.61], [0.31, 0.52]],                             // Thunersee & Brienzersee
    [[0.44, 0.52], [0.52, 0.54], [0.62, 0.60], [0.69, 0.70], [0.66, 0.72], [0.59, 0.62], [0.48, 0.58], [0.43, 0.55]], // Vierwaldstättersee
    [[0.55, 0.50], [0.64, 0.52], [0.65, 0.59], [0.55, 0.57]],                                           // Zugersee
    [[0.68, 0.45], [0.74, 0.47], [0.81, 0.44], [0.83, 0.47], [0.75, 0.51], [0.68, 0.49]],               // Zürichsee
    [[0.70, 0.04], [0.82, 0.07], [0.85, 0.14], [0.79, 0.13], [0.71, 0.08]],                             // Bodensee
    [[0.62, 0.84], [0.67, 0.86], [0.66, 0.92], [0.62, 0.90]],                                           // Lago Maggiore
    [[0.69, 0.91], [0.76, 0.93], [0.74, 0.98], [0.69, 0.95]]                                            // Lago di Lugano
  ];

  // --- LIVE GEOGRAPHICALLY ACCURATE OPEN-WORLD MINIMAP (SWITZERLAND 91-HUB MAP + SF BAY AREA & SILICON VALLEY MAP!) ---
  function drawOpenWorldMinimap(ctx, zones, gameEnv, time) {
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena) {
      drawSpecialArenaOpenWorldMinimap(ctx, zones, gameEnv, time);
      return;
    }
    const Z = window.ZCR;
    if (!Z || !gameEnv || !gameEnv.player) return;
    const isBay = ACTIVE_REGION_ID === "bay_area";
    const wcMap = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
    const W = 1280;
    const H = 720;
    const boxW = 316;
    const boxH = 198;
    const bx = W - boxW - 10;
    const by = H - boxH - 10;
    const padX = 8;
    const mapX = bx + padX;
    const mapY = by + 22;
    const mapW = boxW - padX * 2;
    const mapH = boxH - 28;
    const isShanghai = Boolean(ACTIVE_WORLD && ACTIVE_WORLD.isShanghaiMetro);
    const isMultiCity = Boolean(ACTIVE_WORLD && (ACTIVE_WORLD.isShanghaiMetro || ACTIVE_WORLD.isMultiDistrictCity));
    const toMx = isShanghai
      ? (wx) => mapX + Math.max(4, Math.min(mapW - 4, (0.14 + 0.72 * (wx / WORLD_W)) * mapW))
      : isMultiCity
      ? (wx) => mapX + Math.max(6, Math.min(mapW - 6, (0.04 + 0.92 * (wx / WORLD_W)) * mapW))
      : (wx) => mapX + Math.max(2, Math.min(mapW - 2, (wx / WORLD_W) * mapW));
    const toMy = isShanghai
      ? (wz) => mapY + Math.max(4, Math.min(mapH - 4, (0.24 + 0.56 * (wz / WORLD_H)) * mapH))
      : isMultiCity
      ? (wz) => mapY + Math.max(6, Math.min(mapH - 6, (0.06 + 0.88 * (wz / WORLD_H)) * mapH))
      : (wz) => mapY + Math.max(2, Math.min(mapH - 2, (wz / WORLD_H) * mapH));

    ctx.save();
    Z.drawRoundedBox(ctx, bx, by, boxW, boxH, 9, "rgba(9, 13, 22, 0.90)", wcMap ? "#38bdf8" : isBay ? "#0284c7" : "#ca8a04", 2.2);
    Z.drawRoundedBox(ctx, bx + 2, by + 2, boxW - 4, 17, 6, "rgba(30, 41, 59, 0.96)", null, 0);
    const loc = Z.locText || ((o) => (o && o.en) || "");
    const curZoneObj = zones[gameEnv.zoneIndex];
    const curCityTag = isBay
      ? (curZoneObj && curZoneObj.shortName ? curZoneObj.shortName.split("•")[0].trim().slice(0, 14) : "SF BAY")
      : curZoneObj
      ? curZoneObj.city
      : "SWITZERLAND";
    const isIso = !Z.isTrueIsoView || Z.isTrueIsoView();
    const viewTag = isIso ? "3D [0]" : "2.5D [0]";
    const exactPlayerDist = isMultiCity
      ? getExactCityCellAt(gameEnv.player.x, gameEnv.player.z) || getDistrictAt(gameEnv.player.x, gameEnv.player.z)
      : null;
    const shHeaderSub =
      isMultiCity && exactPlayerDist && exactPlayerDist.subDistrict
        ? exactPlayerDist.subDistrict.shortLabel
        : wcMap
        ? wcMap.mapSub.split("•")[0].trim()
        : "";
    Z.drawCrispText(
      ctx,
      wcMap
        ? `${wcMap.flag} ${wcMap.cityName} • ${shHeaderSub} • ${viewTag}`
        : isBay
        ? loc({
            en: `🇺🇸 ${curCityTag} • SF BAY AREA • ${viewTag}`,
            de: `🇺🇸 ${curCityTag} • SF BAY AREA • ${viewTag}`,
            zh: `🇺🇸 ${curCityTag} • 硅谷湾区全图 • ${viewTag}`
          })
        : loc({
            en: `🇨🇭 ${curCityTag} • SWISS MAP • ${viewTag}`,
            de: `🇨🇭 ${curCityTag} • SCHWEIZ • ${viewTag}`,
            zh: `🇨🇭 ${curCityTag} • 瑞士全图 • ${viewTag}`
          }),
      bx + boxW * 0.5,
      by + 14,
      { size: 10.0, align: "center", family: Z.FONT_MONO, color: isIso ? "#fde047" : "#93c5fd", outline: null }
    );

    if (isShanghai) {
      // === TRUE-SHAPE GEOGRAPHIC SHANGHAI SILHOUETTE MINIMAP! ===
      // Real Yangtze Estuary (长江口), Chongming Island (崇明岛), Changxing (长兴岛) & Hengsha (横沙岛),
      // Sweeping Pudong / Nanhui Peninsula + Dishui Lake (滴水湖), Hangzhou Bay (杭州湾), East China Sea (东海),
      // Dianshan Lake (淀山湖), S-Curving Huangpu River (黄浦江), Suzhou Creek (苏州河) & Organic Rounded Ring Expressways!
      Z.drawRoundedBox(ctx, mapX, mapY, mapW, mapH, 5, "#0c4a6e", "#38bdf8", 1.2);
      ctx.save();
      ctx.beginPath();
      ctx.rect(mapX + 1, mapY + 1, mapW - 2, mapH - 2);
      ctx.clip();

      const pxAt = (u) => mapX + u * mapW;
      const pyAt = (v) => mapY + v * mapH;
      const cellCx = (c) => toMx((c + 0.5) * TILE_W);
      const cellCy = (r) => toMy((r + 0.5) * TILE_H);

      const drawPoly = (pts, fill, stroke, lw = 1.2) => {
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const x = pxAt(pts[i][0]);
          const y = pyAt(pts[i][1]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        if (fill) {
          ctx.fillStyle = fill;
          ctx.fill();
        }
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lw;
          ctx.stroke();
        }
      };

      // 1. Neighboring Jiangsu / Zhejiang Mainland Backdrop (West & NW of Shanghai)
      drawPoly(
        [[0.0, 0.0], [0.29, 0.0], [0.22, 0.24], [0.17, 0.32], [0.08, 0.56], [0.14, 0.67], [0.24, 0.88], [0.34, 0.91], [0.26, 1.0], [0.0, 1.0]],
        "#172922",
        null
      );

      // 2. Iconic Real Mainland Shanghai Silhouette (Jiading/Baoshan -> Wusongkou -> Pudong/PVG Bulge -> Nanhui Tip -> Fengxian/Jinshan Hangzhou Bay -> Qingpu/Dianshan Lake!)
      const SH_MAINLAND = [
        [0.21, 0.24], [0.32, 0.20], [0.44, 0.24], [0.55, 0.26], [0.69, 0.32],
        [0.80, 0.44], [0.87, 0.54], [0.88, 0.65], [0.86, 0.78], [0.74, 0.83],
        [0.54, 0.86], [0.34, 0.91], [0.24, 0.88], [0.22, 0.77], [0.14, 0.67],
        [0.08, 0.56], [0.14, 0.44], [0.17, 0.32]
      ];
      drawPoly(SH_MAINLAND, "#244c37", "#eab308", 1.5);

      // 3. Iconic Yangtze Estuary Islands: Chongming Island (崇明岛), Changxing Island (长兴岛) & Hengsha Island (横沙岛)!
      const CHONGMING_ISLAND = [
        [0.29, 0.05], [0.44, 0.04], [0.60, 0.08], [0.74, 0.14], [0.82, 0.20],
        [0.75, 0.23], [0.61, 0.17], [0.46, 0.13], [0.33, 0.10], [0.27, 0.07]
      ];
      const CHANGXING_ISLAND = [[0.55, 0.20], [0.66, 0.22], [0.72, 0.25], [0.67, 0.27], [0.57, 0.24]];
      const HENGSHA_ISLAND = [[0.75, 0.25], [0.81, 0.26], [0.82, 0.30], [0.76, 0.30]];
      drawPoly(CHONGMING_ISLAND, "#2a583f", "#eab308", 1.2);
      drawPoly(CHANGXING_ISLAND, "#2a583f", "#eab308", 1.0);
      drawPoly(HENGSHA_ISLAND, "#2a583f", "#eab308", 0.9);

      // G40 Shanghai Yangtze River Tunnel-Bridge (上海长江隧桥: Pudong -> Changxing -> Chongming!)
      ctx.strokeStyle = "rgba(226, 232, 240, 0.65)";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([2.5, 2]);
      ctx.beginPath();
      ctx.moveTo(pxAt(0.65), pyAt(0.32));
      ctx.lineTo(pxAt(0.64), pyAt(0.24));
      ctx.lineTo(pxAt(0.66), pyAt(0.16));
      ctx.stroke();
      ctx.setLineDash([]);

      // 4. Dianshan Lake (淀山湖 West) & Circular Dishui Lake (滴水湖 Lingang SE)!
      ctx.fillStyle = "#0284c7";
      ctx.strokeStyle = "rgba(186, 230, 253, 0.7)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.ellipse(pxAt(0.115), pyAt(0.555), 6.5, 4.2, -0.35, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.arc(pxAt(0.825), pyAt(0.745), 3.4, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // 5. Real S-Curving Huangpu River (黄浦江: Songjiang -> Minhang -> Expo -> Bund/Lujiazui Bend -> Yangpu -> Wusongkou!)
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 5.4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(pxAt(0.18), pyAt(0.71));
      ctx.bezierCurveTo(pxAt(0.32), pyAt(0.76), pxAt(0.45), pyAt(0.76), pxAt(0.465), pyAt(0.62));
      ctx.bezierCurveTo(pxAt(0.475), pyAt(0.54), pxAt(0.468), pyAt(0.49), pxAt(0.468), pyAt(0.46));
      ctx.bezierCurveTo(pxAt(0.472), pyAt(0.39), pxAt(0.495), pyAt(0.34), pxAt(0.445), pyAt(0.24));
      ctx.stroke();
      ctx.strokeStyle = "rgba(186, 230, 253, 0.65)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Suzhou Creek (苏州河: Dianshan Lake -> Hongqiao -> Jing'an -> Waibaidu Bridge / Bund!)
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pxAt(0.125), pyAt(0.55));
      ctx.quadraticCurveTo(pxAt(0.28), pyAt(0.48), pxAt(0.465), pyAt(0.455));
      ctx.stroke();

      // 6. ALL 3 TRUE CONCENTRIC ORGANIC ROUNDED RING EXPRESSWAYS (S20 外环高速 Emerald, 中环高架 Amber, 内环高架 Sky-Blue)!
      const drawRoundedLoop = (x0, y0, x1, y1, rad, col, lw) => {
        const r = Math.min(rad, (x1 - x0) * 0.42, (y1 - y0) * 0.42);
        const trace = () => {
          ctx.beginPath();
          ctx.moveTo(x0 + r, y0);
          ctx.lineTo(x1 - r, y0);
          ctx.quadraticCurveTo(x1, y0, x1, y0 + r);
          ctx.lineTo(x1, y1 - r);
          ctx.quadraticCurveTo(x1, y1, x1 - r, y1);
          ctx.lineTo(x0 + r, y1);
          ctx.quadraticCurveTo(x0, y1, x0, y1 - r);
          ctx.lineTo(x0, y0 + r);
          ctx.quadraticCurveTo(x0, y0, x0 + r, y0);
          ctx.closePath();
        };
        trace();
        ctx.strokeStyle = "rgba(9, 13, 22, 0.85)";
        ctx.lineWidth = lw + 1.6;
        ctx.stroke();
        trace();
        ctx.strokeStyle = col;
        ctx.lineWidth = lw;
        ctx.stroke();
      };
      drawRoundedLoop(cellCx(1), cellCy(0), cellCx(8), cellCy(7), 24, "#22c55e", 1.7);
      drawRoundedLoop(cellCx(2), cellCy(1), cellCx(7), cellCy(6), 18, "#f59e0b", 1.5);
      drawRoundedLoop(cellCx(3), cellCy(2), cellCx(6), cellCy(5), 13, "#38bdf8", 1.5);

      // Cross-City Arterials: 延安高架 (SHA -> Bund -> Lujiazui -> ZJ), 南北高架, S1 迎宾高速 (Longyang -> PVG)!
      ctx.strokeStyle = "rgba(248, 250, 252, 0.48)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(cellCx(0), cellCy(3)); ctx.lineTo(cellCx(8), cellCy(3));
      ctx.moveTo(cellCx(4), cellCy(0)); ctx.lineTo(cellCx(4), cellCy(7));
      ctx.moveTo(cellCx(6), cellCy(4)); ctx.lineTo(cellCx(10), cellCy(4));
      ctx.stroke();

      // 7. SHANGHAI METRO LINES (M2 Emerald, M1 Crimson, M10 Lavender) + GLOWING CYAN MAGLEV 431 (Longyang <-> PVG)!
      ctx.setLineDash([3.5, 2]);
      ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(cellCx(0), cellCy(3) - 2.5); ctx.lineTo(cellCx(7), cellCy(3) - 2.5); ctx.stroke();
      ctx.strokeStyle = "#f87171"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cellCx(4) - 2.5, cellCy(1)); ctx.lineTo(cellCx(4) - 2.5, cellCy(6)); ctx.stroke();
      ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cellCx(5) + 2.5, cellCy(2)); ctx.lineTo(cellCx(5) + 2.5, cellCy(6)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cellCx(6), cellCy(4) - 2); ctx.lineTo(cellCx(10), cellCy(4) - 2); ctx.stroke();

      // 8. Geographic Labels (崇明岛, 长江口, 东海, 杭州湾, 滴水湖) + Ring Road Shields (S20 外环, 中环, 内环, 磁浮431)!
      if (Z.drawCrispText) {
        Z.drawCrispText(ctx, "崇明岛", pxAt(0.55), pyAt(0.115), { size: 6.4, align: "center", family: Z.FONT_MONO, color: "#fef08a", outline: "rgba(9, 13, 22, 0.85)", outlineWidth: 1.6 });
        Z.drawCrispText(ctx, "长江口", pxAt(0.88), pyAt(0.16), { size: 5.8, align: "center", family: Z.FONT_MONO, color: "rgba(186, 230, 253, 0.85)", outline: null });
        Z.drawCrispText(ctx, "东海", pxAt(0.94), pyAt(0.50), { size: 6.4, align: "center", family: Z.FONT_MONO, color: "rgba(186, 230, 253, 0.88)", outline: null });
        Z.drawCrispText(ctx, "杭州湾", pxAt(0.68), pyAt(0.955), { size: 6.2, align: "center", family: Z.FONT_MONO, color: "rgba(186, 230, 253, 0.88)", outline: null });
      }
      if (Z.drawRoundedBox && Z.drawCrispText) {
        const drawShBadge = (bx0, by0, txt, bg) => {
          const bw = Math.max(20, txt.length * 5.4 + 7);
          Z.drawRoundedBox(ctx, bx0 - bw * 0.5, by0 - 4.4, bw, 8.8, 2.2, bg, "#f8fafc", 0.85);
          Z.drawCrispText(ctx, txt, bx0, by0 + 2.2, { size: 5.6, align: "center", family: Z.FONT_MONO, color: "#ffffff", outline: null });
        };
        drawShBadge(cellCx(2.6), cellCy(0), "S20 外环", "#15803d");
        drawShBadge(cellCx(2.8), cellCy(1), "中环", "#b45309");
        drawShBadge(cellCx(3.1), cellCy(2), "内环", "#0284c7");
        drawShBadge(cellCx(8.6), cellCy(4) - 9, "磁浮431", "#0e7490");
      }
      ctx.restore();
    } else if (wcMap && ACTIVE_WORLD.isMultiDistrictCity && ACTIVE_WORLD.mapGeo) {
      // === TRUE-SHAPE REAL-GEOGRAPHY WORLD CITY MINIMAP (ALL 30 GLOBAL CITIES: OSLO, TOKYO, LONDON, PARIS, NYC, BEIJING, ETC.!) ===
      const geo = ACTIVE_WORLD.mapGeo;
      const baseBg = geo.bg === "sea" ? "#0c4a6e" : geo.landCol || "#224a34";
      Z.drawRoundedBox(ctx, mapX, mapY, mapW, mapH, 5, baseBg, "#38bdf8", 1.2);
      ctx.save();
      ctx.beginPath();
      ctx.rect(mapX + 1, mapY + 1, mapW - 2, mapH - 2);
      ctx.clip();

      const pxAt = (u) => mapX + u * mapW;
      const pyAt = (v) => mapY + v * mapH;
      const cellCx = (c) => toMx((c + 0.5) * TILE_W);
      const cellCy = (r) => toMy((r + 0.5) * TILE_H);

      // 1. Real Coastline / Peninsula / Island Landmasses (Oslofjord, Manhattan, HK Island/Kowloon, Singapore, Stockholm 14-Islands, etc.!)
      if (Array.isArray(geo.lands) && geo.lands.length > 0) {
        for (const poly of geo.lands) {
          ctx.beginPath();
          for (let i = 0; i < poly.length; i++) {
            const lx = pxAt(poly[i][0]);
            const ly = pyAt(poly[i][1]);
            if (i === 0) ctx.moveTo(lx, ly);
            else ctx.lineTo(lx, ly);
          }
          ctx.closePath();
          ctx.fillStyle = geo.landCol || "#254f36";
          ctx.fill();
          ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      // 2. Subtle Urban Street Grid Overlay
      ctx.strokeStyle = "rgba(148, 163, 184, 0.10)";
      ctx.lineWidth = 0.7;
      for (let gx = 1; gx < 7; gx++) {
        ctx.beginPath(); ctx.moveTo(mapX + (gx / 7) * mapW, mapY); ctx.lineTo(mapX + (gx / 7) * mapW, mapY + mapH); ctx.stroke();
      }
      for (let gy = 1; gy < 5; gy++) {
        ctx.beginPath(); ctx.moveTo(mapX, mapY + (gy / 5) * mapH); ctx.lineTo(mapX + mapW, mapY + (gy / 5) * mapH); ctx.stroke();
      }

      // 3. Real Curving Rivers & Canal Networks (Thames S-bend, Seine, Han River, Tiber, Danube, Spree, Isar, Liffey, Akerselva, Amsterdam Canals!)
      if (Array.isArray(geo.rivers)) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (const rv of geo.rivers) {
          if (!rv.pts || rv.pts.length < 2) continue;
          ctx.beginPath();
          for (let i = 0; i < rv.pts.length; i++) {
            const rx = pxAt(rv.pts[i][0]);
            const ry = pyAt(rv.pts[i][1]);
            if (i === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
          }
          ctx.strokeStyle = "#0284c7";
          ctx.lineWidth = rv.w || 3.2;
          ctx.stroke();
          ctx.strokeStyle = "rgba(186, 230, 253, 0.52)";
          ctx.lineWidth = Math.max(0.9, (rv.w || 3.2) * 0.28);
          ctx.stroke();
        }
      }

      // 4. Real Ring Expressways / Orbital Beltways (Beijing 2nd/3rd/4th Ring, Paris Périph, Oslo Ring 3, Berlin S-Ring, Rome GRA, Madrid M-30, Amsterdam A10, etc.!)
      if (Array.isArray(geo.rings)) {
        for (const rg of geo.rings) {
          const x0 = cellCx(rg.c0), x1 = cellCx(rg.c1);
          const y0 = cellCy(rg.r0), y1 = cellCy(rg.r1);
          const rad = rg.square ? 4 : Math.min(18, (x1 - x0) * 0.36, (y1 - y0) * 0.36);
          const traceRing = () => {
            ctx.beginPath();
            ctx.moveTo(x0 + rad, y0);
            ctx.lineTo(x1 - rad, y0);
            ctx.quadraticCurveTo(x1, y0, x1, y0 + rad);
            ctx.lineTo(x1, y1 - rad);
            ctx.quadraticCurveTo(x1, y1, x1 - rad, y1);
            ctx.lineTo(x0 + rad, y1);
            ctx.quadraticCurveTo(x0, y1, x0, y1 - rad);
            ctx.lineTo(x0, y0 + rad);
            ctx.quadraticCurveTo(x0, y0, x0 + rad, y0);
            ctx.closePath();
          };
          traceRing();
          ctx.strokeStyle = "rgba(9, 13, 22, 0.80)";
          ctx.lineWidth = 2.8;
          ctx.stroke();
          traceRing();
          ctx.strokeStyle = rg.col || "#22c55e";
          ctx.lineWidth = 1.4;
          ctx.stroke();
          if (rg.label && Z.drawRoundedBox && Z.drawCrispText) {
            const bw = Math.max(18, rg.label.length * 4.8 + 6);
            const lx = (x0 + x1) * 0.5;
            Z.drawRoundedBox(ctx, lx - bw * 0.5, y0 - 4.2, bw, 8.4, 2.2, "#0f172a", rg.col || "#22c55e", 0.9);
            Z.drawCrispText(ctx, rg.label, lx, y0 + 2.1, { size: 5.4, align: "center", family: Z.FONT_MONO, color: "#ffffff", outline: null });
          }
        }
      }

      // 5. Authentic Color-Coded Local Metro / Subway / Airport Express Lines Connecting the Real City Districts!
      const dBySub = ACTIVE_WORLD.districtBySubId || {};
      for (const ln of ACTIVE_WORLD.metroLines || []) {
        if (!Array.isArray(ln.districts) || ln.districts.length < 2) continue;
        const pts = ln.districts.map((id) => dBySub[id]).filter(Boolean);
        if (pts.length < 2) continue;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const mx = toMx(pts[i].cx);
          const my = toMy(pts[i].cz);
          if (i === 0) ctx.moveTo(mx, my);
          else ctx.lineTo(mx, my);
        }
        ctx.strokeStyle = ln.color || "#38bdf8";
        ctx.lineWidth = ln.isExpress ? 2.1 : 1.3;
        if (ln.isExpress) ctx.setLineDash([4, 2.5]);
        else ctx.setLineDash([]);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // 6. Geographic Water / Fjord / River / Bay Labels
      if (Array.isArray(geo.waterLabels) && Z.drawCrispText) {
        for (const wl of geo.waterLabels) {
          Z.drawCrispText(ctx, wl.text, pxAt(wl.u), pyAt(wl.v), {
            size: 6.1,
            align: "center",
            family: Z.FONT_MONO,
            color: "rgba(224, 242, 254, 0.88)",
            outline: "rgba(9, 13, 22, 0.72)",
            outlineWidth: 1.5
          });
        }
      }
      ctx.restore();
    } else if (wcMap) {
      // === REAL METROPOLITAN CITY MINIMAP (DOWNTOWN GRID, RIVER/HARBOUR WATERWAY, ELEVATED RING HIGH BRIDGE & LOCAL RAIL!) ===
      Z.drawRoundedBox(ctx, mapX, mapY, mapW, mapH, 5, wcMap.landTint === "#c2a56c" ? "#5c4a2b" : "#1e3a2c", "#38bdf8", 1.2);
      ctx.save();
      ctx.beginPath();
      ctx.rect(mapX + 1, mapY + 1, mapW - 2, mapH - 2);
      ctx.clip();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
      ctx.lineWidth = 0.8;
      for (let gx = 1; gx < 9; gx++) {
        ctx.beginPath(); ctx.moveTo(mapX + (gx / 9) * mapW, mapY); ctx.lineTo(mapX + (gx / 9) * mapW, mapY + mapH); ctx.stroke();
      }
      for (let gy = 1; gy < 6; gy++) {
        ctx.beginPath(); ctx.moveTo(mapX, mapY + (gy / 6) * mapH); ctx.lineTo(mapX + mapW, mapY + (gy / 6) * mapH); ctx.stroke();
      }
      if (wcMap.water && Array.isArray(wcMap.waterCells) && wcMap.waterCells.length > 0) {
        ctx.fillStyle = wcMap.water.color || "#0284c7";
        ctx.strokeStyle = "rgba(186, 230, 253, 0.72)";
        ctx.lineWidth = 1.2;
        for (const wk of wcMap.waterCells) {
          const [wcC, wcR] = wk.split("_").map((n) => parseInt(n, 10));
          const wx0 = mapX + (wcC / 3) * mapW;
          const wy0 = mapY + (wcR / 3) * mapH;
          ctx.fillRect(wx0, wy0, mapW / 3 + 2, mapH / 3 + 2);
          ctx.strokeRect(wx0, wy0, mapW / 3 + 2, mapH / 3 + 2);
        }
        ctx.fillRect(mapX + (1 / 3) * mapW, mapY + 0.56 * mapH, mapW / 3 + 4, 0.12 * mapH);
        if (Z.drawCrispText) {
          Z.drawCrispText(ctx, wcMap.water.name.slice(0, 18), mapX + 0.82 * mapW, mapY + 0.84 * mapH, { size: 6.4, align: "center", family: Z.FONT_MONO, color: "rgba(224, 242, 254, 0.90)", outline: null });
        }
      }
      const rx0 = mapX + mapW / 6, rx1 = mapX + (5 * mapW) / 6;
      const ry0 = mapY + mapH / 6, ry1 = mapY + (5 * mapH) / 6;
      const rcx = mapX + mapW * 0.5, rcy = mapY + mapH * 0.5;
      ctx.strokeStyle = "rgba(9, 13, 22, 0.82)";
      ctx.lineWidth = 4.2;
      ctx.strokeRect(rx0, ry0, rx1 - rx0, ry1 - ry0);
      ctx.beginPath();
      ctx.moveTo(rx0, rcy); ctx.lineTo(rx1, rcy);
      ctx.moveTo(rcx, ry0); ctx.lineTo(rcx, ry1);
      ctx.stroke();
      ctx.strokeStyle = wcMap.highway.usStyle ? "#facc15" : "#4ade80";
      ctx.lineWidth = 2.0;
      ctx.strokeRect(rx0, ry0, rx1 - rx0, ry1 - ry0);
      ctx.beginPath();
      ctx.moveTo(rx0, rcy); ctx.lineTo(rx1, rcy);
      ctx.moveTo(rcx, ry0); ctx.lineTo(rcx, ry1);
      ctx.stroke();
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(mapX + 6, mapY + 0.35 * mapH);
      ctx.lineTo(mapX + mapW - 6, mapY + 0.35 * mapH);
      ctx.stroke();
      ctx.setLineDash([]);
      if (Z.drawRoundedBox && Z.drawCrispText) {
        const sc = wcMap.highway.code;
        const bw = Math.max(20, sc.length * 5.6 + 8);
        Z.drawRoundedBox(ctx, rcx - bw * 0.5, ry0 - 6, bw, 11, 2.5, wcMap.highway.usStyle ? "#1d4ed8" : "#15803d", "#f8fafc", 0.9);
        Z.drawCrispText(ctx, sc, rcx, ry0 + 2.4, { size: 6.4, align: "center", family: Z.FONT_MONO, color: "#ffffff", outline: null });
        Z.drawCrispText(ctx, wcMap.streets.ew.slice(0, 18), rcx, rcy + 17, { size: 6.2, align: "center", family: Z.FONT_MONO, color: "#fde047", outline: "#090d16", outlineWidth: 1.8 });
      }
      ctx.restore();
    } else if (isBay) {
      // === REAL GEOGRAPHIC SF BAY AREA & SILICON VALLEY MINIMAP (PACIFIC OCEAN, MARIN, SF PENINSULA, SF BAY, EAST BAY, BRIDGES & US-101 / I-280!) ===
      // 1. Deep Pacific Ocean & Bay Water Backdrop
      Z.drawRoundedBox(ctx, mapX, mapY, mapW, mapH, 5, "#0c4a6e", "#38bdf8", 1.2);

      // 2. Real SF Bay Area Landmasses (Marin Headlands NW, SF Peninsula + Silicon Valley Spine, East Bay & Mt. Diablo East!)
      ctx.save();
      ctx.beginPath();
      ctx.rect(mapX + 1, mapY + 1, mapW - 2, mapH - 2);
      ctx.clip();

      // Marin Headlands (North of Golden Gate Strait)
      ctx.fillStyle = "#2f5e3b";
      ctx.beginPath();
      ctx.moveTo(mapX + 0.08 * mapW, mapY + 0.00 * mapH);
      ctx.lineTo(mapX + 0.34 * mapW, mapY + 0.00 * mapH);
      ctx.lineTo(mapX + 0.28 * mapW, mapY + 0.11 * mapH);
      ctx.lineTo(mapX + 0.12 * mapW, mapY + 0.11 * mapH);
      ctx.closePath();
      ctx.fill();

      // San Francisco Peninsula + Silicon Valley South Bay + Santa Cruz Mountain Foothills!
      ctx.fillStyle = "#2b5c39";
      ctx.beginPath();
      ctx.moveTo(mapX + 0.10 * mapW, mapY + 0.14 * mapH); // Lands End / Golden Gate South
      ctx.lineTo(mapX + 0.30 * mapW, mapY + 0.14 * mapH); // SF Embarcadero / SoMa
      ctx.lineTo(mapX + 0.31 * mapW, mapY + 0.36 * mapH); // SF Mission -> SFO Bayshore
      ctx.lineTo(mapX + 0.35 * mapW, mapY + 0.56 * mapH); // San Mateo / Redwood City
      ctx.lineTo(mapX + 0.45 * mapW, mapY + 0.68 * mapH); // Palo Alto / Mountain View Shoreline
      ctx.lineTo(mapX + 0.58 * mapW, mapY + 0.74 * mapH); // Alviso / South Bay Tip
      ctx.lineTo(mapX + 0.68 * mapW, mapY + 0.62 * mapH); // Fremont / Milpitas East Shore
      ctx.lineTo(mapX + 0.62 * mapW, mapY + 0.36 * mapH); // Hayward / San Leandro
      ctx.lineTo(mapX + 0.56 * mapW, mapY + 0.16 * mapH); // Oakland / Berkeley
      ctx.lineTo(mapX + 0.54 * mapW, mapY + 0.00 * mapH); // Richmond / North East Bay
      ctx.lineTo(mapX + 1.00 * mapW, mapY + 0.00 * mapH);
      ctx.lineTo(mapX + 1.00 * mapW, mapY + 1.00 * mapH);
      ctx.lineTo(mapX + 0.05 * mapW, mapY + 1.00 * mapH);
      ctx.lineTo(mapX + 0.04 * mapW, mapY + 0.52 * mapH); // Half Moon Bay / Coastal Peninsula
      ctx.closePath();
      ctx.fill();

      // Golden California Coastal Foothills Relief (Santa Cruz Mtns West & East Bay Hills / Mt. Diablo East!)
      ctx.fillStyle = "rgba(180, 152, 84, 0.32)";
      ctx.beginPath();
      ctx.moveTo(mapX + 0.04 * mapW, mapY + 0.44 * mapH);
      ctx.lineTo(mapX + 0.20 * mapW, mapY + 0.66 * mapH);
      ctx.lineTo(mapX + 0.34 * mapW, mapY + 0.96 * mapH);
      ctx.lineTo(mapX + 0.05 * mapW, mapY + 0.98 * mapH);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(mapX + 0.74 * mapW, mapY + 0.02 * mapH);
      ctx.lineTo(mapX + 0.98 * mapW, mapY + 0.02 * mapH);
      ctx.lineTo(mapX + 0.98 * mapW, mapY + 0.84 * mapH);
      ctx.lineTo(mapX + 0.70 * mapW, mapY + 0.68 * mapH);
      ctx.closePath();
      ctx.fill();

      // Sparkling San Francisco Bay Shoreline Highlight
      ctx.strokeStyle = "rgba(186, 230, 253, 0.68)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(mapX + 0.11 * mapW, mapY + 0.14 * mapH);
      ctx.lineTo(mapX + 0.30 * mapW, mapY + 0.14 * mapH);
      ctx.lineTo(mapX + 0.31 * mapW, mapY + 0.38 * mapH);
      ctx.lineTo(mapX + 0.35 * mapW, mapY + 0.56 * mapH);
      ctx.lineTo(mapX + 0.45 * mapW, mapY + 0.68 * mapH);
      ctx.lineTo(mapX + 0.58 * mapW, mapY + 0.74 * mapH);
      ctx.lineTo(mapX + 0.68 * mapW, mapY + 0.62 * mapH);
      ctx.lineTo(mapX + 0.62 * mapW, mapY + 0.36 * mapH);
      ctx.lineTo(mapX + 0.56 * mapW, mapY + 0.16 * mapH);
      ctx.lineTo(mapX + 0.54 * mapW, mapY + 0.00 * mapH);
      ctx.stroke();

      // 3. FOUR ICONIC SAN FRANCISCO BAY BRIDGES!
      // Golden Gate Bridge (International Orange!)
      ctx.strokeStyle = "#ea580c";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(mapX + 0.17 * mapW, mapY + 0.09 * mapH);
      ctx.lineTo(mapX + 0.17 * mapW, mapY + 0.16 * mapH);
      ctx.stroke();
      // SF-Oakland Bay Bridge (I-80), San Mateo Bridge (CA-92), Dumbarton Bridge (CA-84)
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(mapX + 0.29 * mapW, mapY + 0.18 * mapH); ctx.lineTo(mapX + 0.57 * mapW, mapY + 0.18 * mapH); // I-80 Bay Bridge
      ctx.moveTo(mapX + 0.33 * mapW, mapY + 0.44 * mapH); ctx.lineTo(mapX + 0.63 * mapW, mapY + 0.44 * mapH); // CA-92 San Mateo Bridge
      ctx.moveTo(mapX + 0.38 * mapW, mapY + 0.57 * mapH); ctx.lineTo(mapX + 0.66 * mapW, mapY + 0.57 * mapH); // CA-84 Dumbarton Bridge
      ctx.stroke();

      // Subtle Ocean / Bay / East Bay Water & Geographic Labels
      if (Z.drawCrispText) {
        Z.drawCrispText(ctx, "SF BAY", mapX + 0.46 * mapW, mapY + 0.33 * mapH, { size: 7.4, align: "center", family: Z.FONT_MONO, color: "rgba(186, 230, 253, 0.82)", outline: null });
        Z.drawCrispText(ctx, "OAKLAND", mapX + 0.72 * mapW, mapY + 0.21 * mapH, { size: 6.8, align: "center", family: Z.FONT_MONO, color: "rgba(226, 232, 240, 0.68)", outline: null });
        Z.drawCrispText(ctx, "PACIFIC", mapX + 0.05 * mapW, mapY + 0.34 * mapH, { size: 6.2, align: "center", family: Z.FONT_MONO, color: "rgba(186, 230, 253, 0.55)", outline: null });
      }
      ctx.restore();

      // 4. Real SF Bay Area Corridors & Freeways (US-101, I-280, CA-85) + Authentic US Route / Interstate Shields!
      ctx.save();
      ctx.strokeStyle = "rgba(250, 204, 21, 0.28)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      for (const [za, zb] of BAY_AREA_CORRIDOR_LINKS) {
        const dA = BAY_AREA_WORLD.districtByZone[za];
        const dB = BAY_AREA_WORLD.districtByZone[zb];
        if (!dA || !dB) continue;
        ctx.moveTo(toMx(dA.cx), toMy(dA.cz));
        ctx.lineTo(toMx(dB.cx), toMy(dB.cz));
      }
      ctx.stroke();

      for (const hw of BAY_AREA_HIGHWAYS) {
        const pts = [];
        for (const zid of hw.zones) {
          const dd = BAY_AREA_WORLD.districtByZone[zid];
          if (dd) pts.push([toMx(dd.cx), toMy(dd.cz)]);
        }
        if (pts.length < 2) continue;
        const isInterstate = hw.shieldType === "interstate";
        ctx.strokeStyle = "rgba(15, 23, 42, 0.85)";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
          else ctx.lineTo(pts[i][0], pts[i][1]);
        }
        ctx.stroke();
        ctx.strokeStyle = isInterstate ? "#38bdf8" : hw.shieldType === "us" ? "#facc15" : "#4ade80";
        ctx.lineWidth = 1.7;
        ctx.stroke();
      }

      // Authentic US-101 (White/Black), I-280 (Blue/Red), CA-85 (Green) & I-80 Shields on the Bay Area Minimap!
      if (Z.drawRoundedBox && Z.drawCrispText) {
        const badges = [
          { txt: "101", x: mapX + 0.31 * mapW, y: mapY + 0.54 * mapH, bg: "#f8fafc", bd: "#090d16", fg: "#090d16" },
          { txt: "280", x: mapX + 0.14 * mapW, y: mapY + 0.44 * mapH, bg: "#1d4ed8", bd: "#ef4444", fg: "#ffffff" },
          { txt: "85",  x: mapX + 0.34 * mapW, y: mapY + 0.89 * mapH, bg: "#15803d", bd: "#f8fafc", fg: "#ffffff" },
          { txt: "80",  x: mapX + 0.46 * mapW, y: mapY + 0.17 * mapH, bg: "#1d4ed8", bd: "#ef4444", fg: "#ffffff" }
        ];
        for (const b of badges) {
          const bw = b.txt.length >= 3 ? 19 : 15;
          Z.drawRoundedBox(ctx, b.x - bw * 0.5, b.y - 5.5, bw, 10, 2.5, b.bg, b.bd, 1.0);
          Z.drawCrispText(ctx, b.txt, b.x, b.y + 2.4, { size: 6.6, align: "center", family: Z.FONT_MONO, color: b.fg, outline: null });
        }
      }
      ctx.restore();
    } else {
      // === SWITZERLAND GEOGRAPHIC MINIMAP ===
      // 1. Deep Alpine Slate Backdrop (Surrounding Neighbors: DE / FR / IT / AT)
      Z.drawRoundedBox(ctx, mapX, mapY, mapW, mapH, 5, "#0f172a", "#334155", 1.2);

      // 2. Real Jagged Switzerland Country Silhouette Filled with Mittelland Green + Snow-Capped Southern Alps!
      const traceSwissBorder = () => {
        ctx.beginPath();
        for (let i = 0; i < SWISS_BORDER_POLY.length; i++) {
          const vx = mapX + SWISS_BORDER_POLY[i][0] * mapW;
          const vy = mapY + SWISS_BORDER_POLY[i][1] * mapH;
          if (i === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
      };

      ctx.save();
      traceSwissBorder();
      ctx.fillStyle = "#1f4e30"; // Lush Swiss Mittelland green!
      ctx.fill();
      ctx.clip();

      // Southern High Alps Snow-Capped Relief Band (Valais -> Gotthard -> Graubünden -> Engadin!)
      ctx.fillStyle = "rgba(226, 232, 240, 0.22)";
      ctx.beginPath();
      ctx.moveTo(mapX + 0.16 * mapW, mapY + 0.88 * mapH);
      ctx.lineTo(mapX + 0.36 * mapW, mapY + 0.62 * mapH);
      ctx.lineTo(mapX + 0.62 * mapW, mapY + 0.58 * mapH);
      ctx.lineTo(mapX + 0.85 * mapW, mapY + 0.45 * mapH);
      ctx.lineTo(mapX + 1.00 * mapW, mapY + 0.48 * mapH);
      ctx.lineTo(mapX + 1.00 * mapW, mapY + 1.00 * mapH);
      ctx.lineTo(mapX + 0.16 * mapW, mapY + 1.00 * mapH);
      ctx.closePath();
      ctx.fill();

      // NW Jura Forest Ridge Tint
      ctx.fillStyle = "rgba(20, 83, 45, 0.42)";
      ctx.beginPath();
      ctx.moveTo(mapX + 0.12 * mapW, mapY + 0.56 * mapH);
      ctx.lineTo(mapX + 0.24 * mapW, mapY + 0.04 * mapH);
      ctx.lineTo(mapX + 0.38 * mapW, mapY + 0.16 * mapH);
      ctx.lineTo(mapX + 0.22 * mapW, mapY + 0.58 * mapH);
      ctx.closePath();
      ctx.fill();

      // 3. All 8 Real Geographic Swiss Lakes in Luminous Alpine Azure!
      ctx.fillStyle = "#0ea5e9";
      ctx.strokeStyle = "rgba(186, 230, 253, 0.65)";
      ctx.lineWidth = 0.8;
      for (const poly of SWISS_MINIMAP_LAKES) {
        ctx.beginPath();
        for (let i = 0; i < poly.length; i++) {
          const lx = mapX + poly[i][0] * mapW;
          const ly = mapY + poly[i][1] * mapH;
          if (i === 0) ctx.moveTo(lx, ly);
          else ctx.lineTo(lx, ly);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Crisp Swiss Crimson & White National Border Outline!
      ctx.save();
      traceSwissBorder();
      ctx.strokeStyle = "rgba(239, 68, 68, 0.72)";
      ctx.lineWidth = 2.6;
      ctx.stroke();
      traceSwissBorder();
      ctx.strokeStyle = "rgba(248, 250, 252, 0.88)";
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.restore();

      // 4. Real SBB Corridor Lines + Authentic Swiss Emerald-Green National Autobahn Network (A1, A2, A3, A4, A8, A9, A13)!
      ctx.save();
      ctx.strokeStyle = "rgba(250, 204, 21, 0.28)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      for (const [za, zb] of SWISS_CORRIDOR_LINKS) {
        const dA = SWISS_WORLD.districtByZone[za];
        const dB = SWISS_WORLD.districtByZone[zb];
        if (!dA || !dB) continue;
        ctx.moveTo(toMx(dA.cx), toMy(dA.cz));
        ctx.lineTo(toMx(dB.cx), toMy(dB.cz));
      }
      ctx.stroke();

      // Bold Swiss Emerald-Green Motorways (A1..A13) with Dark Casing + Miniature Red Route Shields!
      for (const hw of SWISS_HIGHWAYS) {
        const pts = [];
        for (const zid of hw.zones) {
          const dd = SWISS_WORLD.districtByZone[zid];
          if (dd) pts.push([toMx(dd.cx), toMy(dd.cz)]);
        }
        if (pts.length < 2) continue;
        ctx.strokeStyle = "rgba(5, 46, 22, 0.85)";
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
          else ctx.lineTo(pts[i][0], pts[i][1]);
        }
        ctx.stroke();
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      // Crisp Swiss Highway Route Shield Badges (A1, A2, A3, A4, A8, A9, A13) on the Minimap!
      if (Z.drawRoundedBox && Z.drawCrispText) {
        for (const hw of SWISS_HIGHWAYS) {
          const bIdx = Math.min(hw.zones.length - 1, hw.badgeHubIdx || Math.floor(hw.zones.length / 2));
          const dMid = SWISS_WORLD.districtByZone[hw.zones[bIdx]];
          const dNext = SWISS_WORLD.districtByZone[hw.zones[Math.min(hw.zones.length - 1, bIdx + 1)]] || dMid;
          if (!dMid) continue;
          const sx = (toMx(dMid.cx) + toMx(dNext.cx)) * 0.5;
          const sy = (toMy(dMid.cz) + toMy(dNext.cz)) * 0.5 + 7;
          const bw = hw.code.length >= 3 ? 19 : 15;
          Z.drawRoundedBox(ctx, sx - bw * 0.5, sy - 5.5, bw, 10, 2.5, "#15803d", "#f8fafc", 0.9);
          Z.drawCrispText(ctx, hw.code, sx, sy + 2.4, {
            size: 6.6,
            align: "center",
            family: Z.FONT_MONO,
            color: "#ffffff",
            outline: null
          });
        }
      }
      ctx.restore();
    }

    // 5. Active Live Express Route Highlight (SBB / Bus / Tram / Mobility) OR Direct Red-White REGA 1414 Air Flight Path!
    if (gameEnv.openWorldRegaFlight) {
      const rf = gameEnv.openWorldRegaFlight;
      ctx.save();
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2.4;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(toMx(rf.x), toMy(rf.z));
      ctx.lineTo(toMx(rf.targetX), toMy(rf.targetZ));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(toMx(rf.x), toMy(rf.z), 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (gameEnv.selfDriveNav) {
      // Live Self-Drive Rental GPS Line (Mobility Car / PubliBike / E-Scooter!)
      const nav = gameEnv.selfDriveNav;
      ctx.save();
      ctx.strokeStyle = "#4ade80";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(toMx(gameEnv.player.x), toMy(gameEnv.player.z));
      ctx.lineTo(toMx(nav.targetX), toMy(nav.targetZ));
      ctx.stroke();
      ctx.restore();
    } else if (gameEnv.openWorldExpressRide && Array.isArray(gameEnv.openWorldExpressRide.waypoints) && gameEnv.openWorldExpressRide.waypoints.length > 1) {
      const wps = gameEnv.openWorldExpressRide.waypoints;
      ctx.save();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(toMx(gameEnv.player.x), toMy(gameEnv.player.z));
      const startIdx = Math.max(0, gameEnv.openWorldExpressRide.wpIndex || 0);
      for (let i = startIdx; i < wps.length; i++) {
        ctx.lineTo(toMx(wps[i].x), toMy(wps[i].z));
      }
      ctx.stroke();
      ctx.restore();
    }

    // 6. Plot All District Hubs (Airports = Wide Sky-Blue Runway Footprints + Aviation Diamonds showing HUGE Airport Complex; Major Districts = Crisp Nodes + Codes!)
    for (const d of ALL_DISTRICTS) {
      const dx = toMx(d.cx);
      const dy = toMy(d.cz);
      const isCurCell = isMultiCity
        ? Boolean(exactPlayerDist && exactPlayerDist.col === d.col && exactPlayerDist.row === d.row)
        : d.zoneId === gameEnv.zoneIndex;
      if (d.isAirport) {
        // Highlight the wide multi-tile open-air Airport Runway strip across the airport + adjacent airfield cells!
        ctx.save();
        ctx.strokeStyle = isCurCell ? "#fde047" : "#38bdf8";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(dx - 11, dy + 2);
        ctx.lineTo(dx + 11, dy + 2);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = isCurCell ? "#fde047" : "#38bdf8";
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(dx, dy - 4.4);
        ctx.lineTo(dx + 4.4, dy);
        ctx.lineTo(dx, dy + 4.4);
        ctx.lineTo(dx - 4.4, dy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = isCurCell ? "#fde047" : d.major ? "#f8fafc" : "rgba(203, 213, 225, 0.72)";
        ctx.beginPath();
        ctx.arc(dx, dy, isCurCell ? 3.2 : d.major ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if ((isBay || d.major || d.isAirport || isCurCell) && d.code && Z.drawCrispText) {
        Z.drawCrispText(ctx, d.code, dx, dy - 5, {
          size: isCurCell ? 8.2 : 7.4,
          align: "center",
          family: Z.FONT_MONO,
          color: isCurCell ? "#fef08a" : d.isAirport ? "#7dd3fc" : "rgba(241, 245, 249, 0.88)",
          outline: "rgba(9, 13, 22, 0.85)",
          outlineWidth: 2
        });
      }
    }

    // 7. Live Moving Multi-Modal Fleet Dots (Cyan=Tram, Red=SBB Train, Yellow=Bus, Orange=Mobility/Taxi, Teal=E-Bike)
    for (const tr of gameEnv.openWorldTrams || []) {
      const tx = toMx(tr.x);
      const ty = toMy(tr.z);
      ctx.fillStyle =
        tr.subKind === "maglev"
          ? "#22d3ee"
          : tr.subKind === "sh_metro" || tr.subKind === "city_metro"
          ? tr.livery || "#16a34a"
          : tr.kind === "train"
          ? "#ef4444"
          : tr.kind === "bus"
          ? "#facc15"
          : tr.kind === "car"
          ? "#fb923c"
          : tr.kind === "ebike"
          ? "#2dd4bf"
          : "#38bdf8";
      const rw = tr.kind === "train" ? 8 : tr.kind === "ebike" || tr.kind === "car" ? 4 : 6;
      ctx.fillRect(tx - (tr.axis === "x" ? rw * 0.5 : 1.5), ty - (tr.axis === "z" ? rw * 0.5 : 1.5), tr.axis === "x" ? rw : 3, tr.axis === "z" ? rw : 3);
    }

    // 8. Enemies (Red Dots + Gold-Haloed Scene Leaders!)
    for (const en of gameEnv.enemies || []) {
      if (en.state === "ko" || en.hp <= 0) continue;
      const enx = toMx(en.x);
      const eny = toMy(en.z);
      if (en.isSceneLeader) {
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(enx, eny, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(enx - 1.5, eny - 1.5, 3, 3);
      } else {
        ctx.fillStyle = en.isBoss ? "#facc15" : "#ef4444";
        ctx.fillRect(enx - 1.5, eny - 1.5, 3, 3);
      }
    }

    // 9. Pulsing Hero Emerald-White Diamond Marker
    const px = toMx(gameEnv.player.x);
    const py = toMy(gameEnv.player.z);
    const pulse = 1 + Math.sin(time * 0.012) * 0.24;
    ctx.fillStyle = "#4ade80";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px, py - 4.8 * pulse);
    ctx.lineTo(px + 4.8 * pulse, py);
    ctx.lineTo(px, py + 4.8 * pulse);
    ctx.lineTo(px - 4.8 * pulse, py);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
    gameEnv._cameraToggleRect = { x: bx, y: by, w: boxW, h: 22 };
  }

  // --- HARMLESS INVULNERABLE SWISS PEDESTRIANS (STREETS, PARKS, MEADOWS & LAKES) ---
  // Stored separately from enemies so NO attack, spell, arrow, summon, or vehicle can EVER harm them!
  const PED_SHIRTS = ["#2563eb", "#0d9488", "#e11d48", "#d97706", "#7c3aed", "#16a34a", "#0284c7", "#475569", "#db2777"];
  const PED_PANTS = ["#1e293b", "#334155", "#1e3a8a", "#3f3f46", "#57534e", "#0f172a"];
  const PED_SKINS = ["#fde2c8", "#f3c7a6", "#e0ac84", "#c68658", "#8d5524"];
  const PED_HAIRS = ["#1c1917", "#451a03", "#92400e", "#d97706", "#64748b", "#292524"];
  const PED_ACCENTS = ["#facc15", "#ef4444", "#38bdf8", "#4ade80", "#f472b6", "#fb923c"];

  function pickRegionalGreeting(zone, kind, seed) {
    if (kind === "swimmer") return seed % 2 === 0 ? "🏊 Ahh!" : "🌊 Cool!";
    if (kind === "dogwalker") return "🐶 Woof!";
    if (kind === "tourist") return "📸 Wow!";
    if (ACTIVE_REGION_ID === "city_24" || (zone && zone.id === 24)) {
      if (kind === "jogger") return "滨江夜跑! 🏃";
      if (kind === "shopper") return seed % 2 === 0 ? "Citywalk! ☕" : "南京路逛街! 🛍️";
      return seed % 3 === 0 ? "早安上海! ☕" : seed % 3 === 1 ? "你好! 🌆" : "魔都日常! ✨";
    }
    if (ACTIVE_REGION_ID === "bay_area" || (zone && BAY_AREA_ZONE_IDS.has(zone.id))) {
      if (kind === "hiker") return "Sunny Bay! ☀️";
      if (kind === "jogger") return "Run 101! 🏃";
      return seed % 3 === 0 ? "Hey there! ☕" : seed % 3 === 1 ? "Shipping v2! 💻" : "Bay Area! 🌉";
    }
    const lang = String((zone && zone.voiceLang) || "de-CH").toLowerCase();
    if (lang.startsWith("fr")) return kind === "hiker" ? "Bonjour! 🏔️" : "Bonjour! 🥐";
    if (lang.startsWith("it")) return kind === "hiker" ? "Ciao! 🏔️" : "Ciao! ☀️";
    return kind === "hiker" ? "Grüezi! 🏔️" : seed % 2 === 0 ? "Grüezi! ☕" : "Hoi! 🇨🇭";
  }

  function makePedestrian(cellKey, idx, kind, habitat, x, z, minX, maxX, minZ, maxZ, speed, zone) {
    const h = Math.abs((idx + 1) * 73 + Math.round(minX * 0.13) + Math.round(z * 0.19));
    return {
      id: `${cellKey}_${idx}`,
      cellKey,
      harmless: true,
      invulnerable: true,
      kind,
      habitat, // "street" | "park" | "lake"
      x,
      z,
      minX,
      maxX,
      minZ: minZ !== undefined ? minZ : z,
      maxZ: maxZ !== undefined ? maxZ : z,
      vx: (h % 2 === 0 ? 1 : -1) * speed,
      vz: 0,
      speed,
      facing: h % 2 === 0 ? 1 : -1,
      pauseTimer: 0,
      phase: (h % 62) * 0.1,
      shirt: PED_SHIRTS[h % PED_SHIRTS.length],
      pants: PED_PANTS[(h >> 1) % PED_PANTS.length],
      skin: PED_SKINS[(h >> 2) % PED_SKINS.length],
      hair: PED_HAIRS[(h >> 3) % PED_HAIRS.length],
      accent: PED_ACCENTS[(h >> 1) % PED_ACCENTS.length],
      greeting: pickRegionalGreeting(zone, kind, h)
    };
  }

  function spawnPedestriansForCell(cellKey, c, r, zones) {
    const out = [];
    const ox = c * TILE_W;
    const oz = r * TILE_H;
    const dist = DISTRICT_BY_CELL[cellKey];
    let idx = 0;

    if (dist) {
      const zone = zones && zones[dist.zoneId];
      const wInfo = getDistrictWaterInfo(zone, dist);
      const isCarFree = Boolean(zone && isPedestrianTramBoulevard(zone));

      // 1. Street Sidewalks (strictly West ox+76..476 & East ox+796..1196 — NEVER blocking N-S cross tram tracks!)
      out.push(makePedestrian(cellKey, idx++, "commuter", "street", ox + 170, oz + 286, ox + 78, ox + 468, oz + 286, oz + 286, 0.85, zone));
      out.push(makePedestrian(cellKey, idx++, isCarFree ? "shopper" : "tourist", "street", ox + 980, oz + 286, ox + 798, ox + 1192, oz + 286, oz + 286, 0.78, zone));

      // 2. South Sidewalk / Lakeside Promenade / Park Lawn!
      if (wInfo) {
        // Lakeside Promenade Joggers & Dog Walkers overlooking the Swiss lake!
        out.push(makePedestrian(cellKey, idx++, "jogger", "park", ox + 240, oz + 674, ox + 82, ox + 454, oz + 674, oz + 674, 1.48, zone));
        out.push(makePedestrian(cellKey, idx++, "dogwalker", "park", ox + 990, oz + 674, ox + 812, ox + 1188, oz + 674, oz + 674, 0.72, zone));

        // Peaceful Lake Swimmers in BOTH West Basin (clear of Ferry Pier ox+140..225 & Bridge ox+424..856) & East Basin!
        out.push(makePedestrian(cellKey, idx++, "swimmer", "lake", ox + 320, oz + 820, ox + 252, ox + 402, oz + 792, oz + 895, 0.56, zone));
        out.push(makePedestrian(cellKey, idx++, "swimmer", "lake", ox + 960, oz + 838, ox + 888, ox + 1175, oz + 792, oz + 905, 0.52, zone));
        out.push(makePedestrian(cellKey, idx++, "swimmer", "lake", ox + 1090, oz + 886, ox + 895, ox + 1180, oz + 815, oz + 918, 0.48, zone));
      } else {
        // Inland Swiss District: South Sidewalk Shopper + Park / Alpine Lawn Hiker & Dog Walker!
        out.push(makePedestrian(cellKey, idx++, "shopper", "street", ox + 260, oz + 706, ox + 82, ox + 468, oz + 706, oz + 706, 0.80, zone));
        out.push(makePedestrian(cellKey, idx++, "dogwalker", "park", ox + 940, oz + 706, ox + 802, ox + 1188, oz + 706, oz + 706, 0.74, zone));
        out.push(makePedestrian(cellKey, idx++, "hiker", "park", ox + 310, oz + 845, ox + 110, ox + 455, oz + 820, oz + 920, 0.82, zone));
        out.push(makePedestrian(cellKey, idx++, "jogger", "park", ox + 985, oz + 860, ox + 825, ox + 1165, oz + 820, oz + 920, 1.44, zone));
      }

      if (isCarFree) {
        // Extra Bahnhofstrasse Car-Free Promenade Luxury Shoppers & Strollers!
        out.push(makePedestrian(cellKey, idx++, "shopper", "street", ox + 340, oz + 356, ox + 95, ox + 462, oz + 356, oz + 356, 0.76, zone));
        out.push(makePedestrian(cellKey, idx++, "shopper", "street", ox + 910, oz + 592, ox + 808, ox + 1180, oz + 592, oz + 592, 0.84, zone));
        out.push(makePedestrian(cellKey, idx++, "shopper", "street", ox + 220, oz + 650, ox + 95, ox + 445, oz + 650, oz + 650, 0.74, zone));
        out.push(makePedestrian(cellKey, idx++, "tourist", "street", ox + 1060, oz + 356, ox + 845, ox + 1190, oz + 356, oz + 356, 0.72, zone));
      }
      return out;
    }

    // Countryside Cell: Either Natural Swiss Lake Swimmers OR Alpine Park/Meadow Hikers & Dog Walkers!
    const lake = COUNTRYSIDE_LAKES[cellKey];
    if (lake) {
      out.push(makePedestrian(cellKey, idx++, "swimmer", "lake", ox + 280, oz + 240, ox + 150, ox + 430, oz + 160, oz + 310, 0.54, null));
      out.push(makePedestrian(cellKey, idx++, "swimmer", "lake", ox + 960, oz + 260, ox + 820, ox + 1110, oz + 170, oz + 320, 0.50, null));
      out.push(makePedestrian(cellKey, idx++, "swimmer", "lake", ox + 940, oz + 820, ox + 820, ox + 1120, oz + 740, oz + 900, 0.52, null));
      return out;
    }

    // Lush Swiss Alpine Meadow / Park Countryside: Friendly Hikers & Dog Walkers!
    out.push(makePedestrian(cellKey, idx++, "hiker", "park", ox + 270, oz + 265, ox + 120, ox + 445, oz + 225, oz + 325, 0.84, null));
    out.push(makePedestrian(cellKey, idx++, "dogwalker", "park", ox + 975, oz + 815, ox + 825, ox + 1150, oz + 770, oz + 885, 0.72, null));
    return out;
  }

  function syncAndUpdateOpenWorldPedestrians(peds, zones, player, time) {
    if (!Array.isArray(peds) || !player) return;
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena) {
      if (peds.length > 0) peds.length = 0;
      return;
    }
    const pCol = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(player.x / TILE_W)));
    const pRow = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(player.z / TILE_H)));

    // Active 3x3 neighborhood of Swiss districts, parks & lakes around the hero!
    const activeCells = new Set();
    for (let r = Math.max(0, pRow - 1); r <= Math.min(GRID_ROWS - 1, pRow + 1); r++) {
      for (let c = Math.max(0, pCol - 1); c <= Math.min(GRID_COLS - 1, pCol + 1); c++) {
        activeCells.add(`${c}_${r}`);
      }
    }

    // Cull pedestrians from distant cells (> 1 cell away) & track which cells are already populated
    const populated = new Set();
    for (let i = peds.length - 1; i >= 0; i--) {
      const pd = peds[i];
      if (!pd || !activeCells.has(pd.cellKey)) {
        peds.splice(i, 1);
      } else {
        populated.add(pd.cellKey);
      }
    }

    // Spawn pedestrians for newly entered nearby cells
    for (const cellKey of activeCells) {
      if (populated.has(cellKey)) continue;
      const parts = cellKey.split("_");
      const c = parseInt(parts[0], 10);
      const r = parseInt(parts[1], 10);
      const fresh = spawnPedestriansForCell(cellKey, c, r, zones);
      for (const fp of fresh) peds.push(fp);
    }

    // Gently pace every civilian along their safe sidewalk, park meadow, or lake swim lane!
    for (const pd of peds) {
      if (pd.pauseTimer > 0) {
        pd.pauseTimer--;
        pd.vx = 0;
        pd.vz = 0;
        continue;
      }
      const spd = pd.speed || 0.78;
      if (pd.facing >= 0) {
        pd.vx = spd;
        pd.x += spd;
        if (pd.x >= pd.maxX) {
          pd.x = pd.maxX;
          pd.facing = -1;
          pd.pauseTimer = pd.kind === "jogger" || pd.kind === "swimmer" ? 12 : 48;
        }
      } else {
        pd.vx = -spd;
        pd.x -= spd;
        if (pd.x <= pd.minX) {
          pd.x = pd.minX;
          pd.facing = 1;
          pd.pauseTimer = pd.kind === "jogger" || pd.kind === "swimmer" ? 12 : 48;
        }
      }
      // Subtle sinusoidal lake swimming drift within safe basin Z bounds
      if (pd.kind === "swimmer" && pd.maxZ > pd.minZ) {
        const midZ = (pd.minZ + pd.maxZ) * 0.5;
        const ampZ = (pd.maxZ - pd.minZ) * 0.36;
        pd.z = midZ + Math.sin((time || 0) * 0.0008 + (pd.phase || 0)) * ampZ;
      }
    }
  }

  // --- HARMLESS INVULNERABLE SWISS CIVILIAN ROAD TRAFFIC (SEDANS, COMPACTS, DIE POST / MIGROS / COOP VANS & RADSTREIFEN CYCLISTS!) ---
  // Stored strictly in game.civVehicles — 100% untargetable/unharmable AND always brakes politely before people, trams, buses & cars!
  const CIV_CAR_PAINTS = [
    { body: "#f1f5f9", dark: "#94a3b8", roof: "#e2e8f0" }, // Alpine White
    { body: "#cbd5e1", dark: "#64748b", roof: "#94a3b8" }, // Metallic Silver
    { body: "#1e3a8a", dark: "#172554", roof: "#1e40af" }, // Swiss Navy
    { body: "#334155", dark: "#0f172a", roof: "#475569" }, // Charcoal Slate
    { body: "#166534", dark: "#14532d", roof: "#15803d" }, // Alpine Forest Green
    { body: "#881337", dark: "#4c0519", roof: "#9f1239" }, // Burgundy
    { body: "#0369a1", dark: "#0c4a6e", roof: "#0284c7" }  // Glacier Blue EV
  ];
  const CIV_PLATES = ["ZH", "BE", "BS", "GE", "LU", "ZG", "SG", "VD", "TI", "AG", "SO", "GR"];

  function spawnCivTrafficForCell(cellKey, c, r, zones) {
    const out = [];
    const ox = c * TILE_W;
    const oz = r * TILE_H;
    const dist = DISTRICT_BY_CELL[cellKey];
    const conn = getCellRoadConnections(c, r);
    const hasEW = conn.hasEW;
    const hasNS = conn.hasNS;
    if (!hasEW && !hasNS) return out;

    const zone = dist && zones ? zones[dist.zoneId] : null;
    const isPedBlvd = Boolean(zone && isPedestrianTramBoulevard(zone));
    const isElevated = conn.isElevated;
    const cantonPlate =
      (zone && zone.canton) ||
      (zone && window.ZCR && window.ZCR.getZoneCantonCode ? window.ZCR.getZoneCantonCode(zone) : null) ||
      CIV_PLATES[(c * 5 + r * 3) % CIV_PLATES.length];

    const makeVeh = (idx, axis, dir, lanePos, startAlong, minAlong, maxAlong, isCyclist, speedMul) => {
      const h = Math.abs((c + 1) * 37 + (r + 1) * 53 + idx * 19);
      const vx = axis === "x" ? startAlong : lanePos;
      const vz = axis === "x" ? lanePos : startAlong;
      if (isCyclist) {
        return {
          id: `civ_${cellKey}_${idx}`,
          cellKey,
          harmless: true,
          invulnerable: true,
          kind: "cyclist",
          axis,
          dir,
          mode: "lane",
          x: vx,
          z: vz,
          altY: getOpenWorldRoadElevation(vx, vz),
          minPos: minAlong,
          maxPos: maxAlong,
          baseSpeed: 1.95 + (h % 3) * 0.25,
          speed: 1.95 + (h % 3) * 0.25,
          bodyCol: ["#0284c7", "#16a34a", "#ea580c", "#7c3aed"][h % 4],
          jacketCol: ["#2563eb", "#0f766e", "#dc2626", "#ca8a04"][(h >> 1) % 4],
          helmetCol: ["#f8fafc", "#facc15", "#38bdf8"][h % 3],
          phase: (h % 40) * 0.15,
          braking: false,
          turnCooldown: 0
        };
      }
      const isBayCiv = ACTIVE_REGION_ID === "bay_area";
      const wcCiv = ACTIVE_WORLD && ACTIVE_WORLD.worldCity;
      const mod = h % 10;
      let kind;
      if (wcCiv) {
        const vanPool = wcCiv.vans && wcCiv.vans.length > 0 ? wcCiv.vans : ["van_dhl", "van_dpd"];
        kind = mod < 5 ? "sedan" : mod < 7 ? "compact" : vanPool[mod % vanPool.length];
      } else if (isBayCiv) {
        kind =
          mod < 4 ? "sedan" : mod < 6 ? "waymo_civ" : mod === 6 ? "compact" : mod === 7 ? "van_usps" : mod === 8 ? "van_amazon" : "van_fedex";
      } else {
        kind = mod < 5 ? "sedan" : mod < 7 ? "compact" : mod === 7 ? "van_post" : mod === 8 ? "van_migros" : "van_coop";
      }
      const paint =
        kind === "waymo_civ"
          ? { body: "#f8fafc", dark: "#94a3b8", roof: "#ffffff" }
          : kind === "van_usps"
          ? { body: "#f8fafc", dark: "#cbd5e1", roof: "#1d4ed8" }
          : kind === "van_amazon"
          ? { body: "#1e293b", dark: "#0f172a", roof: "#0284c7" }
          : kind === "van_fedex"
          ? { body: "#f8fafc", dark: "#cbd5e1", roof: "#6d28d9" }
          : kind === "van_sf"
          ? { body: "#1e293b", dark: "#0f172a", roof: "#334155" }
          : kind === "van_jd"
          ? { body: "#f8fafc", dark: "#cbd5e1", roof: "#dc2626" }
          : kind === "van_yamato"
          ? { body: "#fef08a", dark: "#15803d", roof: "#facc15" }
          : kind === "van_royalmail"
          ? { body: "#dc2626", dark: "#991b1b", roof: "#ef4444" }
          : kind === "van_laposte"
          ? { body: "#facc15", dark: "#ca8a04", roof: "#fef08a" }
          : kind === "van_dhl"
          ? { body: "#facc15", dark: "#ca8a04", roof: "#dc2626" }
          : kind === "van_dpd"
          ? { body: "#f8fafc", dark: "#cbd5e1", roof: "#dc2626" }
          : kind === "van_post"
          ? { body: "#facc15", dark: "#a16207", roof: "#fef08a" }
          : kind === "van_migros"
          ? { body: "#f8fafc", dark: "#cbd5e1", roof: "#f97316" }
          : kind === "van_coop"
          ? { body: "#f8fafc", dark: "#cbd5e1", roof: "#ea580c" }
          : CIV_CAR_PAINTS[h % CIV_CAR_PAINTS.length];
      const baseSpeed = 2.7 + (h % 4) * 0.32;
      const isEvCn = Boolean(wcCiv && wcCiv.evPlate && mod % 3 === 0);
      const plateTxt = wcCiv ? (isEvCn ? wcCiv.evPlate : wcCiv.plate) : isBayCiv ? "CA" : String(cantonPlate || "ZH").slice(0, 2).toUpperCase();
      const plateBg = wcCiv ? (isEvCn ? "#16a34a" : wcCiv.plateBg || "#ffffff") : "#ffffff";
      const plateFg = wcCiv ? (isEvCn ? "#ffffff" : wcCiv.plateFg || "#090d16") : "#090d16";
      return {
        id: `civ_${cellKey}_${idx}`,
        cellKey,
        harmless: true,
        invulnerable: true,
        kind,
        axis,
        dir,
        mode: "lane",
        angle: axis === "x" ? (dir >= 0 ? 0 : Math.PI) : (dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5),
        x: vx,
        z: vz,
        altY: getOpenWorldRoadElevation(vx, vz),
        minPos: minAlong,
        maxPos: maxAlong,
        baseSpeed,
        speed: baseSpeed * speedMul,
        bodyCol: paint.body,
        darkCol: paint.dark,
        roofCol: paint.roof,
        plate: plateTxt,
        plateBg,
        plateFg,
        braking: false,
        blinkingRight: false,
        rbCooldown: 0,
        turnCooldown: 0,
        rbTurnSeed: h
      };
    };

    let idx = 0;
    if (isPedBlvd) {
      // Car-free Bahnhofstrasse: harmless Swiss cyclists gliding quietly along outer promenade only (zero cars!)
      out.push(makeVeh(idx++, "x", 1, oz + LANE_EW.ebikeS, ox + 260, ox + 40, ox + TILE_W - 40, true, 1.0));
      return out;
    }

    // Unified Highway & City Lanes (100% aligned across City Streets, Kantonsstrassen & 3D Elevated High Bridges!)
    // Strictly spawn ONLY on connected arms (or paved city streets) so ZERO cars ever spawn in a lawn!
    const spdMul = isElevated ? 1.55 : 1.0;
    if (hasEW) {
      if (dist || conn.connW) {
        out.push(makeVeh(idx++, "x", 1, oz + LANE_EW.carE, ox + 210, ox + 20, ox + TILE_W - 20, false, spdMul));
      }
      if (dist || conn.connE) {
        out.push(makeVeh(idx++, "x", -1, oz + LANE_EW.carW, ox + 1050, ox + 20, ox + TILE_W - 20, false, spdMul));
      }
      if (dist) {
        out.push(makeVeh(idx++, "x", 1, oz + LANE_EW.ebikeS, ox + 520, ox + 30, ox + TILE_W - 30, true, 1.0));
      }
    }
    if (hasNS) {
      if ((isElevated || (c + r) % 2 === 0) && (dist || conn.connS)) {
        out.push(makeVeh(idx++, "z", -1, ox + LANE_NS.carN, oz + 870, oz + 20, oz + TILE_H - 20, false, spdMul));
      } else if (dist || conn.connN) {
        out.push(makeVeh(idx++, "z", 1, ox + LANE_NS.carS, oz + 165, oz + 20, oz + TILE_H - 20, false, spdMul));
      }
    }
    return out;
  }

  function syncAndUpdateOpenWorldTraffic(civs, zones, player, trams, peds, enemies, summons, time) {
    if (!Array.isArray(civs) || !player) return;
    if (ACTIVE_WORLD && ACTIVE_WORLD.isSpecialArena) {
      if (civs.length > 0) civs.length = 0;
      return;
    }
    const pCol = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(player.x / TILE_W)));
    const pRow = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(player.z / TILE_H)));
    const heroCellKey = `${pCol}_${pRow}`;

    // Keep live ambient civilian road traffic strictly within the active 3x3 cell neighborhood around the hero!
    const activeCells = new Set();
    for (let r = Math.max(0, pRow - 1); r <= Math.min(GRID_ROWS - 1, pRow + 1); r++) {
      for (let c = Math.max(0, pCol - 1); c <= Math.min(GRID_COLS - 1, pCol + 1); c++) {
        activeCells.add(`${c}_${r}`);
      }
    }

    const populated = new Set();
    for (let i = civs.length - 1; i >= 0; i--) {
      const v = civs[i];
      if (!v || !activeCells.has(v.cellKey)) {
        civs.splice(i, 1);
      } else {
        populated.add(v.cellKey);
      }
    }
    const isBootstrapping = civs.length < 4;
    for (const cellKey of activeCells) {
      if (populated.has(cellKey)) continue;
      // Avoid popping brand-new cars into the hero's immediate tile once ambient traffic is already flowing!
      if (!isBootstrapping && cellKey === heroCellKey) continue;
      if (civs.length >= 34) break;
      const [cs, rs] = cellKey.split("_");
      const fresh = spawnCivTrafficForCell(cellKey, parseInt(cs, 10), parseInt(rs, 10), zones);
      for (const fv of fresh) {
        if (!isBootstrapping && Math.hypot(fv.x - player.x, fv.z - player.z) < 520) continue;
        // Never spawn a fresh car directly overlapping an already-driving civilian vehicle!
        if (civs.some((ex) => ex && Math.hypot(ex.x - fv.x, ex.z - fv.z) < 64)) continue;
        civs.push(fv);
      }
    }

    // Helper: Wrap angle difference to [-PI, PI]
    const normAng = (a) => {
      let x = a;
      while (x > Math.PI) x -= Math.PI * 2;
      while (x < -Math.PI) x += Math.PI * 2;
      return x;
    };

    // Helper: Check whether a neighboring cell (nc, nr) accepts motor vehicles (road connected & NOT car-free Bahnhofstrasse!)
    const canDriveToNeighbor = (nc, nr, isCyclist) => {
      if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) return false;
      const nk = `${nc}_${nr}`;
      const nd = DISTRICT_BY_CELL[nk];
      if (nd && !isCyclist && zones && zones[nd.zoneId] && isPedestrianTramBoulevard(zones[nd.zoneId])) {
        return false;
      }
      return true;
    };

    // Helper: Smooth 90° Quadratic Bézier Curve & 180° Semicircle U-Turn Builder (100% G1-continuous, ZERO snapping or vanishing!)
    const buildBezierTurn = (v, curOx, curOz, toDirKey) => {
      const x0 = v.x;
      const z0 = v.z;
      let cx, cz, x1, z1, endAxis, endDir, endHeading, isRightTurn;
      if (toDirKey === "E") {
        endAxis = "x"; endDir = 1; endHeading = 0;
        cx = x0; cz = curOz + LANE_EW.carE;
        x1 = Math.max(cx + 76, curOx + 826); z1 = cz;
        isRightTurn = v.axis === "z" && v.dir < 0;
      } else if (toDirKey === "W") {
        endAxis = "x"; endDir = -1; endHeading = Math.PI;
        cx = x0; cz = curOz + LANE_EW.carW;
        x1 = Math.min(cx - 76, curOx + 604); z1 = cz;
        isRightTurn = v.axis === "z" && v.dir > 0;
      } else if (toDirKey === "S") {
        endAxis = "z"; endDir = 1; endHeading = Math.PI * 0.5;
        cx = curOx + LANE_NS.carS; cz = z0;
        x1 = cx; z1 = Math.max(cz + 76, curOz + 700);
        isRightTurn = v.axis === "x" && v.dir > 0;
      } else {
        endAxis = "z"; endDir = -1; endHeading = -Math.PI * 0.5;
        cx = curOx + LANE_NS.carN; cz = z0;
        x1 = cx; z1 = Math.min(cz - 76, curOz + 472);
        isRightTurn = v.axis === "x" && v.dir < 0;
      }
      const arcLen = Math.max(80, Math.hypot(cx - x0, cz - z0) + Math.hypot(x1 - cx, z1 - cz));
      return {
        turnKind: "bezier",
        t: 0,
        dt: Math.max(0.025, Math.min(0.09, (v.speed * 0.85) / arcLen)),
        x0, z0, cx, cz, x1, z1,
        endAxis, endDir, endHeading, isRightTurn
      };
    };

    const buildUTurn = (v, curOx, curOz) => {
      const isX = v.axis === "x";
      if (isX) {
        // Semicircle from carE (620) <-> carW (552), center at (v.x, curOz + 586), R = 34!
        const R = Math.abs(LANE_EW.carE - LANE_EW.carW) * 0.5;
        const centerX = v.x;
        const centerZ = curOz + (LANE_EW.carE + LANE_EW.carW) * 0.5;
        const a0 = v.dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5; // Bottom (+Z) for E->W, Top (-Z) for W->E
        // Counter-clockwise sweep (-PI) in +x/+z space moves E (+x) -> N (-z) -> W (-x), and W (-x) -> S (+z) -> E (+x)!
        return {
          turnKind: "uturn",
          t: 0,
          dt: Math.max(0.025, Math.min(0.08, (v.speed * 0.82) / (Math.PI * R))),
          centerX, centerZ, R, a0, sweep: -Math.PI,
          endAxis: "x",
          endDir: -v.dir,
          endHeading: v.dir > 0 ? Math.PI : 0,
          endLane: v.dir > 0 ? curOz + LANE_EW.carW : curOz + LANE_EW.carE,
          endPos: centerX - v.dir * 6
        };
      } else {
        // Semicircle from carN (746) <-> carS (684), center at (curOx + 715, v.z), R = 31!
        const R = Math.abs(LANE_NS.carN - LANE_NS.carS) * 0.5;
        const centerX = curOx + (LANE_NS.carN + LANE_NS.carS) * 0.5;
        const centerZ = v.z;
        const a0 = v.dir < 0 ? 0 : Math.PI; // Right (+X) for N->S, Left (-X) for S->N
        return {
          turnKind: "uturn",
          t: 0,
          dt: Math.max(0.025, Math.min(0.08, (v.speed * 0.82) / (Math.PI * R))),
          centerX, centerZ, R, a0, sweep: -Math.PI,
          endAxis: "z",
          endDir: -v.dir,
          endHeading: v.dir < 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
          endLane: v.dir < 0 ? curOx + LANE_NS.carS : curOx + LANE_NS.carN,
          endPos: centerZ - v.dir * 6
        };
      }
    };

    // Exact Swiss Roundabout (R=50) Right-Hand Entry & Exit Arm Geometry (100% continuous with carE=620, carW=552, carS=684, carN=746!)
    const RB_R = 50;
    const RB_EXITS = {
      E: { orbA: Math.atan2(34, Math.sqrt(RB_R * RB_R - 34 * 34)),  axis: "x", dir: 1,  laneOff: LANE_EW.carE, heading: 0 },
      N: { orbA: Math.atan2(-Math.sqrt(RB_R * RB_R - 30 * 30), 30), axis: "z", dir: -1, laneOff: LANE_NS.carN, heading: -Math.PI * 0.5 },
      W: { orbA: Math.atan2(-34, -Math.sqrt(RB_R * RB_R - 34 * 34)),axis: "x", dir: -1, laneOff: LANE_EW.carW, heading: Math.PI },
      S: { orbA: Math.atan2(Math.sqrt(RB_R * RB_R - 32 * 32), -32), axis: "z", dir: 1,  laneOff: LANE_NS.carS, heading: Math.PI * 0.5 }
    };

    // Advance every civilian car/van/cyclist politely — obeying Traffic Lights, Roundabouts, Elevated Viaduct Curves & Continuous Cross-Border Driving!
    for (let vi = 0; vi < civs.length; vi++) {
      const v = civs[vi];
      if ((v.rbCooldown || 0) > 0) v.rbCooldown--;
      if ((v.turnCooldown || 0) > 0) v.turnCooldown--;
      if ((v.deadlockGrace || 0) > 0) v.deadlockGrace--;
      v.blinkingRight = false;
      const vWy = v.altY || 0;

      const curCol = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(v.x / TILE_W)));
      const curRow = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(v.z / TILE_H)));
      const curKey = `${curCol}_${curRow}`;
      const curOx = curCol * TILE_W;
      const curOz = curRow * TILE_H;
      const curDist = DISTRICT_BY_CELL[curKey];
      const curZone = curDist && zones ? zones[curDist.zoneId] : null;
      const conn = getCellRoadConnections(curCol, curRow);

      // === MODE A: TRUE COUNTER-CLOCKWISE CIRCULAR SWISS ROUNDABOUT (KREISEL) ORBIT! ===
      // Strict Swiss Kreisel-Vortritt: vehicles ALREADY orbiting the roundabout NEVER yield to waiting cars on entry arms,
      // and yield ONLY to another orbiting car strictly ahead along the counter-clockwise arc (mathematically deadlock-free!)
      if (v.mode === "roundabout") {
        const heading = v.rbAngle - Math.PI * 0.5;
        v.angle = heading;
        const fx = Math.cos(heading);
        const fz = Math.sin(heading);

        let rbBlocked = false;
        let rbBlockedByPlayer = false;
        const aheadOnArc = (ox, oz, rad) => {
          const dx = ox - v.x;
          const dz = oz - v.z;
          const fwd = dx * fx + dz * fz;
          const lat = Math.abs(-dx * fz + dz * fx);
          return fwd > 6 && fwd < 56 + rad && lat < 22 + rad;
        };
        if (
          !player.hiddenInTram &&
          !player.ridingTramId &&
          (player.y || 0) < 28 &&
          Math.abs(vWy - (player.roadWy || 0)) < 22 &&
          aheadOnArc(player.x, player.z, 18)
        ) {
          rbBlocked = true;
          rbBlockedByPlayer = true;
        }
        if (!rbBlocked && Array.isArray(enemies)) {
          for (const en of enemies) {
            if (en && en.state !== "ko" && en.hp > 0 && !en.isAerial && Math.abs(vWy - (en.roadWy || 0)) < 22 && aheadOnArc(en.x, en.z, 16)) {
              rbBlocked = true;
              if ((v.stuckTicks || 0) >= 48) {
                // Gently step idling street enemy toward outer edge so roundabout never stalls!
                const exDx = en.x - v.rbX;
                const exDz = en.z - v.rbZ;
                const exD = Math.hypot(exDx, exDz) || 1;
                en.x += (exDx / exD) * 18;
                en.z += (exDz / exD) * 18;
              }
              break;
            }
          }
        }
        // Only yield to another vehicle orbiting THIS SAME roundabout strictly ahead along the counter-clockwise circle!
        if (!rbBlocked && (v.deadlockGrace || 0) <= 0 && v.rbRemaining > 0.16) {
          for (let oi = 0; oi < civs.length; oi++) {
            if (oi === vi) continue;
            const o = civs[oi];
            if (!o || o.mode !== "roundabout" || Math.hypot(o.rbX - v.rbX, o.rbZ - v.rbZ) > 22) continue;
            // Counter-clockwise orbit decreases rbAngle, so arcAhead > 0 means o is strictly ahead of v!
            const arcAhead = normAng(v.rbAngle - o.rbAngle);
            if (arcAhead > 0.04 && arcAhead < 1.05) {
              rbBlocked = true;
              break;
            }
          }
        }
        v.braking = rbBlocked;
        if (rbBlocked) {
          if (!rbBlockedByPlayer) {
            v.stuckTicks = (v.stuckTicks || 0) + 1;
            if (v.stuckTicks >= 42) {
              v.deadlockGrace = 46;
              v.stuckTicks = 0;
              v.braking = false;
            } else {
              v.altY = getOpenWorldRoadElevation(v.x, v.z);
              continue;
            }
          } else {
            v.altY = getOpenWorldRoadElevation(v.x, v.z);
            continue;
          }
        } else {
          v.stuckTicks = 0;
        }

        // Advance smoothly COUNTER-CLOCKWISE (decreasing angle in +x East / +z South world space!)
        const dAng = (v.speed * 0.88) / (v.rbR || RB_R);
        v.rbAngle -= dAng;
        v.rbRemaining -= dAng;
        if (v.rbRemaining <= 0.78) {
          v.blinkingRight = true;
        }
        if (v.rbRemaining <= 0) {
          const ex = RB_EXITS[v.rbExitKey] || RB_EXITS.E;
          v.mode = "lane";
          v.axis = ex.axis;
          v.dir = ex.dir;
          v.angle = ex.heading;
          if (ex.axis === "x") {
            v.x = v.rbX + Math.cos(ex.orbA) * (v.rbR || RB_R) + ex.dir * 4;
            v.z = curOz + ex.laneOff;
            v.minPos = curOx + 20;
            v.maxPos = curOx + TILE_W - 20;
          } else {
            v.x = curOx + ex.laneOff;
            v.z = v.rbZ + Math.sin(ex.orbA) * (v.rbR || RB_R) + ex.dir * 4;
            v.minPos = curOz + 20;
            v.maxPos = curOz + TILE_H - 20;
          }
          v.rbCooldown = 48;
          v.rbTurnSeed = ((v.rbTurnSeed || 0) + 1) % 997;
        } else {
          v.x = v.rbX + Math.cos(v.rbAngle) * (v.rbR || RB_R);
          v.z = v.rbZ + Math.sin(v.rbAngle) * (v.rbR || RB_R);
          v.angle = v.rbAngle - Math.PI * 0.5;
        }
        v.altY = getOpenWorldRoadElevation(v.x, v.z);
        continue;
      }

      // === MODE C: SMOOTH 90° ELEVATED HIGH-BRIDGE CORNER TURN OR 180° DEAD-END U-TURN (ZERO DISAPPEARING CARS, ZERO DEADLOCKS!) ===
      if (v.mode === "turn" && v.turnSpec) {
        const ts = v.turnSpec;
        const fx = Math.cos(v.angle || 0);
        const fz = Math.sin(v.angle || 0);
        let turnBlocked = false;
        let turnBlockedByPlayer = false;
        const aheadInTurn = (ox, oz, rad) => {
          const dx = ox - v.x;
          const dz = oz - v.z;
          const fwd = dx * fx + dz * fz;
          const lat = Math.abs(-dx * fz + dz * fx);
          return fwd > 8 && fwd < 58 + rad && lat < 22 + rad;
        };
        if (
          !player.hiddenInTram &&
          !player.ridingTramId &&
          (player.y || 0) < 28 &&
          Math.abs(vWy - (player.roadWy || 0)) < 22 &&
          aheadInTurn(player.x, player.z, 18)
        ) {
          turnBlocked = true;
          turnBlockedByPlayer = true;
        }
        if (!turnBlocked && Array.isArray(enemies)) {
          for (const en of enemies) {
            if (en && en.state !== "ko" && en.hp > 0 && !en.isAerial && Math.abs(vWy - (en.roadWy || 0)) < 22 && aheadInTurn(en.x, en.z, 16)) {
              turnBlocked = true;
              if ((v.stuckTicks || 0) >= 48) {
                en.x += -fz * 18;
                en.z += fx * 18;
              }
              break;
            }
          }
        }
        // Only yield to another turning car on the SAME elevation layer that is strictly further along the turn!
        if (!turnBlocked && (v.deadlockGrace || 0) <= 0) {
          for (let oi = 0; oi < civs.length; oi++) {
            if (oi === vi) continue;
            const o = civs[oi];
            if (!o || o.mode !== "turn" || !o.turnSpec) continue;
            if (Math.abs(vWy - (o.altY || 0)) >= 22) continue;
            const otherFurther = o.turnSpec.t > ts.t + 0.01 || (Math.abs(o.turnSpec.t - ts.t) <= 0.01 && vi > oi);
            if (otherFurther && aheadInTurn(o.x, o.z, 26)) {
              turnBlocked = true;
              break;
            }
          }
        }
        v.braking = turnBlocked;
        if (turnBlocked) {
          if (!turnBlockedByPlayer) {
            v.stuckTicks = (v.stuckTicks || 0) + 1;
            if (v.stuckTicks >= 42) {
              v.deadlockGrace = 46;
              v.stuckTicks = 0;
              v.braking = false;
            } else {
              v.altY = getOpenWorldRoadElevation(v.x, v.z);
              continue;
            }
          } else {
            v.altY = getOpenWorldRoadElevation(v.x, v.z);
            continue;
          }
        } else {
          v.stuckTicks = 0;
        }
        v.blinkingRight = Boolean(ts.isRightTurn || ts.turnKind === "uturn");
        ts.t = Math.min(1, ts.t + ts.dt);
        if (ts.turnKind === "bezier") {
          const u = 1 - ts.t;
          v.x = u * u * ts.x0 + 2 * u * ts.t * ts.cx + ts.t * ts.t * ts.x1;
          v.z = u * u * ts.z0 + 2 * u * ts.t * ts.cz + ts.t * ts.t * ts.z1;
          const dtx = 2 * u * (ts.cx - ts.x0) + 2 * ts.t * (ts.x1 - ts.cx);
          const dtz = 2 * u * (ts.cz - ts.z0) + 2 * ts.t * (ts.z1 - ts.cz);
          if (Math.hypot(dtx, dtz) > 0.01) v.angle = Math.atan2(dtz, dtx);
        } else {
          const ang = ts.a0 + ts.sweep * ts.t;
          v.x = ts.centerX + Math.cos(ang) * ts.R;
          v.z = ts.centerZ + Math.sin(ang) * ts.R;
          v.angle = ang - Math.PI * 0.5;
        }
        if (ts.t >= 1) {
          v.mode = "lane";
          v.axis = ts.endAxis;
          v.dir = ts.endDir;
          v.angle = ts.endHeading;
          if (ts.turnKind === "bezier") {
            v.x = ts.x1;
            v.z = ts.z1;
          } else if (ts.endAxis === "x") {
            v.x = ts.endPos;
            v.z = ts.endLane;
          } else {
            v.x = ts.endLane;
            v.z = ts.endPos;
          }
          v.turnSpec = null;
          v.turnCooldown = 44;
          v.rbTurnSeed = ((v.rbTurnSeed || 0) + 1) % 997;
        }
        v.altY = getOpenWorldRoadElevation(v.x, v.z);
        continue;
      }

      // === MODE B: STRAIGHT RIGHT-HAND LANE DRIVING (WITH TRAFFIC LIGHT STOPS, ROUNDABOUTS, SMOOTH CORNER TURNS & CROSS-BORDER FLOW!) ===
      const isX = v.axis === "x";
      v.angle = isX ? (v.dir >= 0 ? 0 : Math.PI) : (v.dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
      const halfLen = v.kind === "cyclist" ? 20 : 48;
      const halfWid = v.kind === "cyclist" ? 12 : 18;
      const brakeAhead = v.kind === "cyclist" ? 44 : 68;
      let blocked = false;
      let blockedByRedLight = false;
      let blockedByPlayer = false;
      let blockedByHeadOn = false;

      const isAhead = (ox, oz, radX, radZ) => {
        const fwd = isX ? (ox - v.x) * v.dir : (oz - v.z) * v.dir;
        const lat = isX ? Math.abs(oz - v.z) : Math.abs(ox - v.x);
        return fwd >= -halfLen * 0.4 && fwd <= halfLen + brakeAhead + (isX ? radX : radZ) && lat <= halfWid + (isX ? radZ : radX) + 10;
      };

      // 0a. REAL SWISS / CALIFORNIA TRAFFIC LIGHT OBEDIENCE (Stop cleanly at the white Haltelinie on RED / AMBER / ROT-GELB!)
      if (v.kind !== "cyclist" && curDist && curZone && !isPedestrianTramBoulevard(curZone)) {
        const sig = getSwissTrafficLightState(time, curCol, curRow);
        const wInfo = getDistrictWaterInfo(curZone, curDist);
        const mySig = isX ? sig.ew : sig.ns;
        if (mySig !== "green") {
          const stopLine = isX
            ? v.dir > 0 ? curOx + 340 : curOx + 932
            : v.dir > 0 ? curOz + 212 : curOz + (wInfo ? 736 : 776);
          const distToLine = isX ? (stopLine - v.x) * v.dir : (stopLine - v.z) * v.dir;
          if (distToLine >= 38 && distToLine <= 92) {
            blocked = true;
            blockedByRedLight = true;
          }
        }
      }

      // 0b. REAL SWISS ROUNDABOUT (KREISEL) ENTRY CHECK & VORTRITT (Max 2 spaced vehicles in R=50 ring -> ZERO gridlock!)
      const hasRoundaboutHere = Boolean(
        ACTIVE_WORLD.hasRoundabouts &&
        v.kind !== "cyclist" &&
        (v.rbCooldown || 0) <= 0 &&
        (
          (curDist && curZone && !isPedestrianTramBoulevard(curZone)) ||
          (!curDist && !COUNTRYSIDE_LAKES[curKey] && (conn.connW || conn.connE) && (conn.connN || conn.connS) && !conn.isElevated)
        )
      );
      let triggerRbEntry = null;
      if (!blocked && hasRoundaboutHere) {
        const rbX = curOx + 716;
        const rbZ = curOz + 586;
        let entryPos = 0;
        let entryOrbA = 0;
        let onArm = false;
        if (isX && v.dir > 0 && Math.abs(v.z - (curOz + LANE_EW.carE)) < 14) {
          onArm = true;
          entryPos = rbX - Math.sqrt(RB_R * RB_R - 34 * 34);
          entryOrbA = Math.atan2(34, -Math.sqrt(RB_R * RB_R - 34 * 34));
        } else if (isX && v.dir < 0 && Math.abs(v.z - (curOz + LANE_EW.carW)) < 14) {
          onArm = true;
          entryPos = rbX + Math.sqrt(RB_R * RB_R - 34 * 34);
          entryOrbA = Math.atan2(-34, Math.sqrt(RB_R * RB_R - 34 * 34));
        } else if (!isX && v.dir > 0 && Math.abs(v.x - (curOx + LANE_NS.carS)) < 14) {
          onArm = true;
          entryPos = rbZ - Math.sqrt(RB_R * RB_R - 32 * 32);
          entryOrbA = Math.atan2(-Math.sqrt(RB_R * RB_R - 32 * 32), -32);
        } else if (!isX && v.dir < 0 && Math.abs(v.x - (curOx + LANE_NS.carN)) < 14) {
          onArm = true;
          entryPos = rbZ + Math.sqrt(RB_R * RB_R - 30 * 30);
          entryOrbA = Math.atan2(Math.sqrt(RB_R * RB_R - 30 * 30), 30);
        }
        if (onArm) {
          const distToEntry = isX ? (entryPos - v.x) * v.dir : (entryPos - v.z) * v.dir;
          if (distToEntry >= -8 && distToEntry <= 52) {
            const entryPtX = rbX + Math.cos(entryOrbA) * RB_R;
            const entryPtZ = rbZ + Math.sin(entryOrbA) * RB_R;
            let conflictInCircle = false;
            let inCircleCount = 0;
            for (let oi = 0; oi < civs.length; oi++) {
              if (oi === vi) continue;
              const o = civs[oi];
              if (!o) continue;
              if (o.mode === "roundabout" && Math.hypot(o.rbX - rbX, o.rbZ - rbZ) < 22) {
                inCircleCount++;
                const rel = normAng(o.rbAngle - entryOrbA);
                // Yield to any orbiting car approaching from the left OR occupying our entry mouth!
                if (rel > -0.45 && rel < 1.85) { conflictInCircle = true; break; }
              } else if (Math.hypot(o.x - entryPtX, o.z - entryPtZ) < 46 && Math.abs(vWy - (o.altY || 0)) < 22) {
                conflictInCircle = true;
                break;
              }
            }
            if (inCircleCount >= 2) conflictInCircle = true;
            if (conflictInCircle) {
              blocked = true;
            } else if (distToEntry <= v.speed + 3) {
              triggerRbEntry = { rbX, rbZ, entryOrbA };
            }
          }
        }
      }

      // 1. Always yield to Hero on the SAME elevation layer (when on street, biking, or driving Mobility/Zipcar!)
      if (!blocked && !player.hiddenInTram && !player.ridingTramId && (player.y || 0) < 28 && Math.abs(vWy - (player.roadWy || 0)) < 22) {
        if (isAhead(player.x, player.z, 22, 22)) {
          blocked = true;
          blockedByPlayer = true;
        }
      }
      // 2. Yield to Pedestrians, Enemies & Summons on the SAME elevation layer (gently nudge idling enemies/summons if stalled >0.9s!)
      if (!blocked && Array.isArray(peds)) {
        for (const pd of peds) {
          if (pd && pd.habitat !== "lake" && Math.abs(vWy) < 22 && isAhead(pd.x, pd.z, 14, 14)) { blocked = true; break; }
        }
      }
      if (!blocked && Array.isArray(enemies)) {
        for (const en of enemies) {
          if (en && en.state !== "ko" && en.hp > 0 && !en.isAerial && (en.y || 0) < 28 && Math.abs(vWy - (en.roadWy || 0)) < 22 && isAhead(en.x, en.z, 20, 20)) {
            blocked = true;
            if ((v.stuckTicks || 0) >= 50) {
              const stepS = isX ? (en.z >= v.z ? 1 : -1) : (en.x >= v.x ? 1 : -1);
              if (isX) en.z += stepS * 18;
              else en.x += stepS * 18;
            }
            break;
          }
        }
      }
      if (!blocked && Array.isArray(summons)) {
        for (const sm of summons) {
          if (sm && sm.timer > 0 && !sm.isFlyingAlly && Math.abs(vWy - (sm.roadWy || 0)) < 22 && isAhead(sm.x, sm.z, 16, 16)) {
            blocked = true;
            if ((v.stuckTicks || 0) >= 50) {
              const stepS = isX ? (sm.z >= v.z ? 1 : -1) : (sm.x >= v.x ? 1 : -1);
              if (isX) sm.z += stepS * 18;
              else sm.x += stepS * 18;
            }
            break;
          }
        }
      }
      // 3. Yield right-of-way to Trams, Buses, Taxis & Waymo Robotaxis on the SAME elevation layer!
      if (!blocked && (v.deadlockGrace || 0) <= 0 && Array.isArray(trams)) {
        for (const tr of trams) {
          if (!tr || tr.kind === "train") continue;
          const trWy = getOpenWorldRoadElevation(tr.x, tr.z);
          if (Math.abs(vWy - trWy) >= 22) continue;
          const fp = getVehicleFootprint(tr);
          if (isAhead(tr.x, tr.z, fp.halfX, fp.halfZ)) { blocked = true; break; }
        }
      }
      // 4. Maintain safe following distance behind & at crossings with other civilian vehicles (with strict anti-deadlock priority!)
      if (!blocked && (v.deadlockGrace || 0) <= 0) {
        for (let oi = 0; oi < civs.length; oi++) {
          if (oi === vi) continue;
          const o = civs[oi];
          if (!o) continue;
          if (Math.abs(vWy - (o.altY || 0)) >= 22) continue;
          const oHalf = o.kind === "cyclist" ? 20 : 48;
          const oWid = o.kind === "cyclist" ? 12 : 18;
          const rx = o.axis === "x" ? oHalf : oWid;
          const rz = o.axis === "x" ? oWid : oHalf;
          if (o.mode === "roundabout" || o.mode === "turn") {
            if (isAhead(o.x, o.z, 30, 30)) { blocked = true; break; }
          } else if (o.axis === v.axis) {
            const latGap = isX ? Math.abs(o.z - v.z) : Math.abs(o.x - v.x);
            if (latGap >= 26) continue;
            const fwdO = isX ? (o.x - v.x) * v.dir : (o.z - v.z) * v.dir;
            if (fwdO > 0 && isAhead(o.x, o.z, rx, rz)) {
              if (o.dir === -v.dir && vi < oi) continue; // Lower-index wins head-on tie-break!
              if (o.dir === -v.dir) blockedByHeadOn = true;
              blocked = true;
              break;
            }
          } else if (isAhead(o.x, o.z, rx, rz)) {
            if (!o.braking || vi > oi) {
              blocked = true;
              break;
            }
          }
        }
      }

      v.braking = blocked;
      if (blocked) {
        if (!blockedByRedLight && !blockedByPlayer) {
          v.stuckTicks = (v.stuckTicks || 0) + 1;
          // Auto-recover from any head-on or crossing stall so NO civilian vehicle ever freezes permanently!
          if (blockedByHeadOn && v.stuckTicks >= 24 && v.kind !== "cyclist") {
            v.mode = "turn";
            v.turnSpec = buildUTurn(v, curOx, curOz);
            v.stuckTicks = 0;
            v.braking = false;
            v.altY = getOpenWorldRoadElevation(v.x, v.z);
            continue;
          }
          if (v.stuckTicks >= 56) {
            v.deadlockGrace = 46;
            v.stuckTicks = 0;
            v.braking = false;
          } else {
            v.altY = getOpenWorldRoadElevation(v.x, v.z);
            continue;
          }
        } else {
          v.altY = getOpenWorldRoadElevation(v.x, v.z);
          continue;
        }
      } else {
        v.stuckTicks = 0;
      }

      // Seamlessly transition into TRUE COUNTER-CLOCKWISE ROUNDABOUT ORBIT!
      if (triggerRbEntry) {
        const entryArm = isX ? (v.dir > 0 ? "W" : "E") : (v.dir > 0 ? "N" : "S");
        const roll = (v.rbTurnSeed || 0) % 6;
        const exitMap = {
          W: roll < 3 ? "E" : roll < 5 ? "N" : "S",
          E: roll < 3 ? "W" : roll < 5 ? "S" : "N",
          N: roll < 3 ? "S" : roll < 5 ? "E" : "W",
          S: roll < 3 ? "N" : roll < 5 ? "W" : "E"
        };
        let exitKey = exitMap[entryArm];
        // On rural countryside roundabouts, strictly choose a connected exit arm (NEVER exit into a green lawn!)
        if (!curDist) {
          const validArms = [];
          if (conn.connE && canDriveToNeighbor(curCol + 1, curRow, false)) validArms.push("E");
          if (conn.connW && canDriveToNeighbor(curCol - 1, curRow, false)) validArms.push("W");
          if (conn.connN && canDriveToNeighbor(curCol, curRow - 1, false)) validArms.push("N");
          if (conn.connS && canDriveToNeighbor(curCol, curRow + 1, false)) validArms.push("S");
          if (validArms.length > 0 && !validArms.includes(exitKey)) {
            const nonBack = validArms.filter((a) => a !== entryArm);
            const pool = nonBack.length > 0 ? nonBack : validArms;
            exitKey = pool[(v.rbTurnSeed || 0) % pool.length];
          }
        }
        const ex = RB_EXITS[exitKey];
        let sweep = triggerRbEntry.entryOrbA - ex.orbA;
        while (sweep < 0.05) sweep += Math.PI * 2;
        v.mode = "roundabout";
        v.rbX = triggerRbEntry.rbX;
        v.rbZ = triggerRbEntry.rbZ;
        v.rbR = RB_R;
        v.rbAngle = triggerRbEntry.entryOrbA;
        v.rbRemaining = sweep;
        v.rbExitKey = exitKey;
        v.x = v.rbX + Math.cos(v.rbAngle) * RB_R;
        v.z = v.rbZ + Math.sin(v.rbAngle) * RB_R;
        v.angle = v.rbAngle - Math.PI * 0.5;
        v.altY = getOpenWorldRoadElevation(v.x, v.z);
        continue;
      }

      // 5. CHECK ROAD CONTINUITY AHEAD: NEVER DRIVE INTO AN EMPTY LAWN OR DISAPPEAR AT CELL BORDERS!
      const isCyc = v.kind === "cyclist";
      const connAhead = isX
        ? v.dir > 0
          ? conn.connE && canDriveToNeighbor(curCol + 1, curRow, isCyc)
          : conn.connW && canDriveToNeighbor(curCol - 1, curRow, isCyc)
        : v.dir > 0
        ? conn.connS && canDriveToNeighbor(curCol, curRow + 1, isCyc)
        : conn.connN && canDriveToNeighbor(curCol, curRow - 1, isCyc);

      if (!connAhead && (v.turnCooldown || 0) <= 0) {
        if (isCyc) {
          // Cyclists cleanly reverse along bike lane at unconnected city borders
          const edgeLimit = isX ? (v.dir > 0 ? curOx + TILE_W - 60 : curOx + 60) : (v.dir > 0 ? curOz + TILE_H - 60 : curOz + 60);
          const rem = isX ? (edgeLimit - v.x) * v.dir : (edgeLimit - v.z) * v.dir;
          if (rem <= v.speed + 2) {
            v.dir = -v.dir;
            v.z = isX ? (v.dir > 0 ? curOz + LANE_EW.ebikeS : curOz + LANE_EW.ebikeN) : v.z;
            v.turnCooldown = 30;
            v.altY = getOpenWorldRoadElevation(v.x, v.z);
            continue;
          }
        } else {
          // Determine valid perpendicular connected arms on this cell (e.g., L-corner High Bridge turning onto E-W or N-S!)
          const perpOpts = [];
          if (isX) {
            if (conn.connS && canDriveToNeighbor(curCol, curRow + 1, false)) perpOpts.push("S");
            if (conn.connN && canDriveToNeighbor(curCol, curRow - 1, false)) perpOpts.push("N");
          } else {
            if (conn.connE && canDriveToNeighbor(curCol + 1, curRow, false)) perpOpts.push("E");
            if (conn.connW && canDriveToNeighbor(curCol - 1, curRow, false)) perpOpts.push("W");
          }
          // On countryside L-corners / T-junctions (like an N-S High Bridge meeting an E-W High Bridge!), execute a smooth 90° Bézier turn inside the central elevated hub!
          if (!curDist && perpOpts.length > 0) {
            const targetDir = perpOpts[(v.rbTurnSeed || 0) % perpOpts.length];
            // Exact entry pivot inside the central hub [456..824] x [304..702]
            let pivotPos;
            if (isX) {
              pivotPos = v.dir > 0 ? (targetDir === "S" ? curOx + 604 : curOx + 638) : (targetDir === "N" ? curOx + 826 : curOx + 792);
            } else {
              pivotPos = v.dir < 0 ? (targetDir === "E" ? curOz + 700 : curOz + 660) : (targetDir === "W" ? curOz + 472 : curOz + 512);
            }
            const distToPivot = isX ? (pivotPos - v.x) * v.dir : (pivotPos - v.z) * v.dir;
            if (distToPivot <= v.speed + 4 && distToPivot >= -120) {
              v.mode = "turn";
              v.turnSpec = buildBezierTurn(v, curOx, curOz, targetDir);
              v.altY = getOpenWorldRoadElevation(v.x, v.z);
              continue;
            }
          } else {
            // True Dead-End Terminal (e.g., East-Bay Bridge Toll Plaza or Map-Edge City Border) -> Smooth 180° Semicircle U-Turn cleanly inside paved road!
            const uPivot = isX
              ? v.dir > 0 ? curOx + (curDist ? TILE_W - 115 : 736) : curOx + (curDist ? 115 : 544)
              : v.dir > 0 ? curOz + (curDist ? TILE_H - 115 : 616) : curOz + (curDist ? 115 : 404);
            const distToU = isX ? (uPivot - v.x) * v.dir : (uPivot - v.z) * v.dir;
            if (distToU <= v.speed + 4 && distToU >= -140) {
              v.mode = "turn";
              v.turnSpec = buildUTurn(v, curOx, curOz);
              v.altY = getOpenWorldRoadElevation(v.x, v.z);
              continue;
            }
          }
        }
      }

      // 6. CONTINUOUS MULTI-CELL DRIVING (Seamless across tile borders — ZERO teleporting or vanishing!)
      if (isX) {
        v.x += v.dir * v.speed;
      } else {
        v.z += v.dir * v.speed;
      }

      // Seamless cross-border cell handoff when naturally crossing by 1 adjacent connected cell
      const newCol = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(v.x / TILE_W)));
      const newRow = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(v.z / TILE_H)));
      const newKey = `${newCol}_${newRow}`;
      if (newKey !== curKey && Math.abs(newCol - curCol) + Math.abs(newRow - curRow) === 1) {
        v.cellKey = newKey;
        if (!isCyc) {
          const base = v.baseSpeed || 3.0;
          v.speed = base * (isElevatedViaductCell(newCol, newRow) ? 1.55 : 1.0);
        }
      }
      // Hard world-border turnaround safety (only at outer world edges [0..WORLD_W], never mid-map!)
      if (isX && (v.x < 40 || v.x > WORLD_W - 40)) {
        v.x = Math.max(40, Math.min(WORLD_W - 40, v.x));
        v.dir = -v.dir;
        v.z = curOz + (v.dir > 0 ? LANE_EW.carE : LANE_EW.carW);
      } else if (!isX && (v.z < 40 || v.z > WORLD_H - 40)) {
        v.z = Math.max(40, Math.min(WORLD_H - 40, v.z));
        v.dir = -v.dir;
        v.x = curOx + (v.dir > 0 ? LANE_NS.carS : LANE_NS.carN);
      }
      v.altY = getOpenWorldRoadElevation(v.x, v.z);
    }
  }

  function getCitySubDistricts(zoneId) {
    const zid = typeof zoneId === "number" ? zoneId : ACTIVE_WORLD && ACTIVE_WORLD.worldCity ? ACTIVE_WORLD.worldCity.zoneId : 24;
    const reg = WORLD_REGIONS[`city_${zid}`];
    if (!reg || (!reg.isShanghaiMetro && !reg.isMultiDistrictCity)) return [];
    return Array.isArray(reg.allDistricts) ? reg.allDistricts : [];
  }

  function getCitySubDistrictById(zoneId, subId) {
    const reg = WORLD_REGIONS[`city_${zoneId}`];
    return (reg && reg.districtBySubId && reg.districtBySubId[subId]) || null;
  }

  function getCityAirportDistrict(zoneId) {
    const reg = WORLD_REGIONS[`city_${zoneId}`];
    if (!reg) return null;
    if (reg.airportDistrict) return reg.airportDistrict;
    return (reg.allDistricts || []).find((d) => d.isAirport) || (reg.districtByZone && reg.districtByZone[zoneId]) || null;
  }

  function getCityMetroLines(zoneId) {
    const zid = typeof zoneId === "number" ? zoneId : ACTIVE_WORLD && ACTIVE_WORLD.worldCity ? ACTIVE_WORLD.worldCity.zoneId : 24;
    const reg = WORLD_REGIONS[`city_${zid}`];
    return (reg && Array.isArray(reg.metroLines) && reg.metroLines) || [];
  }

  function getCityMetroMeta(zoneId) {
    const reg = WORLD_REGIONS[`city_${zoneId}`];
    if (!reg || (!reg.isShanghaiMetro && !reg.isMultiDistrictCity)) return null;
    const wc = reg.worldCity || {};
    return {
      zoneId,
      isShanghai: Boolean(reg.isShanghaiMetro),
      title: reg.transitTitle || (reg.isShanghaiMetro ? "🇨🇳 SHANGHAI METRO & MAGLEV" : `${wc.flag || "🚇"} ${wc.cityName || "CITY"} METRO`),
      agency: reg.transitAgency || (reg.isShanghaiMetro ? "磁浮431 • 1-18号线 • 机场线" : (wc.transit && wc.transit.trainName) || "CITY METRO"),
      color: reg.transitColor || "#0284c7",
      cityName: wc.cityName || "CITY",
      country: wc.flag || ""
    };
  }

  function pickBestCityMetroLine(zoneId, fromSubId, toSubId) {
    const lines = getCityMetroLines(zoneId);
    if (!lines.length) return null;
    if (zoneId === 24) {
      if ((fromSubId === "pvg" && toSubId === "longyang") || (fromSubId === "longyang" && toSubId === "pvg")) {
        return lines.find((l) => l.code === "MAG") || lines[0];
      }
      if ((fromSubId === "pvg" && toSubId === "hongqiao") || (fromSubId === "hongqiao" && toSubId === "pvg")) {
        return lines.find((l) => l.code === "APX") || lines.find((l) => l.code === "M2");
      }
    }
    const expressShared = lines.find((l) => l.isExpress && l.districts.includes(fromSubId) && l.districts.includes(toSubId));
    if (expressShared) return expressShared;
    const shared = lines.find((l) => !l.isMaglev && l.districts.includes(fromSubId) && l.districts.includes(toSubId));
    if (shared) return shared;
    const destLine = lines.find((l) => l.districts.includes(toSubId));
    return destLine || lines[0];
  }

  function getShanghaiSubDistricts() {
    return getCitySubDistricts(24);
  }

  function getShanghaiSubDistrictById(subId) {
    return getCitySubDistrictById(24, subId);
  }

  function getShanghaiMetroLines() {
    return getCityMetroLines(24);
  }

  function pickBestShanghaiMetroLine(fromSubId, toSubId) {
    return pickBestCityMetroLine(24, fromSubId, toSubId);
  }

  // =========================================================================
  // OPEN-WORLD COMMERCIAL AIR FLIGHT & INTERACTIVE SATELLITE WORLD MAP ENGINE
  // (3D Runway Takeoff -> Zoom-Out to World Map Great-Circle Path -> 3D Approach, Touchdown & Zoom-In!)
  // =========================================================================
  const WORLD_AIRPORT_COORDS = {
    4:   { lat: 47.46, lon: 8.55,    iata: "ZRH", name: "ZÜRICH-KLOTEN", country: "CH" },
    12:  { lat: 47.59, lon: 7.53,    iata: "BSL", name: "BASEL",         country: "CH" },
    15:  { lat: 46.23, lon: 6.11,    iata: "GVA", name: "GENÈVE",        country: "CH" },
    21:  { lat: 49.01, lon: 2.55,    iata: "CDG", name: "PARIS",         country: "FR" },
    22:  { lat: 37.62, lon: -122.38, iata: "SFO", name: "SAN FRANCISCO", country: "US" },
    24:  { lat: 31.14, lon: 121.81,  iata: "PVG", name: "SHANGHAI",      country: "CN" },
    25:  { lat: 1.36,  lon: 103.99,  iata: "SIN", name: "SINGAPORE",     country: "SG" },
    26:  { lat: 35.77, lon: 140.39,  iata: "NRT", name: "TOKYO",         country: "JP" },
    27:  { lat: -33.95,lon: 151.18,  iata: "SYD", name: "SYDNEY",        country: "AU" },
    35:  { lat: 48.35, lon: 11.78,   iata: "MUC", name: "MUNICH",        country: "DE" },
    36:  { lat: 51.47, lon: -0.45,   iata: "LHR", name: "LONDON",        country: "GB" },
    37:  { lat: 43.68, lon: -79.63,  iata: "YYZ", name: "TORONTO",       country: "CA" },
    38:  { lat: 49.19, lon: -123.18, iata: "YVR", name: "VANCOUVER",     country: "CA" },
    39:  { lat: 37.46, lon: 126.44,  iata: "ICN", name: "SEOUL",         country: "KR" },
    111: { lat: 41.80, lon: 12.24,   iata: "FCO", name: "ROME",          country: "IT" },
    112: { lat: 45.63, lon: 8.72,    iata: "MXP", name: "MILAN",         country: "IT" },
    113: { lat: 52.36, lon: 13.50,   iata: "BER", name: "BERLIN",        country: "DE" },
    114: { lat: 40.47, lon: -3.57,   iata: "MAD", name: "MADRID",        country: "ES" },
    115: { lat: 41.30, lon: 2.08,    iata: "BCN", name: "BARCELONA",     country: "ES" },
    116: { lat: 38.77, lon: -9.13,   iata: "LIS", name: "LISBON",        country: "PT" },
    117: { lat: 60.19, lon: 11.10,   iata: "OSL", name: "OSLO",          country: "NO" },
    118: { lat: 59.65, lon: 17.92,   iata: "ARN", name: "STOCKHOLM",     country: "SE" },
    119: { lat: 55.62, lon: 12.65,   iata: "CPH", name: "COPENHAGEN",    country: "DK" },
    120: { lat: 63.99, lon: -22.62,  iata: "KEF", name: "REYKJAVÍK",     country: "IS" },
    121: { lat: 53.42, lon: -6.27,   iata: "DUB", name: "DUBLIN",        country: "IE" },
    122: { lat: 60.32, lon: 24.96,   iata: "HEL", name: "HELSINKI",      country: "FI" },
    123: { lat: 48.11, lon: 16.57,   iata: "VIE", name: "VIENNA",        country: "AT" },
    124: { lat: 40.08, lon: 116.60,  iata: "PEK", name: "BEIJING",       country: "CN" },
    125: { lat: 22.31, lon: 113.92,  iata: "HKG", name: "HONG KONG",     country: "HK" },
    126: { lat: -37.01,lon: 174.79,  iata: "AKL", name: "AUCKLAND",      country: "NZ" },
    127: { lat: 52.31, lon: 4.76,    iata: "AMS", name: "AMSTERDAM",     country: "NL" },
    128: { lat: 49.62, lon: 6.20,    iata: "LUX", name: "LUXEMBOURG",    country: "LU" },
    129: { lat: 50.90, lon: 4.48,    iata: "BRU", name: "BRUSSELS",      country: "BE" },
    130: { lat: 25.25, lon: 55.36,   iata: "DXB", name: "DUBAI",         country: "AE" },
    131: { lat: 40.64, lon: -73.78,  iata: "JFK", name: "NEW YORK",      country: "US" },
    139: { lat: 37.36, lon: -121.93, iata: "SJC", name: "SAN JOSE",      country: "US" }
  };

  function getZoneGeoCoord(zoneId, zones) {
    if (WORLD_AIRPORT_COORDS[zoneId]) return WORLD_AIRPORT_COORDS[zoneId];
    if (BAY_AREA_ZONE_IDS && BAY_AREA_ZONE_IDS.has(zoneId)) return WORLD_AIRPORT_COORDS[22];
    const z = zones && zones[zoneId];
    if (z) {
      const c = String(z.city || "").toUpperCase();
      if (c.includes("GENÈVE") || c.includes("GENEVA") || c.includes("LAUSANNE") || c.includes("MONTREUX") || c.includes("NEUCHÂTEL")) {
        return WORLD_AIRPORT_COORDS[15];
      }
      if (c.includes("BASEL") || c.includes("LIESTAL") || c.includes("DELÉMONT")) {
        return WORLD_AIRPORT_COORDS[12];
      }
      if (c.includes("BERN") || c.includes("THUN") || c.includes("INTERLAKEN") || c.includes("FRIBOURG")) {
        return { lat: 46.95, lon: 7.44, iata: "BRN", name: "BERN", country: "CH" };
      }
      if (c.includes("LUGANO") || c.includes("BELLINZONA") || c.includes("LOCARNO")) {
        return { lat: 46.00, lon: 8.95, iata: "LUG", name: "LUGANO", country: "CH" };
      }
      if (c.includes("LUZERN") || c.includes("ZUG") || c.includes("ALTDORF")) {
        return { lat: 47.05, lon: 8.31, iata: "LUZ", name: "LUZERN", country: "CH" };
      }
      if (c.includes("ST. GALLEN") || c.includes("CHUR") || c.includes("ST. MORITZ")) {
        return { lat: 47.42, lon: 9.37, iata: "SG", name: "ST. GALLEN", country: "CH" };
      }
      if (c.includes("ZÜRICH") || c.includes("ZURICH")) {
        return { lat: 47.38, lon: 8.54, iata: "ZRH", name: "ZÜRICH", country: "CH" };
      }
    }
    return WORLD_AIRPORT_COORDS[4];
  }

  function computeGeoDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat * 0.5) * Math.sin(dLat * 0.5) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon * 0.5) * Math.sin(dLon * 0.5);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a))));
  }

  function sampleGreatCircleRoute(fromC, toC, steps = 72) {
    const toVec = (lat, lon) => {
      const p = (lat * Math.PI) / 180;
      const l = (lon * Math.PI) / 180;
      return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
    };
    const v0 = toVec(fromC.lat, fromC.lon);
    const v1 = toVec(toC.lat, toC.lon);
    const dot = Math.max(-1, Math.min(1, v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2]));
    const omega = Math.acos(dot);
    const sinO = Math.sin(omega);
    const pts = [];
    let prevLon = fromC.lon;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      let vx, vy, vz;
      if (omega < 0.0001 || sinO < 0.0001) {
        vx = v0[0] + (v1[0] - v0[0]) * t;
        vy = v0[1] + (v1[1] - v0[1]) * t;
        vz = v0[2] + (v1[2] - v0[2]) * t;
      } else {
        const w0 = Math.sin((1 - t) * omega) / sinO;
        const w1 = Math.sin(t * omega) / sinO;
        vx = v0[0] * w0 + v1[0] * w1;
        vy = v0[1] * w0 + v1[1] * w1;
        vz = v0[2] * w0 + v1[2] * w1;
      }
      const len = Math.hypot(vx, vy, vz) || 1;
      const lat = (Math.asin(Math.max(-1, Math.min(1, vz / len))) * 180) / Math.PI;
      let lon = (Math.atan2(vy, vx) * 180) / Math.PI;
      while (lon - prevLon > 180) lon -= 360;
      while (lon - prevLon < -180) lon += 360;
      prevLon = lon;
      pts.push({ lat, lon });
    }
    return pts;
  }

  // Stylized Geographically Accurate World Continents ([lon, lat] polygons for Seamless Global Flight Map!)
  const WORLD_CONTINENT_POLYS = [
    // North & Central America
    [[-166,65],[-156,71],[-138,70],[-124,70],[-108,68],[-94,69],[-84,65],[-78,62],[-64,58],[-55,52],[-60,46],[-67,45],[-71,42],[-75,38],[-80,32],[-81,25],[-83,29],[-90,29],[-97,26],[-97,19],[-88,21],[-84,11],[-78,8],[-82,9],[-88,13],[-93,15],[-105,19],[-111,24],[-117,32],[-122,37],[-124,42],[-124,49],[-132,54],[-141,60],[-152,59],[-162,55],[-166,60]],
    // Greenland
    [[-52,60],[-42,60],[-34,68],[-20,76],[-22,82],[-42,83],[-62,81],[-70,76],[-56,70]],
    // South America
    [[-78,9],[-72,12],[-62,10],[-50,2],[-35,-6],[-38,-14],[-42,-23],[-49,-28],[-54,-34],[-62,-40],[-67,-54],[-73,-53],[-75,-46],[-71,-34],[-71,-18],[-81,-5],[-79,2]],
    // Mainland Europe (Iberia, France, Alps, Italy, Balkans, Eastern Europe)
    [[-9,37],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[10,57],[14,54],[20,55],[28,60],[36,64],[44,66],[58,68],[60,55],[52,47],[42,45],[36,46],[29,42],[24,38],[19,40],[16,44],[14,45],[18,40],[15,38],[12,42],[8,44],[4,43],[0,39],[-5,36]],
    // Scandinavia (Norway, Sweden, Finland)
    [[5,60],[7,62],[11,65],[17,69],[26,71],[31,70],[29,65],[22,60],[18,59],[15,56],[11,58],[8,58]],
    // Great Britain & Ireland
    [[-5,50],[1,51],[1,54],[-2,58],[-5,58],[-4,54],[-5,51]],
    [[-10,52],[-6,52],[-6,55],[-9,55]],
    // Iceland
    [[-24,64],[-14,64],[-14,66],[-23,66]],
    // Africa
    [[-17,15],[-13,28],[-6,36],[10,37],[15,32],[25,31],[33,31],[38,22],[43,12],[51,11],[41,-2],[40,-14],[35,-24],[28,-33],[18,-34],[14,-22],[12,-6],[9,4],[2,6],[-8,5],[-15,11]],
    // Madagascar
    [[44,-25],[47,-25],[50,-15],[48,-12],[44,-18]],
    // Asia & Middle East (Arabia, India, China, Siberia, SE Asia)
    [[26,40],[36,37],[35,31],[40,21],[45,13],[56,22],[59,25],[67,25],[72,21],[77,8],[81,13],[88,22],[92,20],[98,16],[100,6],[104,2],[104,10],[109,13],[107,20],[114,22],[121,25],[122,31],[120,36],[122,40],[126,38],[129,35],[129,40],[135,44],[141,53],[156,51],[162,60],[178,66],[160,70],[130,72],[102,75],[74,72],[60,68],[56,54],[48,46],[40,42]],
    // Japan
    [[130,31],[136,34],[141,36],[142,41],[145,44],[141,45],[139,39],[134,35],[130,33]],
    // Taiwan & Philippines
    [[120,22],[122,25],[121,25],[120,23]],
    [[120,18],[123,14],[126,7],[122,6],[120,13]],
    // Maritime SE Asia (Sumatra, Java, Borneo)
    [[96,5],[105,-5],[104,-6],[95,3]],
    [[106,-6],[114,-8],[114,-7],[106,-5]],
    [[109,1],[118,5],[118,-3],[110,-3]],
    // Australia & Tasmania
    [[114,-22],[122,-17],[131,-12],[136,-12],[142,-11],[146,-18],[153,-27],[150,-37],[141,-38],[135,-34],[124,-34],[115,-34],[113,-26]],
    [[145,-41],[148,-41],[147,-43]],
    // New Zealand
    [[173,-35],[178,-38],[175,-41],[174,-39]],
    [[167,-46],[171,-44],[174,-41],[171,-42],[168,-45]]
  ];

  const AIRLINE_LIVERIES_OW = {
    swiss:      { name: "SWISS INT'L",     code: "LX", body: "#f8fafc", tail: "#dc2626", stripe: "#dc2626", accent: "#ffffff", cross: true },
    united:     { name: "UNITED",          code: "UA", body: "#f8fafc", tail: "#1d4ed8", stripe: "#0284c7", accent: "#fbbf24" },
    airchina:   { name: "AIR CHINA",       code: "CA", body: "#f8fafc", tail: "#b91c1c", stripe: "#0284c7", accent: "#fbbf24" },
    cathay:     { name: "CATHAY PACIFIC",  code: "CX", body: "#f8fafc", tail: "#006564", stripe: "#0d9488", accent: "#e2e8f0" },
    ana:        { name: "ANA JAPAN",       code: "NH", body: "#f8fafc", tail: "#1e3a8a", stripe: "#2563eb", accent: "#38bdf8" },
    singapore:  { name: "SINGAPORE AIR",   code: "SQ", body: "#f8fafc", tail: "#1e3a8a", stripe: "#f59e0b", accent: "#fbbf24" },
    emirates:   { name: "EMIRATES",        code: "EK", body: "#f8fafc", tail: "#dc2626", stripe: "#d97706", accent: "#16a34a" },
    lufthansa:  { name: "LUFTHANSA",       code: "LH", body: "#f8fafc", tail: "#1e293b", stripe: "#facc15", accent: "#facc15" },
    airfrance:  { name: "AIR FRANCE",      code: "AF", body: "#f8fafc", tail: "#1d4ed8", stripe: "#dc2626", accent: "#ffffff" },
    ba:         { name: "BRITISH AIRWAYS", code: "BA", body: "#f8fafc", tail: "#1e3a8a", stripe: "#dc2626", accent: "#ef4444" },
    qantas:     { name: "QANTAS",          code: "QF", body: "#f8fafc", tail: "#dc2626", stripe: "#dc2626", accent: "#ffffff" },
    klm:        { name: "KLM ROYAL DUTCH", code: "KL", body: "#e0f2fe", tail: "#0284c7", stripe: "#0369a1", accent: "#ffffff" },
    korean:     { name: "KOREAN AIR",      code: "KE", body: "#e0f2fe", tail: "#38bdf8", stripe: "#0284c7", accent: "#dc2626" },
    aircanada:  { name: "AIR CANADA",      code: "AC", body: "#f8fafc", tail: "#0f172a", stripe: "#dc2626", accent: "#ef4444" },
    sas:        { name: "SAS SCANDINAVIAN",code: "SK", body: "#f8fafc", tail: "#1d4ed8", stripe: "#38bdf8", accent: "#ffffff" }
  };

  function getAirlineLiveryForFlight(airlineKey, destCountry) {
    if (airlineKey && AIRLINE_LIVERIES_OW[airlineKey]) return AIRLINE_LIVERIES_OW[airlineKey];
    const byCtry = {
      US: "united", CN: "airchina", HK: "cathay", JP: "ana", SG: "singapore",
      AE: "emirates", DE: "lufthansa", FR: "airfrance", GB: "ba", AU: "qantas",
      NL: "klm", KR: "korean", CA: "aircanada", NO: "sas", SE: "sas", DK: "sas"
    };
    const key = byCtry[String(destCountry || "").toUpperCase()] || "swiss";
    return AIRLINE_LIVERIES_OW[key] || AIRLINE_LIVERIES_OW.swiss;
  }

  // True 3D Widebody Airliner for Open-World Runway Takeoff, Climb, Final Approach & Touchdown!
  function drawIsoFlyingAirliner3D(ctx, wx, wz, altY, opts, camX, camZ, time) {
    const Z = window.ZCR;
    if (!Z || !Z.projectIso) return;
    const o = opts || {};
    const liv = getAirlineLiveryForFlight(o.airlineKey, o.destCountry);
    const dir = o.facing === -1 ? -1 : 1;
    const pitch = o.pitch || 0; // radians: positive = nose up!
    const gPt = Z.projectIso(wx, wz, 0, camX, camZ);
    const aPt = Z.projectIso(wx, wz, altY || 0, camX, camZ);
    const s = o.scale || 1.05;

    ctx.save();
    // 1. Dynamic Runway Ground Shadow directly beneath airliner (shrinks & softens with altitude!)
    const shScale = Math.max(0.35, 1 - (altY || 0) / 360);
    const shAlpha = Math.max(0.08, 0.38 - (altY || 0) / 760);
    ctx.fillStyle = `rgba(9, 13, 22, ${shAlpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(gPt.sx, gPt.sy, 84 * s * shScale, 24 * s * shScale, -0.34, 0, Math.PI * 2);
    ctx.fill();

    // 2. Tire-Smoke Touchdown Puffs on Runway Contact!
    if ((o.touchdownFlash || 0) > 0) {
      const puff = o.touchdownFlash;
      for (let k = 0; k < 4; k++) {
        ctx.fillStyle = `rgba(241, 245, 249, ${(puff * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(gPt.sx - dir * (14 + k * 20), gPt.sy - k * 3, 12 + (1 - puff) * 18 + k * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 3. Widebody Jet Airframe aligned along 45° isometric runway axis (-24° climb-east / +24° west)
    ctx.translate(aPt.sx, aPt.sy);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.rotate(-0.28 - pitch);
    ctx.scale(s, s);

    // Exhaust contrail / jet thrust plume behind engines
    if (o.engineThrust) {
      const flick = 0.85 + Math.sin((time || 0) * 0.04) * 0.15;
      ctx.fillStyle = "rgba(253, 224, 71, 0.42)";
      ctx.beginPath();
      ctx.moveTo(-22, 16);
      ctx.lineTo(-96 * flick, 26);
      ctx.lineTo(-22, 24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(248, 250, 252, 0.34)";
      ctx.beginPath();
      ctx.moveTo(-36, -6);
      ctx.lineTo(-148 * flick, 12);
      ctx.lineTo(-148 * flick, 22);
      ctx.lineTo(-36, 4);
      ctx.closePath();
      ctx.fill();
    }

    // Far (Port) Swept Wing
    ctx.fillStyle = "#cbd5e1";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(14, -6);
    ctx.lineTo(-26, -54);
    ctx.lineTo(-42, -52);
    ctx.lineTo(-16, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Horizontal Tailplane
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(-54, -4);
    ctx.lineTo(-76, -24);
    ctx.lineTo(-86, -22);
    ctx.lineTo(-72, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Vertical Stabilizer Tailfin (Airline Livery!)
    ctx.fillStyle = liv.tail;
    ctx.beginPath();
    ctx.moveTo(-48, -10);
    ctx.lineTo(-74, -44);
    ctx.lineTo(-88, -42);
    ctx.lineTo(-78, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (liv.cross) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-74, -31, 12, 4);
      ctx.fillRect(-70, -35, 4, 12);
    } else {
      ctx.fillStyle = liv.accent;
      ctx.fillRect(-76, -32, 12, 4);
    }

    // Main Cylindrical Widebody Fuselage
    ctx.fillStyle = liv.body;
    ctx.beginPath();
    ctx.moveTo(-78, -6);
    ctx.lineTo(54, -12);
    ctx.quadraticCurveTo(88, -10, 92, 2);
    ctx.quadraticCurveTo(84, 12, 50, 12);
    ctx.lineTo(-72, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Belly shading & Airline Cheatline Stripe
    ctx.fillStyle = liv.stripe;
    ctx.fillRect(-68, 2, 134, 4);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(-66, 6, 120, 4);

    // Cockpit Windshield + Passenger Window Row
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.moveTo(64, -10);
    ctx.lineTo(80, -6);
    ctx.lineTo(74, -2);
    ctx.lineTo(62, -4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#38bdf8";
    for (let wxI = -44; wxI <= 46; wxI += 8) {
      ctx.fillRect(wxI, -5, 4, 3.5);
    }

    // Near (Starboard) Swept Wing + High-Bypass Turbofan Engine Pod
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(16, 4);
    ctx.lineTo(-34, 54);
    ctx.lineTo(-50, 50);
    ctx.lineTo(-14, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Under-wing Turbofan Nacelle
    ctx.fillStyle = "#334155";
    ctx.beginPath();
    ctx.roundRect(-14, 16, 26, 12, 5);
    ctx.fill();
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath();
    ctx.ellipse(12, 22, 3.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Landing Gear (extended below altY < 65!)
    if ((altY || 0) < 65) {
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(56, 10); ctx.lineTo(56, 21);
      ctx.moveTo(-4, 11); ctx.lineTo(-4, 22);
      ctx.stroke();
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.arc(56, 22, 3.8, 0, Math.PI * 2);
      ctx.arc(-4, 23, 4.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pulsing Wingtip Nav Lights & Strobe
    const strobe = Math.sin((time || 0) * 0.018) > 0.65;
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.arc(-34, -52, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath(); ctx.arc(-42, 52, 3.2, 0, Math.PI * 2); ctx.fill();
    if (strobe) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(-84, -42, 5.2, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
  }

  // Interactive Zooming Satellite World Map Overlay (Zoom-Out from Origin -> Animated Great-Circle Flight Path -> Zoom-In to Destination!)
  function drawOpenWorldGlobalFlightMap(ctx, flight, zones, time) {
    const Z = window.ZCR;
    if (!Z || !flight) return;
    const alpha = Math.max(0, Math.min(1, flight.worldMapAlpha || 0));
    if (alpha <= 0.01) return;

    const W = 1280;
    const H = 720;
    const fromC = flight.fromGeo || getZoneGeoCoord(flight.fromZoneId, zones);
    const toC = flight.toGeo || getZoneGeoCoord(flight.targetZoneId, zones);
    const routePts = flight.routePts || sampleGreatCircleRoute(fromC, toC, 72);
    const liv = getAirlineLiveryForFlight(flight.airlineKey, toC.country);
    const progress = Math.max(0, Math.min(1, flight.cruiseProgress || 0));

    // Exact current plane position & heading along the curved Great-Circle route!
    const exactIdx = progress * (routePts.length - 1);
    const i0 = Math.min(routePts.length - 2, Math.floor(exactIdx));
    const frac = exactIdx - i0;
    const curLat = routePts[i0].lat + (routePts[i0 + 1].lat - routePts[i0].lat) * frac;
    const curLon = routePts[i0].lon + (routePts[i0 + 1].lon - routePts[i0].lon) * frac;

    // Compute route bounding box for optimal mid-flight world-framing zoom!
    let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
    for (const pt of routePts) {
      if (pt.lon < minLon) minLon = pt.lon;
      if (pt.lon > maxLon) maxLon = pt.lon;
      if (pt.lat < minLat) minLat = pt.lat;
      if (pt.lat > maxLat) maxLat = pt.lat;
    }
    const midLon = (minLon + maxLon) * 0.5;
    const midLat = Math.max(-42, Math.min(58, (minLat + maxLat) * 0.5));
    const spanLon = Math.max(18, maxLon - minLon);
    const spanLat = Math.max(14, maxLat - minLat);
    const fitScale = Math.max(1.06, Math.min(2.85, Math.min(235 / spanLon, 108 / spanLat)));

    // Smooth Google-Earth style Zoom-Out (from Departure 5.2x -> Global Fit) & Zoom-In (to Destination 5.4x)!
    const zoomOutEase = Math.min(1, progress / 0.22);
    const zoomInEase = Math.min(1, (1 - progress) / 0.22);
    const smoothOut = zoomOutEase * zoomOutEase * (3 - 2 * zoomOutEase);
    const smoothIn = zoomInEase * zoomInEase * (3 - 2 * zoomInEase);
    const env = Math.min(smoothOut, smoothIn);
    const closeScale = progress < 0.5 ? 5.2 : 5.4;
    const mapScale = closeScale - env * (closeScale - fitScale);

    // Smooth camera pan: locks onto Origin during early zoom-out -> Route Center at cruise -> Destination during final zoom-in!
    const anchorLon = progress < 0.5 ? fromC.lon : routePts[routePts.length - 1].lon;
    const anchorLat = progress < 0.5 ? fromC.lat : routePts[routePts.length - 1].lat;
    const camLon = anchorLon + (midLon - anchorLon) * env;
    const camLat = anchorLat + (midLat - anchorLat) * env;

    const pxPerDegX = (W / 360) * mapScale;
    const pxPerDegY = (H / 168) * mapScale;
    const proj = (lat, lon) => ({
      x: W * 0.5 + (lon - camLon) * pxPerDegX,
      y: H * 0.51 - (lat - camLat) * pxPerDegY
    });

    ctx.save();
    ctx.globalAlpha = alpha;

    // 1. Deep Atmospheric Ocean Bathymetry Gradient
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
    oceanGrad.addColorStop(0, "#061b33");
    oceanGrad.addColorStop(0.5, "#0b3154");
    oceanGrad.addColorStop(1, "#06203a");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Subtle Latitude / Longitude Graticule Lines
    ctx.strokeStyle = "rgba(56, 189, 248, 0.12)";
    ctx.lineWidth = 1;
    for (let lat = -60; lat <= 75; lat += 15) {
      const pL = proj(lat, camLon - 260);
      const pR = proj(lat, camLon + 260);
      if (pL.y >= -20 && pL.y <= H + 20) {
        ctx.beginPath(); ctx.moveTo(0, pL.y); ctx.lineTo(W, pR.y); ctx.stroke();
      }
    }
    for (let lon = -360; lon <= 540; lon += 30) {
      const pT = proj(85, lon);
      if (pT.x >= -20 && pT.x <= W + 20) {
        ctx.beginPath(); ctx.moveTo(pT.x, 0); ctx.lineTo(pT.x, H); ctx.stroke();
      }
    }

    // 3. Vector Continents & Islands (with -360 / 0 / +360 seamless world wrap for Pacific & Atlantic flights!)
    ctx.fillStyle = "#1f4f3c";
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 1.15;
    for (const wrapOff of [-360, 0, 360]) {
      for (const poly of WORLD_CONTINENT_POLYS) {
        ctx.beginPath();
        for (let k = 0; k < poly.length; k++) {
          const pt = proj(poly[k][1], poly[k][0] + wrapOff);
          if (k === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // 4. Plot Global Airport Network Hub Dots (all 36 major world airports!)
    for (const [zIdStr, ap] of Object.entries(WORLD_AIRPORT_COORDS)) {
      const zId = Number(zIdStr);
      const isEndpoint = zId === flight.fromZoneId || zId === flight.targetZoneId || ap.iata === fromC.iata || ap.iata === toC.iata;
      for (const wrapOff of [-360, 0, 360]) {
        const pAp = proj(ap.lat, ap.lon + wrapOff);
        if (pAp.x < -30 || pAp.x > W + 30 || pAp.y < 60 || pAp.y > H - 60) continue;
        if (!isEndpoint) {
          ctx.fillStyle = "rgba(186, 230, 253, 0.55)";
          ctx.beginPath();
          ctx.arc(pAp.x, pAp.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
          if (mapScale >= 1.7) {
            Z.drawCrispText(ctx, ap.iata, pAp.x, pAp.y - 6, { size: 9, align: "center", color: "rgba(203, 213, 225, 0.72)", outline: null });
          }
        }
      }
    }

    // 5. Planned Great-Circle Route (Dashed Cyan/Gold Arc)
    ctx.save();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
    ctx.lineWidth = 2.8;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    for (let i = 0; i < routePts.length; i++) {
      const pR = proj(routePts[i].lat, routePts[i].lon);
      if (i === 0) ctx.moveTo(pR.x, pR.y);
      else ctx.lineTo(pR.x, pR.y);
    }
    ctx.stroke();
    ctx.restore();

    // 6. Glowing Flown Path Trail behind the Aircraft
    if (progress > 0.005) {
      ctx.save();
      ctx.strokeStyle = "rgba(250, 204, 21, 0.32)";
      ctx.lineWidth = 9;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let i = 0; i <= i0; i++) {
        const pF = proj(routePts[i].lat, routePts[i].lon);
        if (i === 0) ctx.moveTo(pF.x, pF.y);
        else ctx.lineTo(pF.x, pF.y);
      }
      const pCur0 = proj(curLat, curLon);
      ctx.lineTo(pCur0.x, pCur0.y);
      ctx.stroke();

      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3.4;
      ctx.stroke();
      ctx.restore();
    }

    // 7. Pulsing Departure & Arrival Airport Radar Pins + Crisp IATA Badges
    const pStart = proj(routePts[0].lat, routePts[0].lon);
    const pEnd = proj(routePts[routePts.length - 1].lat, routePts[routePts.length - 1].lon);
    const pulseR = 11 + Math.sin((time || 0) * 0.008) * 3.5;

    const drawPin = (pt, ap, col, tagPrefix) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pulseR, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 2.4, 0, Math.PI * 2); ctx.fill();
      const lbl = `${tagPrefix} ${ap.iata} • ${ap.name}`;
      const bw = Math.max(106, lbl.length * 7.2 + 18);
      const bx = Math.max(12, Math.min(W - bw - 12, pt.x - bw * 0.5));
      const by = pt.y > 125 ? pt.y - 36 : pt.y + 16;
      Z.drawRoundedBox(ctx, bx, by, bw, 22, 6, "rgba(9, 13, 22, 0.88)", col, 1.6);
      Z.drawCrispText(ctx, lbl, bx + bw * 0.5, by + 15, { size: 11, align: "center", color: "#ffffff", outline: null });
    };
    drawPin(pStart, fromC, "#38bdf8", "🛫");
    drawPin(pEnd, toC, "#4ade80", "🛬");

    // 8. Top-Down Widebody Airliner Gliding Along the Great-Circle Tangent!
    const pNow = proj(curLat, curLon);
    const nextIdx = Math.min(routePts.length - 1, i0 + 1);
    const pAhead = proj(routePts[nextIdx].lat, routePts[nextIdx].lon);
    const hdg = Math.atan2(pAhead.y - pNow.y, pAhead.x - pNow.x);
    ctx.save();
    ctx.translate(pNow.x, pNow.y);
    ctx.rotate(hdg);
    // Soft shadow under high-altitude jet
    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.beginPath(); ctx.ellipse(-4, 14, 18, 8, 0, 0, Math.PI * 2); ctx.fill();
    // Swept Wings
    ctx.fillStyle = "#e2e8f0";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(6, 0); ctx.lineTo(-10, -24); ctx.lineTo(-16, -22); ctx.lineTo(-6, 0);
    ctx.lineTo(-16, 22); ctx.lineTo(-10, 24);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Tailplane
    ctx.fillStyle = liv.tail;
    ctx.beginPath();
    ctx.moveTo(-14, 0); ctx.lineTo(-22, -10); ctx.lineTo(-25, -9); ctx.lineTo(-20, 0);
    ctx.lineTo(-25, 9); ctx.lineTo(-22, 10);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Fuselage
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 4.2, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Cockpit glass + strobe
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(14, -2, 4, 4);
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(-13, -23, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(-13, 23, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 9. Sleek Aviation Telemetry Top & Bottom Glass Panels
    const distKm = flight.distanceKm || computeGeoDistanceKm(fromC.lat, fromC.lon, toC.lat, toC.lon);
    const phaseTxt =
      flight.phase === "takeoff"
        ? "🛫 DEPARTING • CLIMBING TO CRUISE"
        : flight.phase === "approach_land"
        ? "🛬 FINAL APPROACH • DESCENDING TO RUNWAY"
        : `✈️ CRUISING  •  ${Math.round(35000 + Math.sin(progress * Math.PI) * 4000).toLocaleString()} FT  •  910 KM/H`;

    Z.drawRoundedBox(ctx, 20, 14, W - 40, 52, 11, "rgba(9, 13, 22, 0.88)", liv.tail, 2.2);
    Z.drawRoundedBox(ctx, 30, 23, 180, 34, 7, liv.tail, "#ffffff", 1.2);
    Z.drawCrispText(ctx, `✈ ${flight.flightNo || liv.code + " 142"}  •  ${liv.name}`, 120, 45, {
      size: 11.5, align: "center", color: "#ffffff", outline: null
    });
    Z.drawCrispText(ctx, `${fromC.iata} (${fromC.name})   ➔   ${toC.iata} (${toC.name})   •   ${distKm.toLocaleString()} KM`, W * 0.5 + 42, 37, {
      size: 16, align: "center", color: "#fde047", outline: "#090d16", outlineWidth: 3
    });
    Z.drawCrispText(ctx, phaseTxt, W * 0.5 + 42, 57, {
      size: 11.5, align: "center", color: "#bae6fd", outline: null
    });

    // Bottom Flight Progress Bar & [SPACE] Fast-Land Hint
    Z.drawRoundedBox(ctx, 180, H - 56, W - 360, 40, 10, "rgba(9, 13, 22, 0.88)", "#38bdf8", 1.8);
    const barX = 204;
    const barW = W - 580;
    Z.drawRoundedBox(ctx, barX, H - 41, barW, 11, 5, "#1e293b", "#475569", 1);
    Z.drawRoundedBox(ctx, barX, H - 41, Math.max(10, barW * progress), 11, 5, "#facc15", null, 0);
    Z.drawCrispText(ctx, `${Math.round(progress * 100)}%`, barX + barW + 26, H - 31, {
      size: 12.5, align: "center", color: "#fde047", outline: null
    });
    Z.drawRoundedBox(ctx, W - 352, H - 48, 158, 24, 6, "#1e3a8a", "#38bdf8", 1.2);
    Z.drawCrispText(ctx, "[SPACE] FAST LAND", W - 273, H - 32, {
      size: 11, align: "center", color: "#ffffff", outline: null
    });

    ctx.restore();
  }

  // =========================================================================
  // OPEN-WORLD CROSS-BORDER EXPRESS RAIL & REGIONAL/WORLD RAIL MAP ENGINE
  // (3D Station Departure -> Zoom-Out to World/Continental Rail Map -> 3D Station Arrival & Zoom-In!)
  // =========================================================================
  function getRailOperatorLivery(mode, lineBadge, destCountry) {
    const b = String(lineBadge || "").toUpperCase();
    const c = String(destCountry || "").toUpperCase();
    if (b.includes("EUROSTAR")) {
      return { name: "EUROSTAR", body: "#1e3a8a", roof: "#facc15", stripe: "#facc15", badge: "#1e3a8a", speedKmh: 300 };
    }
    if (mode === "tgv" || b.includes("TGV")) {
      return { name: "TGV LYRIA", body: "#f8fafc", roof: "#9f1239", stripe: "#dc2626", badge: "#9f1239", speedKmh: 320 };
    }
    if (mode === "via_rail" || b.includes("VIA RAIL")) {
      return { name: "VIA RAIL", body: "#334155", roof: "#eab308", stripe: "#facc15", badge: "#1e293b", speedKmh: 160 };
    }
    if (b.includes("FRECCIAROSSA") || c === "IT") {
      return { name: "EC / FRECCIAROSSA", body: "#dc2626", roof: "#991b1b", stripe: "#f8fafc", badge: "#b91c1c", speedKmh: 250 };
    }
    if (b.includes("RAILJET") || c === "AT") {
      return { name: "ÖBB RAILJET", body: "#991b1b", roof: "#cbd5e1", stripe: "#ef4444", badge: "#991b1b", speedKmh: 230 };
    }
    if (b.includes("ICE") || c === "DE") {
      return { name: "DB ICE / SBB EC", body: "#f8fafc", roof: "#e2e8f0", stripe: "#dc2626", badge: "#dc2626", speedKmh: 280 };
    }
    if (b.includes("AVE") || c === "ES") {
      return { name: "RENFE AVE", body: "#f8fafc", roof: "#7e22ce", stripe: "#9333ea", badge: "#7e22ce", speedKmh: 310 };
    }
    if (b.includes("SJ") || c === "SE" || c === "NO" || c === "DK") {
      return { name: "NORDIC EXPRESS", body: "#0f172a", roof: "#38bdf8", stripe: "#0ea5e9", badge: "#0369a1", speedKmh: 200 };
    }
    return { name: "SBB EUROCITY", body: "#f8fafc", roof: "#dc2626", stripe: "#dc2626", badge: "#dc2626", speedKmh: 250 };
  }

  function sampleRailRoutePoints(fromC, toC, steps = 64) {
    // Smooth gently curved overland railway corridor between origin & destination cities
    const pts = [];
    let dLon = toC.lon - fromC.lon;
    while (dLon > 180) dLon -= 360;
    while (dLon < -180) dLon += 360;
    const dLat = toC.lat - fromC.lat;
    const dist = Math.hypot(dLon, dLat) || 1;
    // Gentle scenic corridor bow perpendicular to straight line (looks like real alpine/continental rail tracks!)
    const bow = Math.min(2.4, dist * 0.14);
    const nx = -dLat / dist;
    const ny = dLon / dist;
    const ctrlLon = fromC.lon + dLon * 0.5 + nx * bow;
    const ctrlLat = fromC.lat + dLat * 0.5 + ny * bow;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      const lon = omt * omt * fromC.lon + 2 * omt * t * ctrlLon + t * t * (fromC.lon + dLon);
      const lat = omt * omt * fromC.lat + 2 * omt * t * ctrlLat + t * t * toC.lat;
      pts.push({ lat, lon });
    }
    return pts;
  }

  // Interactive Zooming Continental/World Rail Map Overlay (Zoom-Out a Bit -> Animated Express Train + Railway Track + Stops -> Zoom-In!)
  function drawOpenWorldGlobalRailMap(ctx, trip, zones, time) {
    const Z = window.ZCR;
    if (!Z || !trip) return;
    const alpha = Math.max(0, Math.min(1, trip.worldMapAlpha || 0));
    if (alpha <= 0.01) return;

    const W = 1280;
    const H = 720;
    const fromC = trip.fromGeo || getZoneGeoCoord(trip.fromZoneId, zones);
    const toC = trip.toGeo || getZoneGeoCoord(trip.targetZoneId, zones);
    const routePts = trip.routePts || sampleRailRoutePoints(fromC, toC, 64);
    const liv = trip.livery || getRailOperatorLivery(trip.mode, trip.lineBadge, toC.country);
    const progress = Math.max(0, Math.min(1, trip.cruiseProgress || 0));

    const exactIdx = progress * (routePts.length - 1);
    const i0 = Math.min(routePts.length - 2, Math.floor(exactIdx));
    const frac = exactIdx - i0;
    const curLat = routePts[i0].lat + (routePts[i0 + 1].lat - routePts[i0].lat) * frac;
    const curLon = routePts[i0].lon + (routePts[i0 + 1].lon - routePts[i0].lon) * frac;

    let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
    for (const pt of routePts) {
      if (pt.lon < minLon) minLon = pt.lon;
      if (pt.lon > maxLon) maxLon = pt.lon;
      if (pt.lat < minLat) minLat = pt.lat;
      if (pt.lat > maxLat) maxLat = pt.lat;
    }
    const midLon = (minLon + maxLon) * 0.5;
    const midLat = Math.max(-42, Math.min(62, (minLat + maxLat) * 0.5));
    const spanLon = Math.max(5.5, maxLon - minLon);
    const spanLat = Math.max(3.8, maxLat - minLat);
    // Closer continental/regional rail framing (e.g. ~5.2x for Zürich->Milan Alps, ~4.2x for Zürich->Paris, ~2.3x for Toronto->Vancouver!)
    const fitScale = Math.max(1.85, Math.min(5.6, Math.min(205 / spanLon, 92 / spanLat)));

    const zoomOutEase = Math.min(1, progress / 0.22);
    const zoomInEase = Math.min(1, (1 - progress) / 0.22);
    const smoothOut = zoomOutEase * zoomOutEase * (3 - 2 * zoomOutEase);
    const smoothIn = zoomInEase * zoomInEase * (3 - 2 * zoomInEase);
    const env = Math.min(smoothOut, smoothIn);
    const closeScale = Math.max(fitScale + 1.8, progress < 0.5 ? 6.8 : 7.0);
    const mapScale = closeScale - env * (closeScale - fitScale);

    const anchorLon = progress < 0.5 ? fromC.lon : routePts[routePts.length - 1].lon;
    const anchorLat = progress < 0.5 ? fromC.lat : routePts[routePts.length - 1].lat;
    const camLon = anchorLon + (midLon - anchorLon) * env;
    const camLat = anchorLat + (midLat - anchorLat) * env;

    const pxPerDegX = (W / 360) * mapScale;
    const pxPerDegY = (H / 168) * mapScale;
    const proj = (lat, lon) => ({
      x: W * 0.5 + (lon - camLon) * pxPerDegX,
      y: H * 0.51 - (lat - camLat) * pxPerDegY
    });

    ctx.save();
    ctx.globalAlpha = alpha;

    // 1. Crisp Regional Cartographic Ocean & Continental Terrain Backdrop
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
    oceanGrad.addColorStop(0, "#0b2948");
    oceanGrad.addColorStop(0.5, "#0e3a5e");
    oceanGrad.addColorStop(1, "#09233d");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle railway-atlas coordinate grid
    ctx.strokeStyle = "rgba(125, 211, 252, 0.11)";
    ctx.lineWidth = 1;
    for (let lat = -60; lat <= 75; lat += 5) {
      const pL = proj(lat, camLon - 180);
      if (pL.y >= -10 && pL.y <= H + 10) {
        ctx.beginPath(); ctx.moveTo(0, pL.y); ctx.lineTo(W, pL.y); ctx.stroke();
      }
    }
    for (let lon = -360; lon <= 540; lon += 10) {
      const pT = proj(80, lon);
      if (pT.x >= -10 && pT.x <= W + 10) {
        ctx.beginPath(); ctx.moveTo(pT.x, 0); ctx.lineTo(pT.x, H); ctx.stroke();
      }
    }

    // 2. Continents & Alpine Landmasses
    ctx.fillStyle = "#265941";
    ctx.strokeStyle = "#86efac";
    ctx.lineWidth = 1.25;
    for (const wrapOff of [-360, 0, 360]) {
      for (const poly of WORLD_CONTINENT_POLYS) {
        ctx.beginPath();
        for (let k = 0; k < poly.length; k++) {
          const pt = proj(poly[k][1], poly[k][0] + wrapOff);
          if (k === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Alpine Snow-Ridge Highlight across Swiss/Italian/Austrian Alps when viewing Europe!
    const alpC = proj(46.55, 8.8);
    if (alpC.x > -240 && alpC.x < W + 240 && alpC.y > -160 && alpC.y < H + 160) {
      ctx.save();
      ctx.fillStyle = "rgba(226, 232, 240, 0.22)";
      ctx.beginPath();
      ctx.ellipse(alpC.x, alpC.y, 4.6 * pxPerDegX, 1.15 * pxPerDegY, -0.14, 0, Math.PI * 2);
      ctx.fill();
      if (mapScale >= 3.2) {
        Z.drawCrispText(ctx, "🏔️ ALPS / GOTTHARD CORRIDOR", alpC.x, alpC.y + 4, {
          size: 10.5, align: "center", color: "rgba(241, 245, 249, 0.72)", outline: null
        });
      }
      ctx.restore();
    }

    // 3. Nearby Regional Cities on the Rail Atlas
    for (const ap of Object.values(WORLD_AIRPORT_COORDS)) {
      if (ap.name === fromC.name || ap.name === toC.name) continue;
      for (const wrapOff of [-360, 0, 360]) {
        const pAp = proj(ap.lat, ap.lon + wrapOff);
        if (pAp.x < -20 || pAp.x > W + 20 || pAp.y < 70 || pAp.y > H - 64) continue;
        ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
        ctx.beginPath(); ctx.arc(pAp.x, pAp.y, 2.8, 0, Math.PI * 2); ctx.fill();
        if (mapScale >= 2.6) {
          Z.drawCrispText(ctx, ap.name, pAp.x, pAp.y - 7, { size: 9.5, align: "center", color: "rgba(226, 232, 240, 0.72)", outline: null });
        }
      }
    }

    // 4. Authentic Railway Track Bed (Ballast + Cross-Tie Sleepers + Steel Rails!)
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 10;
    ctx.beginPath();
    for (let i = 0; i < routePts.length; i++) {
      const pR = proj(routePts[i].lat, routePts[i].lon);
      if (i === 0) ctx.moveTo(pR.x, pR.y);
      else ctx.lineTo(pR.x, pR.y);
    }
    ctx.stroke();

    // Cross-tie sleepers along track
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 7.5;
    ctx.setLineDash([2.5, 7]);
    ctx.stroke();

    // Twin Steel Rail Core
    ctx.setLineDash([]);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();

    // 5. Electrified Completed Rail Trail behind the Express Train!
    if (progress > 0.005) {
      ctx.save();
      ctx.strokeStyle = liv.badge || "#dc2626";
      ctx.lineWidth = 5.0;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let i = 0; i <= i0; i++) {
        const pF = proj(routePts[i].lat, routePts[i].lon);
        if (i === 0) ctx.moveTo(pF.x, pF.y);
        else ctx.lineTo(pF.x, pF.y);
      }
      const pCur0 = proj(curLat, curLon);
      ctx.lineTo(pCur0.x, pCur0.y);
      ctx.stroke();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
    }

    // 6. Intermediate Rail Stops plotted cleanly along the track (lighting green as passed!)
    const stops = Array.isArray(trip.stops) ? trip.stops : [];
    const midStops = stops.length > 2 ? stops.slice(1, stops.length - 1) : [];
    let currentStopLabel = stops.length > 0 ? stops[Math.min(stops.length - 1, Math.floor(progress * stops.length))] : toC.name;
    midStops.forEach((stName, idx) => {
      const stFrac = (idx + 1) / (midStops.length + 1);
      const rIdx = Math.min(routePts.length - 1, Math.round(stFrac * (routePts.length - 1)));
      const pSt = proj(routePts[rIdx].lat, routePts[rIdx].lon);
      const passed = progress >= stFrac;
      ctx.fillStyle = passed ? "#4ade80" : "#f8fafc";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(pSt.x, pSt.y, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (mapScale >= 2.2) {
        Z.drawCrispText(ctx, stName, pSt.x, pSt.y + 15, {
          size: 9.8, align: "center", color: passed ? "#86efac" : "#e2e8f0", outline: "#090d16", outlineWidth: 2.5
        });
      }
    });

    // 7. Origin & Destination Railway Station Pins
    const pStart = proj(routePts[0].lat, routePts[0].lon);
    const pEnd = proj(routePts[routePts.length - 1].lat, routePts[routePts.length - 1].lon);
    const pulseR = 11 + Math.sin((time || 0) * 0.008) * 3.2;
    const drawRailPin = (pt, cityName, col, icon) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, pulseR, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2); ctx.fill();
      const lbl = `${icon} ${cityName} STATION`;
      const bw = Math.max(118, lbl.length * 7.1 + 18);
      const bx = Math.max(12, Math.min(W - bw - 12, pt.x - bw * 0.5));
      const by = pt.y > 125 ? pt.y - 36 : pt.y + 16;
      Z.drawRoundedBox(ctx, bx, by, bw, 22, 6, "rgba(9, 13, 22, 0.88)", col, 1.6);
      Z.drawCrispText(ctx, lbl, bx + bw * 0.5, by + 15, { size: 11, align: "center", color: "#ffffff", outline: null });
    };
    drawRailPin(pStart, fromC.name, "#38bdf8", "🚉");
    drawRailPin(pEnd, toC.name, "#4ade80", "🏁");

    // 8. Top-Down Articulated High-Speed Express Train Gliding Along the Track Tangent!
    const pNow = proj(curLat, curLon);
    const nextIdx = Math.min(routePts.length - 1, i0 + 1);
    const pAhead = proj(routePts[nextIdx].lat, routePts[nextIdx].lon);
    const hdg = Math.atan2(pAhead.y - pNow.y, pAhead.x - pNow.x);
    ctx.save();
    ctx.translate(pNow.x, pNow.y);
    ctx.rotate(hdg);
    // Warm Dual Headlight Beam Cone ahead on the rails
    ctx.fillStyle = "rgba(254, 240, 138, 0.34)";
    ctx.beginPath();
    ctx.moveTo(22, -3);
    ctx.lineTo(64, -14);
    ctx.lineTo(64, 14);
    ctx.lineTo(22, 3);
    ctx.closePath();
    ctx.fill();
    // 3 Articulated High-Speed Coaches (Rear, Mid, Aerodynamic Nose!)
    const cars = [-26, -7, 12];
    for (let ci = 0; ci < cars.length; ci++) {
      const cx = cars[ci];
      ctx.fillStyle = liv.body;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      if (ci === 2) {
        ctx.moveTo(cx - 8, -5.2);
        ctx.lineTo(cx + 6, -5.2);
        ctx.quadraticCurveTo(cx + 15, 0, cx + 6, 5.2);
        ctx.lineTo(cx - 8, 5.2);
        ctx.closePath();
      } else {
        ctx.roundRect(cx - 8, -5.2, 16, 10.4, 2.5);
      }
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = liv.stripe;
      ctx.fillRect(cx - 6.5, -1.6, ci === 2 ? 12 : 13, 3.2);
    }
    // Cockpit Windshield
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(18, -3.5, 4, 7);
    ctx.restore();

    // 9. Sleek Rail Telemetry Top & Bottom Glass Panels
    const distKm = trip.distanceKm || computeGeoDistanceKm(fromC.lat, fromC.lon, toC.lat, toC.lon);
    const curSpd = Math.round((liv.speedKmh || 250) * Math.min(1, 0.35 + Math.sin(progress * Math.PI) * 0.85));
    const phaseTxt =
      trip.phase === "depart"
        ? `🚉 DEPARTING ${fromC.name} CENTRAL STATION • ACCELERATING`
        : trip.phase === "arrive"
        ? `🏁 APPROACHING ${toC.name} CENTRAL STATION • BRAKING`
        : `🚄 ${curSpd} KM/H  •  PASSING: ${currentStopLabel}`;

    Z.drawRoundedBox(ctx, 20, 14, W - 40, 52, 11, "rgba(9, 13, 22, 0.88)", liv.badge, 2.2);
    Z.drawRoundedBox(ctx, 30, 23, 210, 34, 7, liv.badge, "#ffffff", 1.2);
    Z.drawCrispText(ctx, `🚆 ${String(trip.lineBadge || liv.name).slice(0, 22)}`, 135, 45, {
      size: 11, align: "center", color: "#ffffff", outline: null
    });
    Z.drawCrispText(ctx, `${fromC.name}   ➔   ${toC.name}   •   ${distKm.toLocaleString()} KM RAIL`, W * 0.5 + 56, 37, {
      size: 16, align: "center", color: "#fde047", outline: "#090d16", outlineWidth: 3
    });
    Z.drawCrispText(ctx, phaseTxt, W * 0.5 + 56, 57, {
      size: 11.5, align: "center", color: "#bae6fd", outline: null
    });

    // Bottom Progress Bar & [SPACE] Fast Arrive Hint
    Z.drawRoundedBox(ctx, 180, H - 56, W - 360, 40, 10, "rgba(9, 13, 22, 0.88)", "#facc15", 1.8);
    const barX = 204;
    const barW = W - 580;
    Z.drawRoundedBox(ctx, barX, H - 41, barW, 11, 5, "#1e293b", "#475569", 1);
    Z.drawRoundedBox(ctx, barX, H - 41, Math.max(10, barW * progress), 11, 5, liv.badge || "#ef4444", null, 0);
    Z.drawCrispText(ctx, `${Math.round(progress * 100)}%`, barX + barW + 26, H - 31, {
      size: 12.5, align: "center", color: "#fde047", outline: null
    });
    Z.drawRoundedBox(ctx, W - 352, H - 48, 158, 24, 6, "#991b1b", "#fde047", 1.2);
    Z.drawCrispText(ctx, "[SPACE] FAST ARRIVE", W - 273, H - 32, {
      size: 11, align: "center", color: "#ffffff", outline: null
    });

    ctx.restore();
  }

  window.ZCR = window.ZCR || {};
  Object.assign(window.ZCR, {
    getCitySubDistricts,
    getCitySubDistrictById,
    getCityAirportDistrict,
    getCityMetroLines,
    getCityMetroMeta,
    pickBestCityMetroLine,
    getShanghaiSubDistricts,
    getShanghaiSubDistrictById,
    getShanghaiMetroLines,
    pickBestShanghaiMetroLine,
    OPEN_WORLD_TILE_W: TILE_W,
    OPEN_WORLD_TILE_H: TILE_H,
    OPEN_WORLD_W: SWISS_WORLD_W,
    OPEN_WORLD_H: SWISS_WORLD_H,
    BAY_AREA_W: BAY_WORLD_W,
    BAY_AREA_H: BAY_WORLD_H,
    OPEN_WORLD_LANE_EW: LANE_EW,
    OPEN_WORLD_LANE_NS: LANE_NS,
    OPEN_WORLD_SHOP_OX: SHOP_DOOR_OX,
    OPEN_WORLD_SHOP_OZ: SHOP_DOOR_OZ,
    OPEN_WORLD_BUS_STATION_OX: BUS_STATION_OX,
    OPEN_WORLD_BUS_STATION_OZ: BUS_STATION_OZ,
    OPEN_WORLD_STATION_OX: STATION_DOOR_OX,
    OPEN_WORLD_STATION_OZ: STATION_DOOR_OZ,
    OPEN_WORLD_METRO_TRANSFER_OX: METRO_TRANSFER_OX,
    OPEN_WORLD_METRO_TRANSFER_OZ: METRO_TRANSFER_OZ,
    isAirportDistrictCell,
    getAirportAirfieldExpansion,
    OPEN_WORLD_PUBLIBIKE_OX: PUBLIBIKE_DOCK_OX,
    OPEN_WORLD_PUBLIBIKE_OZ: PUBLIBIKE_DOCK_OZ,
    OPEN_WORLD_MOBILITY_OX: MOBILITY_BAY_OX,
    OPEN_WORLD_MOBILITY_OZ: MOBILITY_BAY_OZ,
    OPEN_WORLD_GRID,
    BAY_AREA_GRID,
    BAY_AREA_ZONE_IDS,
    WORLD_CITY_CONFIGS,
    WORLD_CITY_ZONE_IDS,
    SWISS_CORRIDOR_LINKS,
    BAY_AREA_CORRIDOR_LINKS,
    SWISS_HIGHWAYS,
    BAY_AREA_HIGHWAYS,
    SWISS_BORDER_POLY,
    setOpenWorldRegion,
    setOpenWorldRegionForZone,
    getOpenWorldRegion,
    getOpenWorldRegionForZone,
    getOpenWorldRegionMeta,
    sameOpenWorldRegion,
    getActiveOpenWorldBounds,
    getHighwayAt,
    isHighwayTunnelCell,
    getLocalRoadWidthSpec,
    ROAD_WIDTH_TIERS,
    VIADUCT_DECK_H,
    SH_METRO_VIADUCT_H,
    isShanghaiElevatedRailCorridor,
    getShanghaiMetroElevationAt,
    getCellRoadConnections,
    getCellRailTopology,
    getCellTramTopology,
    getOpenWorldRoadElevation,
    getViaductPierPositions,
    resolveViaductLayerMovement,
    drawOpenWorldViaductDecks,
    renderOpenWorldLayeredRenderables,
    hasCityStreetTrams,
    hasSbbHeavyRail,
    isPedestrianTramBoulevard,
    getDistrictWaterInfo,
    getCityTransitAgency,
    getDistrictStreetNames,
    getSwissTrafficLightState,
    isVehicleAtStationStop,
    getLaneOffsetForKind,
    getVehicleFootprint,
    isOpenWorldZone,
    isSpecialArenaZone,
    isSpecialArenaActive,
    getSpecialArenaConfig,
    SPECIAL_ARENA_HOST_MAP,
    getSwissOpenWorldHostZone,
    getSpecialArenaHostMeta,
    getOpenWorldBuildingPortals,
    getDistrictByZoneId,
    getExactCityCellAt,
    getDistrictAt,
    buildOpenWorldRouteWaypoints,
    getCityRealBuildingHeightProfile,
    getDistrictCityBlocks,
    getOpenWorldShopDoors,
    getCellStreetObstacles,
    resolveOpenWorldBuildingCollision,
    resolveOpenWorldVehicleCollision,
    isOpenWorldWater,
    createOpenWorldTrams,
    updateOpenWorldTrams,
    drawOpenWorldTram3D,
    drawOpenWorldGround,
    pushOpenWorldRenderables,
    drawOpenWorldMinimap,
    WORLD_AIRPORT_COORDS,
    getZoneGeoCoord,
    computeGeoDistanceKm,
    sampleGreatCircleRoute,
    drawIsoFlyingAirliner3D,
    drawOpenWorldGlobalFlightMap,
    getRailOperatorLivery,
    sampleRailRoutePoints,
    drawOpenWorldGlobalRailMap,
    syncAndUpdateOpenWorldPedestrians,
    syncAndUpdateOpenWorldTraffic
  });
})();
