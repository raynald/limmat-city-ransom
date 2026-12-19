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
    return city.includes("ZÜRICH") || city.includes("ZURICH") || city.includes("BASEL") || city.includes("GENÈVE") || zone.id === 45 || zone.id === 76;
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
    4:   { ew: "Flughafenstrasse", ns: "Butzenbüelring", stop: "Zürich Flughafen" },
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
        { code: "T1", num: "T1", name: "T-BANE 1 HOLMENKOLLBANEN", color: "#38bdf8", districts: ["holmenkollen", "majorstuen", "nationaltheatret", "oslo_s", "bjorvika"] },
        { code: "T4", num: "T4", name: "T-BANE 4 RINGBANEN", color: "#1d4ed8", districts: ["majorstuen", "nationaltheatret", "oslo_s", "bjorvika"] },
        { code: "T5", num: "T5", name: "T-BANE 5 SOGNSVANN–VESTLI", color: "#16a34a", districts: ["majorstuen", "nationaltheatret", "oslo_s", "grunerlokka"] },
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
      transitTitle: "🇨🇳 BEIJING SUBWAY 北京地铁", transitAgency: "地铁1/2/4/8/10号线 • 首都机场线", transitColor: "#b91c1c",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "三环 3RD RING" },
      arterials: [{ ew: [0, 6, 2] }, { ns: [3, 0, 4] }, { ew: [3, 6, 0] }],
      districts: [
        { id: "tiananmen", col: 3, row: 2, code: "天安门", isPrimary: true, shortLabel: "天安门 TIANANMEN", enName: "TIANANMEN • WANGFUJING", streets: { ew: "长安街 Chang'an Ave", ns: "王府井 Wangfujing", stop: "天安门东 • 地铁1号线" }, stationLabel: "天安门 • 地铁1/8号线", metroLines: ["L1", "L2", "L8"], water: null },
        { id: "guomao", col: 5, row: 2, code: "国贸", shortLabel: "国贸 CBD", enName: "GUOMAO CBD • CHINA ZUN", streets: { ew: "建国门外大街", ns: "东三环中路", stop: "国贸站 (1/10号线)" }, stationLabel: "国贸 CBD • 1/10号线", metroLines: ["L1", "L10", "AEX"], water: null },
        { id: "xidan", col: 2, row: 2, code: "西单", shortLabel: "西单金融街", enName: "XIDAN • FINANCIAL STREET", streets: { ew: "西长安街", ns: "西单北大街", stop: "西单站 (1/4号线)" }, stationLabel: "西单 • 1/4号线", metroLines: ["L1", "L2", "L4"], water: null },
        { id: "zhongguancun", col: 1, row: 1, code: "中关村", shortLabel: "中关村 ZGC", enName: "ZHONGGUANCUN • TSINGHUA / PKU", streets: { ew: "北四环西路", ns: "中关村大街", stop: "中关村站 (4/10号线)" }, stationLabel: "中关村 • 4/10号线", metroLines: ["L4", "L10"], water: null },
        { id: "olympic", col: 3, row: 0, code: "鸟巢", shortLabel: "奥林匹克公园", enName: "OLYMPIC PARK • BIRD'S NEST", streets: { ew: "北辰东路", ns: "中轴北路", stop: "奥林匹克公园站 (8/15号线)" }, stationLabel: "鸟巢 • 地铁8号线", metroLines: ["L8", "L10"], water: null },
        { id: "tiantan", col: 3, row: 4, code: "天坛", shortLabel: "天坛 TEMPLE", enName: "TEMPLE OF HEAVEN • SOUTH AXIS", streets: { ew: "天坛东路", ns: "前门大街", stop: "天坛东门 (5/8号线)" }, stationLabel: "天坛 • 地铁8号线", metroLines: ["L8", "L2"], water: null },
        { id: "pek_airport", col: 6, row: 0, code: "PEK", isAirport: true, shortLabel: "首都机场 PEK", enName: "BEIJING CAPITAL INT'L (PEK)", streets: { ew: "机场高速", ns: "首都机场路", stop: "首都机场 T3" }, stationLabel: "✈ 北京首都国际机场 PEK • 国际航班", expressBadge: "首都机场线", metroLines: ["AEX"], water: null }
      ],
      metroLines: [
        { code: "AEX", num: "机场", name: "CAPITAL AIRPORT EXPRESS 首都机场线", color: "#a855f7", isExpress: true, districts: ["guomao", "tiananmen", "pek_airport"] },
        { code: "L1", num: "1", name: "BEIJING LINE 1 地铁1号线(长安街)", color: "#b91c1c", districts: ["xidan", "tiananmen", "guomao"] },
        { code: "L2", num: "2", name: "BEIJING LINE 2 地铁2号线(二环)", color: "#0284c7", districts: ["xidan", "tiananmen", "tiantan"] },
        { code: "L4", num: "4", name: "BEIJING LINE 4 地铁4号线(中关村)", color: "#0d9488", districts: ["zhongguancun", "xidan"] },
        { code: "L8", num: "8", name: "BEIJING LINE 8 地铁8号线(中轴线)", color: "#15803d", districts: ["olympic", "tiananmen", "tiantan"] },
        { code: "L10", num: "10", name: "BEIJING LINE 10 地铁10号线(三环)", color: "#38bdf8", districts: ["zhongguancun", "olympic", "guomao"] }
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
      transitTitle: "🇭🇰 HONG KONG MTR 港铁", transitAgency: "机场快线 • 港岛线 • 荃湾线 • 叮叮车", transitColor: "#0f766e",
      waterCells: ["1_2", "2_2", "3_2", "4_2", "5_2"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "RT 4" },
      arterials: [{ ew: [0, 6, 3] }, { ew: [0, 6, 1] }, { ns: [3, 0, 4] }],
      districts: [
        { id: "central", col: 3, row: 3, code: "中环", isPrimary: true, shortLabel: "中环 CENTRAL", enName: "CENTRAL • BANK OF CHINA TOWER", streets: { ew: "Des Voeux Rd 德辅道中", ns: "Queen's Rd 皇后大道中", stop: "Central 中环站" }, stationLabel: "中环 CENTRAL • 港岛/荃湾线", metroLines: ["AEL", "ISL", "TWL"], water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 CROSS-HARBOUR LINK" } },
        { id: "causeway", col: 5, row: 3, code: "铜锣湾", shortLabel: "铜锣湾 CWB", enName: "CAUSEWAY BAY • WAN CHAI", streets: { ew: "Hennessy Rd 轩尼诗道", ns: "Percival St 波斯富街", stop: "Causeway Bay 铜锣湾" }, stationLabel: "铜锣湾 • 港岛线 / 叮叮车", metroLines: ["ISL"], water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 EASTERN HARBOUR" } },
        { id: "peak", col: 2, row: 4, code: "太平山", shortLabel: "太平山 PEAK", enName: "VICTORIA PEAK • MID-LEVELS", streets: { ew: "Peak Rd 山顶道", ns: "Garden Rd 花园道", stop: "Peak Tram 山顶缆车" }, stationLabel: "太平山顶 • 山顶缆车", metroLines: ["ISL"], water: null },
        { id: "tst", col: 3, row: 1, code: "尖沙咀", shortLabel: "尖沙咀 TST", enName: "TSIM SHA TSUI • KOWLOON PIER", streets: { ew: "Salisbury Rd 梳士巴利道", ns: "Nathan Rd 弥敦道", stop: "Tsim Sha Tsui 尖沙咀" }, stationLabel: "尖沙咀 • 荃湾/屯马线", metroLines: ["TWL", "EAL"], water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 STAR FERRY PIER" } },
        { id: "mongkok", col: 3, row: 0, code: "旺角", shortLabel: "旺角 MONG KOK", enName: "MONG KOK • KOWLOON", streets: { ew: "Argyle St 亚皆老街", ns: "Nathan Rd 弥敦道", stop: "Mong Kok 旺角站" }, stationLabel: "旺角 • 荃湾/观塘线", metroLines: ["TWL", "EAL"], water: null },
        { id: "west_kowloon", col: 2, row: 1, code: "西九龙", shortLabel: "西九龙 W.KOWLOON", enName: "WEST KOWLOON HSR • ICC", streets: { ew: "Austin Rd W 柯士甸道", ns: "Canton Rd 广东道", stop: "Kowloon 九龙站 (机场快线)" }, stationLabel: "西九龙 • 高铁/机场快线", metroLines: ["AEL", "TCL"], water: { name: "VICTORIA HARBOUR 维多利亚港", color: "#0284c7", bridgeName: "🌉 WESTERN HARBOUR" } },
        { id: "hkg_airport", col: 0, row: 2, code: "HKG", isAirport: true, shortLabel: "香港机场 HKG", enName: "HONG KONG INT'L (HKG • LANTAU)", streets: { ew: "Airport Rd 机场路", ns: "Chek Lap Kok 赤鱲角", stop: "Airport 机场站" }, stationLabel: "✈ 香港国际机场 HKG • 国际航班", expressBadge: "机场快线 AEL", metroLines: ["AEL", "TCL"], water: { name: "LANTAU CHANNEL", color: "#0284c7", bridgeName: "🌉 TSING MA BRIDGE 青马大桥" } }
      ],
      metroLines: [
        { code: "AEL", num: "机场", name: "MTR AIRPORT EXPRESS 机场快线", color: "#0f766e", isExpress: true, districts: ["hkg_airport", "west_kowloon", "central"] },
        { code: "ISL", num: "港岛", name: "MTR ISLAND LINE 港岛线", color: "#0284c7", districts: ["peak", "central", "causeway"] },
        { code: "TWL", num: "荃湾", name: "MTR TSUEN WAN LINE 荃湾线", color: "#dc2626", districts: ["central", "tst", "mongkok"] },
        { code: "TCL", num: "东涌", name: "MTR TUNG CHUNG LINE 东涌线", color: "#f97316", districts: ["hkg_airport", "west_kowloon", "central"] }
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
      transitTitle: "🇯🇵 TOKYO JR & METRO 東京メトロ", transitAgency: "JR山手線 • 銀座線 • 丸ノ内線 • 京急羽田", transitColor: "#16a34a",
      waterCells: ["6_2", "6_3", "5_4", "6_4"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "首都高 C1" },
      arterials: [{ ew: [1, 5, 2] }, { ns: [4, 1, 4] }, { ew: [2, 5, 3] }],
      districts: [
        { id: "shibuya", col: 2, row: 3, code: "渋谷", isPrimary: true, shortLabel: "SHIBUYA 渋谷", enName: "SHIBUYA CROSSING • HARAJUKU", streets: { ew: "渋谷センター街 Shibuya", ns: "明治通り Meiji-dori", stop: "渋谷駅 Shibuya Sta." }, stationLabel: "渋谷駅 SHIBUYA • 山手/銀座線", metroLines: ["JY", "G", "Z"], water: null },
        { id: "tokyo_sta", col: 4, row: 2, code: "東京", shortLabel: "TOKYO STA 東京駅", enName: "MARUNOUCHI • IMPERIAL PALACE", streets: { ew: "丸の内仲通り Marunouchi", ns: "中央通り Chuo-dori", stop: "東京駅 Tokyo Sta." }, stationLabel: "東京駅 MARUNOUCHI • JR/丸ノ内", metroLines: ["JY", "M", "KK"], water: null },
        { id: "shinjuku", col: 1, row: 2, code: "新宿", shortLabel: "SHINJUKU 新宿", enName: "SHINJUKU • KABUKICHO", streets: { ew: "新宿通り Shinjuku-dori", ns: "明治通り Meiji-dori", stop: "新宿駅 Shinjuku Sta." }, stationLabel: "新宿駅 SHINJUKU • 山手/丸ノ内", metroLines: ["JY", "M"], water: null },
        { id: "ginza", col: 5, row: 2, code: "銀座", shortLabel: "GINZA 銀座", enName: "GINZA • TSUKIJI BAYFRONT", streets: { ew: "晴海通り Harumi-dori", ns: "中央通り Chuo-dori", stop: "銀座駅 Ginza Sta." }, stationLabel: "銀座駅 GINZA • 銀座/丸ノ内線", metroLines: ["G", "M"], water: { name: "TOKYO BAY 東京湾", color: "#0369a1", bridgeName: "🌉 TSUKIJI BRIDGE" } },
        { id: "akihabara", col: 4, row: 1, code: "秋葉原", shortLabel: "AKIHABARA 秋葉原", enName: "AKIHABARA • UENO PARK", streets: { ew: "中央通り Chuo-dori", ns: "昭和通り Showa-dori", stop: "秋葉原駅 Akihabara" }, stationLabel: "秋葉原 • 山手線 / 日比谷線", metroLines: ["JY", "G"], water: null },
        { id: "asakusa", col: 5, row: 1, code: "浅草", shortLabel: "ASAKUSA 浅草", enName: "ASAKUSA SENSO-JI • SKYTREE", streets: { ew: "雷門通り Kaminarimon", ns: "江戸通り Edo-dori", stop: "浅草駅 Asakusa Sta." }, stationLabel: "浅草駅 ASAKUSA • 銀座線", metroLines: ["G"], water: { name: "SUMIDA RIVER 隅田川", color: "#0369a1", bridgeName: "🌉 AZUMA BRIDGE 吾妻橋" } },
        { id: "odaiba", col: 5, row: 3, code: "お台場", shortLabel: "ODAIBA お台場", enName: "ODAIBA ISLAND • RAINBOW BRIDGE", streets: { ew: "台場通り Daiba", ns: "レインボーブリッジ", stop: "お台場海浜公園" }, stationLabel: "お台場 ODAIBA • ゆりかもめ", metroLines: ["MO", "Z"], water: { name: "TOKYO BAY 東京湾", color: "#0369a1", bridgeName: "🌉 RAINBOW BRIDGE" } },
        { id: "hnd_airport", col: 4, row: 4, code: "HND", isAirport: true, shortLabel: "HANEDA 羽田 HND", enName: "TOKYO HANEDA INT'L (HND)", streets: { ew: "環八通り Kanpachi", ns: "空港通り Airport", stop: "羽田空港 HND" }, stationLabel: "✈ 東京羽田国際空港 HND • 国際線", expressBadge: "京急/モノレール", metroLines: ["KK", "MO"], water: { name: "TOKYO BAY 東京湾", color: "#0369a1", bridgeName: "🌉 HANEDA SKY BRIDGE" } }
      ],
      metroLines: [
        { code: "JY", num: "JY", name: "JR YAMANOTE LOOP 山手線", color: "#22c55e", districts: ["shinjuku", "shibuya", "tokyo_sta", "akihabara"] },
        { code: "G", num: "G", name: "TOKYO METRO GINZA 銀座線", color: "#f97316", districts: ["shibuya", "ginza", "akihabara", "asakusa"] },
        { code: "M", num: "M", name: "MARUNOUCHI LINE 丸ノ内線", color: "#dc2626", districts: ["shinjuku", "tokyo_sta", "ginza"] },
        { code: "KK", num: "KK", name: "KEIKYU HANEDA EXPRESS 京急空港線", color: "#e11d48", isExpress: true, districts: ["tokyo_sta", "hnd_airport"] },
        { code: "MO", num: "MO", name: "TOKYO MONORAIL モノレール", color: "#0284c7", isExpress: true, districts: ["odaiba", "hnd_airport"] }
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
      transitTitle: "🇰🇷 SEOUL METRO & AREX 서울지하철", transitAgency: "AREX 공항철도 • 1/2/4/9호선", transitColor: "#1d4ed8",
      waterCells: ["1_2", "3_2", "4_2", "5_2"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "강변북로" },
      arterials: [{ ew: [0, 6, 1] }, { ew: [2, 6, 3] }, { ns: [3, 0, 3] }],
      districts: [
        { id: "seoul_sta", col: 3, row: 1, code: "서울역", isPrimary: true, shortLabel: "SEOUL STA 서울역", enName: "SEOUL STA • MYEONGDONG • NAMSAN", streets: { ew: "세종대로 Sejong-daero", ns: "퇴계로 Toegye-ro", stop: "서울역 Seoul Sta." }, stationLabel: "서울역 SEOUL • 1/4호선/AREX", metroLines: ["AREX", "L1", "L4"], water: null },
        { id: "gwanghwamun", col: 3, row: 0, code: "광화문", shortLabel: "GWANGHWAMUN 광화문", enName: "GYEONGBOKGUNG PALACE • BUKCHON", streets: { ew: "사직로 Sajik-ro", ns: "세종대로 Sejong-daero", stop: "광화문역 Gwanghwamun" }, stationLabel: "광화문 • 경복궁", metroLines: ["L1", "L4"], water: null },
        { id: "hongdae", col: 1, row: 1, code: "홍대", shortLabel: "HONGDAE 홍대", enName: "HONGDAE • SINCHON", streets: { ew: "양화로 Yanghwa-ro", ns: "홍익로 Hongik-ro", stop: "홍대입구역 Hongdae" }, stationLabel: "홍대입구 • 2호선/AREX", metroLines: ["AREX", "L2"], water: null },
        { id: "yeouido", col: 2, row: 2, code: "여의도", shortLabel: "YEOUIDO 여의도", enName: "YEOUIDO FINANCIAL ISLAND • HAN RIVER", streets: { ew: "여의대로 Yeoui-daero", ns: "국제금융로", stop: "여의도역 Yeouido" }, stationLabel: "여의도 • 5/9호선", metroLines: ["L9", "L2"], water: { name: "HAN RIVER 한강", color: "#0284c7", bridgeName: "🌉 MAPO BRIDGE 마포대교" } },
        { id: "gangnam", col: 4, row: 3, code: "강남", shortLabel: "GANGNAM 강남", enName: "GANGNAM • TEHERAN-RO", streets: { ew: "테헤란로 Teheran-ro", ns: "강남대로 Gangnam-daero", stop: "강남역 Gangnam Sta." }, stationLabel: "강남역 GANGNAM • 2호선", metroLines: ["L2", "L9"], water: null },
        { id: "jamsil", col: 6, row: 3, code: "잠실", shortLabel: "JAMSIL 잠실", enName: "JAMSIL • LOTTE WORLD TOWER 555m", streets: { ew: "올림픽로 Olympic-ro", ns: "송파대로 Songpa-daero", stop: "잠실역 Jamsil Sta." }, stationLabel: "잠실 • 2/8/9호선", metroLines: ["L2", "L9"], water: null },
        { id: "icn_airport", col: 0, row: 2, code: "ICN", isAirport: true, shortLabel: "INCHEON 인천 ICN", enName: "INCHEON INT'L AIRPORT (ICN)", streets: { ew: "공항로 Airport Rd", ns: "영종대로 Yeongjong", stop: "인천공항 ICN" }, stationLabel: "✈ 인천국제공항 ICN • 국제선", expressBadge: "AREX 공항철도", metroLines: ["AREX"], water: { name: "YELLOW SEA 서해", color: "#0369a1", bridgeName: "🌉 INCHEON BRIDGE" } }
      ],
      metroLines: [
        { code: "AREX", num: "AREX", name: "AREX AIRPORT RAILROAD 공항철도", color: "#0284c7", isExpress: true, districts: ["icn_airport", "hongdae", "seoul_sta"] },
        { code: "L1", num: "1", name: "SEOUL LINE 1 1호선", color: "#1d4ed8", districts: ["gwanghwamun", "seoul_sta"] },
        { code: "L2", num: "2", name: "SEOUL LINE 2 CIRCLE 2호선", color: "#16a34a", districts: ["hongdae", "yeouido", "gangnam", "jamsil"] },
        { code: "L4", num: "4", name: "SEOUL LINE 4 4호선", color: "#38bdf8", districts: ["gwanghwamun", "seoul_sta"] },
        { code: "L9", num: "9", name: "SEOUL LINE 9 EXPRESS 9호선", color: "#ca8a04", districts: ["yeouido", "gangnam", "jamsil"] }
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
      transitTitle: "🇸🇬 SINGAPORE SMRT • MRT", transitAgency: "EAST-WEST • NORTH-SOUTH • CIRCLE • DOWNTOWN", transitColor: "#15803d",
      waterCells: ["0_4", "1_4", "4_4", "5_4", "6_4"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "ECP / PIE" },
      arterials: [{ ew: [1, 6, 2] }, { ew: [2, 5, 3] }, { ns: [3, 1, 4] }],
      districts: [
        { id: "marina_bay", col: 4, row: 3, code: "MBS", isPrimary: true, shortLabel: "MARINA BAY", enName: "MARINA BAY SANDS • GARDENS", streets: { ew: "Bayfront Ave", ns: "Marina Blvd", stop: "Bayfront MRT" }, stationLabel: "BAYFRONT MRT • CIRCLE/DTL", metroLines: ["CCL", "DTL", "NSL"], water: { name: "MARINA BAY", color: "#0891b2", bridgeName: "🌉 HELIX BRIDGE" } },
        { id: "raffles", col: 3, row: 3, code: "CBD", shortLabel: "RAFFLES PLACE", enName: "MERLION PARK • RAFFLES CBD", streets: { ew: "Fullerton Rd", ns: "Raffles Quay", stop: "Raffles Place MRT" }, stationLabel: "RAFFLES PLACE • EWL/NSL", metroLines: ["EWL", "NSL"], water: { name: "SINGAPORE RIVER", color: "#0891b2", bridgeName: "🌉 ESPLANADE BRIDGE" } },
        { id: "orchard", col: 3, row: 2, code: "ORCH", shortLabel: "ORCHARD ROAD", enName: "ORCHARD RD • SHOPPING BELT", streets: { ew: "Orchard Road", ns: "Scotts Road", stop: "Orchard MRT" }, stationLabel: "ORCHARD MRT • NORTH-SOUTH", metroLines: ["NSL", "DTL"], water: null },
        { id: "chinatown", col: 2, row: 3, code: "CTWN", shortLabel: "CHINATOWN", enName: "CHINATOWN • CLARKE QUAY", streets: { ew: "New Bridge Rd", ns: "Eu Tong Sen St", stop: "Chinatown MRT" }, stationLabel: "CHINATOWN • NEL/DTL", metroLines: ["NEL", "DTL"], water: null },
        { id: "sentosa", col: 3, row: 4, code: "SENT", shortLabel: "SENTOSA", enName: "SENTOSA ISLAND • HARBOURFRONT", streets: { ew: "Sentosa Gateway", ns: "Beach View", stop: "HarbourFront / Sentosa" }, stationLabel: "SENTOSA • HARBOURFRONT", metroLines: ["NEL", "CCL"], water: { name: "SINGAPORE STRAIT", color: "#0284c7", bridgeName: "🌉 SENTOSA BOARDWALK" } },
        { id: "jurong", col: 1, row: 2, code: "JUR", shortLabel: "JURONG EAST", enName: "JURONG LAKE DISTRICT (WEST)", streets: { ew: "Jurong Gateway Rd", ns: "Boon Lay Way", stop: "Jurong East MRT" }, stationLabel: "JURONG EAST • EWL/NSL", metroLines: ["EWL", "NSL"], water: null },
        { id: "sin_airport", col: 6, row: 2, code: "SIN", isAirport: true, shortLabel: "CHANGI SIN", enName: "CHANGI INT'L AIRPORT (SIN • JEWEL)", streets: { ew: "Airport Blvd", ns: "ECP East Coast", stop: "Changi Airport MRT" }, stationLabel: "✈ CHANGI INT'L (SIN) • FLIGHTS", expressBadge: "EWL CHANGI", metroLines: ["EWL"], water: null }
      ],
      metroLines: [
        { code: "EWL", num: "EW", name: "EAST-WEST LINE (CHANGI–CBD–JURONG)", color: "#16a34a", isExpress: true, districts: ["jurong", "raffles", "sin_airport"] },
        { code: "NSL", num: "NS", name: "NORTH-SOUTH LINE", color: "#dc2626", districts: ["jurong", "orchard", "raffles", "marina_bay"] },
        { code: "CCL", num: "CC", name: "CIRCLE LINE", color: "#f97316", districts: ["sentosa", "marina_bay"] },
        { code: "DTL", num: "DT", name: "DOWNTOWN LINE", color: "#1d4ed8", districts: ["orchard", "chinatown", "marina_bay"] },
        { code: "NEL", num: "NE", name: "NORTH-EAST LINE", color: "#7c3aed", districts: ["sentosa", "chinatown"] }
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
      transitTitle: "🇦🇺 SYDNEY TRAINS & METRO", transitAgency: "T8 AIRPORT • T1 NORTH SHORE • METRO M1 • L2", transitColor: "#ea580c",
      waterCells: ["2_1", "3_1", "4_1", "5_1", "6_1", "6_2"],
      ring: { c0: 1, c1: 5, r0: 2, r1: 3, label: "M1" },
      arterials: [{ ew: [1, 6, 2] }, { ew: [3, 6, 3] }, { ns: [4, 0, 2] }, { ns: [3, 2, 4] }],
      districts: [
        { id: "circular_quay", col: 4, row: 2, code: "QUAY", isPrimary: true, shortLabel: "CIRCULAR QUAY", enName: "SYDNEY OPERA HOUSE • THE ROCKS", streets: { ew: "Alfred St / Quay", ns: "Macquarie Street", stop: "Circular Quay Sta." }, stationLabel: "CIRCULAR QUAY • T8/L2/FERRY", metroLines: ["T8", "L2", "M1"], water: { name: "SYDNEY HARBOUR", color: "#0284c7", bridgeName: "🌉 SYDNEY HARBOUR BRIDGE" } },
        { id: "darling", col: 3, row: 2, code: "DARL", shortLabel: "DARLING HARBOUR", enName: "BARANGAROO • DARLING HARBOUR", streets: { ew: "Sussex Street", ns: "George Street", stop: "Wynyard / Barangaroo" }, stationLabel: "BARANGAROO • METRO M1", metroLines: ["M1", "T1"], water: { name: "DARLING HARBOUR", color: "#0284c7", bridgeName: "🌉 PYRMONT BRIDGE" } },
        { id: "central_syd", col: 3, row: 3, code: "CENT", shortLabel: "CENTRAL STA", enName: "SYDNEY CENTRAL • SURRY HILLS", streets: { ew: "Eddy Ave", ns: "George Street", stop: "Central Station" }, stationLabel: "CENTRAL • T1/T4/T8/M1", metroLines: ["T8", "T1", "T4", "M1", "L2"], water: null },
        { id: "north_sydney", col: 4, row: 0, code: "N.SYD", shortLabel: "NORTH SYDNEY", enName: "NORTH SYDNEY • MILSONS POINT", streets: { ew: "Pacific Hwy", ns: "Miller Street", stop: "North Sydney Sta." }, stationLabel: "NORTH SYDNEY • T1/METRO", metroLines: ["T1", "M1"], water: { name: "SYDNEY HARBOUR", color: "#0284c7", bridgeName: "🌉 HARBOUR BRIDGE N." } },
        { id: "bondi", col: 6, row: 3, code: "BONDI", shortLabel: "BONDI BEACH", enName: "BONDI JUNCTION • TASMAN COAST", streets: { ew: "Campbell Parade", ns: "Oxford Street", stop: "Bondi Junction T4" }, stationLabel: "BONDI • T4 EASTERN SUBURBS", metroLines: ["T4"], water: { name: "TASMAN SEA", color: "#0284c7", bridgeName: "🌉 BONDI PROMENADE" } },
        { id: "parramatta", col: 1, row: 2, code: "PARR", shortLabel: "PARRAMATTA", enName: "PARRAMATTA • WESTERN SYDNEY", streets: { ew: "Church Street", ns: "Argyle Street", stop: "Parramatta T1" }, stationLabel: "PARRAMATTA • T1 WESTERN", metroLines: ["T1"], water: null },
        { id: "syd_airport", col: 3, row: 4, code: "SYD", isAirport: true, shortLabel: "SYDNEY INT'L SYD", enName: "SYDNEY KINGSFORD SMITH (SYD)", streets: { ew: "Airport Drive", ns: "M1 Southern Cross", stop: "International T8" }, stationLabel: "✈ SYDNEY INT'L (SYD) • FLIGHTS", expressBadge: "T8 AIRPORT", metroLines: ["T8"], water: { name: "BOTANY BAY", color: "#0284c7", bridgeName: "🌉 BOTANY BAY CAUSEWAY" } }
      ],
      metroLines: [
        { code: "T8", num: "T8", name: "SYDNEY TRAINS T8 AIRPORT LINE", color: "#16a34a", isExpress: true, districts: ["syd_airport", "central_syd", "circular_quay"] },
        { code: "M1", num: "M1", name: "SYDNEY METRO M1", color: "#0d9488", districts: ["north_sydney", "darling", "central_syd", "circular_quay"] },
        { code: "T1", num: "T1", name: "T1 NORTH SHORE & WESTERN", color: "#facc15", districts: ["parramatta", "darling", "central_syd", "north_sydney"] },
        { code: "T4", num: "T4", name: "T4 EASTERN SUBURBS (BONDI)", color: "#0284c7", districts: ["central_syd", "bondi"] },
        { code: "L2", num: "L2", name: "SYDNEY LIGHT RAIL L2", color: "#dc2626", districts: ["circular_quay", "central_syd"] }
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
      transitTitle: "🇺🇸 NYC MTA SUBWAY & AIRTRAIN", transitAgency: "A/C/E • 1/2/3 • 4/5/6 • 7 • AIRTRAIN JFK", transitColor: "#1d4ed8",
      waterCells: ["1_0", "1_1", "1_2", "1_3", "1_4", "4_1", "4_3"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "FDR / I-95" },
      arterials: [{ ns: [3, 0, 4] }, { ew: [2, 5, 2] }, { ew: [3, 6, 4] }],
      districts: [
        { id: "midtown", col: 3, row: 2, code: "MIDT", isPrimary: true, shortLabel: "MIDTOWN • ESB", enName: "EMPIRE STATE • GRAND CENTRAL", streets: { ew: "E 42nd Street", ns: "5th Avenue", stop: "Grand Central 42 St" }, stationLabel: "GRAND CENTRAL • 4/5/6/7", metroLines: ["456", "7", "AIR"], water: null },
        { id: "times_sq", col: 2, row: 2, code: "TSQ", shortLabel: "TIMES SQUARE", enName: "TIMES SQUARE • BROADWAY", streets: { ew: "W 42nd Street", ns: "Broadway / 7th Ave", stop: "Times Sq 42 St" }, stationLabel: "TIMES SQ 42 ST • 1/A/7", metroLines: ["1", "A", "7"], water: null },
        { id: "central_park", col: 3, row: 0, code: "PARK", shortLabel: "CENTRAL PARK", enName: "CENTRAL PARK • UPPER EAST/WEST", streets: { ew: "W 72nd Street", ns: "Central Park West", stop: "Columbus Cir / 59 St" }, stationLabel: "CENTRAL PARK • 1/A/4/5/6", metroLines: ["1", "A", "456"], water: null },
        { id: "wall_st", col: 3, row: 4, code: "WALL", shortLabel: "WALL ST • WTC", enName: "WALL STREET • ONE WTC • BATTERY", streets: { ew: "Wall Street", ns: "Broadway", stop: "Fulton St / WTC" }, stationLabel: "FULTON / WTC • A/1/4/5", metroLines: ["A", "1", "456"], water: { name: "NEW YORK HARBOR", color: "#0369a1", bridgeName: "🌉 BATTERY PROMENADE" } },
        { id: "brooklyn", col: 4, row: 4, code: "BKLYN", shortLabel: "BROOKLYN", enName: "DUMBO • BROOKLYN BRIDGE", streets: { ew: "Fulton Street", ns: "Flatbush Ave", stop: "Jay St-MetroTech" }, stationLabel: "BROOKLYN • A/F/4/5", metroLines: ["A", "F", "AIR"], water: { name: "EAST RIVER", color: "#0369a1", bridgeName: "🌉 BROOKLYN BRIDGE" } },
        { id: "queens", col: 5, row: 2, code: "QNS", shortLabel: "QUEENS • LIC", enName: "LONG ISLAND CITY • QUEENS", streets: { ew: "Queens Blvd", ns: "Jackson Ave", stop: "Court Sq 7 / E" }, stationLabel: "QUEENS • 7 / LIRR", metroLines: ["7", "F", "AIR"], water: null },
        { id: "jfk_airport", col: 6, row: 4, code: "JFK", isAirport: true, shortLabel: "JFK AIRPORT", enName: "JOHN F. KENNEDY INT'L (JFK)", streets: { ew: "Van Wyck Expy", ns: "JFK Access Rd", stop: "JFK AirTrain" }, stationLabel: "✈ NEW YORK JFK INT'L • FLIGHTS", expressBadge: "AIRTRAIN JFK", metroLines: ["AIR", "A"], water: null }
      ],
      metroLines: [
        { code: "AIR", num: "JFK", name: "AIRTRAIN JFK & LIRR EXPRESS", color: "#eab308", isExpress: true, districts: ["midtown", "queens", "brooklyn", "jfk_airport"] },
        { code: "A", num: "A", name: "MTA A TRAIN (8TH AVE–BKLYN–JFK)", color: "#1d4ed8", districts: ["central_park", "times_sq", "wall_st", "brooklyn", "jfk_airport"] },
        { code: "1", num: "1", name: "MTA 1 TRAIN (BROADWAY–7TH AVE)", color: "#dc2626", districts: ["central_park", "times_sq", "wall_st"] },
        { code: "456", num: "456", name: "MTA 4/5/6 LEXINGTON EXPRESS", color: "#15803d", districts: ["central_park", "midtown", "wall_st"] },
        { code: "7", num: "7", name: "MTA 7 FLUSHING LINE", color: "#9333ea", districts: ["times_sq", "midtown", "queens"] }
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
      transitTitle: "🇨🇦 TORONTO TTC & UP EXPRESS", transitAgency: "LINE 1 • LINE 2 • 504 KING • UP EXPRESS YYZ", transitColor: "#dc2626",
      waterCells: ["0_4", "1_4", "2_4", "4_4", "5_4", "6_4"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "HWY 401" },
      arterials: [{ ew: [0, 5, 1] }, { ew: [2, 5, 3] }, { ns: [3, 1, 4] }],
      districts: [
        { id: "union_to", col: 3, row: 3, code: "UNION", isPrimary: true, shortLabel: "UNION • CN TOWER", enName: "UNION STATION • CN TOWER", streets: { ew: "Front Street W", ns: "Bay Street", stop: "Union Station TTC" }, stationLabel: "UNION STATION • L1/UPX", metroLines: ["UPX", "L1", "504"], water: null },
        { id: "harbourfront", col: 3, row: 4, code: "LAKE", shortLabel: "HARBOURFRONT", enName: "LAKE ONTARIO • TORONTO ISLANDS", streets: { ew: "Queens Quay W", ns: "York Street", stop: "Harbourfront 509" }, stationLabel: "HARBOURFRONT • QUEENS QUAY", metroLines: ["504", "L1"], water: { name: "LAKE ONTARIO", color: "#0284c7", bridgeName: "🌉 GARDINER WATERFRONT" } },
        { id: "financial", col: 4, row: 3, code: "KING", shortLabel: "FINANCIAL DIST", enName: "KING & BAY • PATH", streets: { ew: "King Street W", ns: "Yonge Street", stop: "King Station L1" }, stationLabel: "KING / BAY • L1/504", metroLines: ["L1", "504"], water: null },
        { id: "bloor_yonge", col: 3, row: 1, code: "BLOOR", shortLabel: "BLOOR-YONGE", enName: "YORKVILLE • ROYAL ONTARIO MUSEUM", streets: { ew: "Bloor Street", ns: "Yonge Street", stop: "Bloor-Yonge L1/L2" }, stationLabel: "BLOOR-YONGE • L1/L2", metroLines: ["L1", "L2"], water: null },
        { id: "spadina", col: 2, row: 2, code: "SPAD", shortLabel: "SPADINA • UofT", enName: "KENSINGTON MARKET • CHINATOWN", streets: { ew: "Dundas St W", ns: "Spadina Ave", stop: "Spadina Sta. L1/L2" }, stationLabel: "SPADINA • L1/L2", metroLines: ["L1", "L2", "504"], water: null },
        { id: "distillery", col: 5, row: 3, code: "DIST", shortLabel: "DISTILLERY", enName: "DISTILLERY DISTRICT • EAST BAY", streets: { ew: "Mill Street", ns: "Parliament St", stop: "Distillery Loop" }, stationLabel: "DISTILLERY • 504 KING", metroLines: ["504"], water: null },
        { id: "yyz_airport", col: 0, row: 1, code: "YYZ", isAirport: true, shortLabel: "PEARSON YYZ", enName: "TORONTO PEARSON INT'L (YYZ)", streets: { ew: "Silver Dart Dr", ns: "Hwy 427 / 401", stop: "Pearson T1 UPX" }, stationLabel: "✈ TORONTO PEARSON (YYZ) • FLIGHTS", expressBadge: "UP EXPRESS", metroLines: ["UPX"], water: null }
      ],
      metroLines: [
        { code: "UPX", num: "UPX", name: "UP EXPRESS (UNION–PEARSON YYZ)", color: "#15803d", isExpress: true, districts: ["yyz_airport", "union_to"] },
        { code: "L1", num: "L1", name: "TTC LINE 1 YONGE–UNIVERSITY", color: "#facc15", districts: ["bloor_yonge", "spadina", "union_to", "financial", "harbourfront"] },
        { code: "L2", num: "L2", name: "TTC LINE 2 BLOOR–DANFORTH", color: "#16a34a", districts: ["spadina", "bloor_yonge"] },
        { code: "504", num: "504", name: "TTC 504 KING STREETCAR", color: "#dc2626", districts: ["spadina", "union_to", "financial", "distillery", "harbourfront"] }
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
      transitTitle: "🇫🇷 PARIS RATP MÉTRO & RER", transitAgency: "MÉTRO M1/M4/M6/M14 • RER A • RER B CDG", transitColor: "#1d4ed8",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "PÉRIPH" },
      arterials: [{ ew: [0, 5, 2] }, { ns: [3, 1, 3] }, { ew: [4, 6, 0] }],
      districts: [
        { id: "chatelet", col: 3, row: 2, code: "LOUVRE", isPrimary: true, shortLabel: "CHÂTELET • LOUVRE", enName: "LOUVRE • ÎLE DE LA CITÉ • NOTRE-DAME", streets: { ew: "Rue de Rivoli", ns: "Blvd de Sébastopol", stop: "Châtelet–Les Halles" }, stationLabel: "CHÂTELET • M1/M4/M14/RER", metroLines: ["M1", "M4", "M14", "RERA", "RERB"], water: { name: "LA SEINE", color: "#0369a1", bridgeName: "🌉 PONT NEUF" } },
        { id: "eiffel", col: 2, row: 3, code: "EIFFEL", shortLabel: "TOUR EIFFEL", enName: "TOUR EIFFEL • CHAMP DE MARS", streets: { ew: "Quai Branly", ns: "Av. de la Bourdonnais", stop: "Bir-Hakeim M6" }, stationLabel: "TOUR EIFFEL • MÉTRO M6", metroLines: ["M6", "RERB"], water: { name: "LA SEINE", color: "#0369a1", bridgeName: "🌉 PONT D'IÉNA" } },
        { id: "champs_elysees", col: 2, row: 2, code: "ARC", shortLabel: "CHAMPS-ÉLYSÉES", enName: "ARC DE TRIOMPHE • ÉTOILE", streets: { ew: "Av. Champs-Élysées", ns: "Av. Montaigne", stop: "Charles de Gaulle–Étoile" }, stationLabel: "ÉTOILE • M1/M6/RER A", metroLines: ["M1", "M6", "RERA"], water: null },
        { id: "montmartre", col: 3, row: 1, code: "SACRÉ", shortLabel: "MONTMARTRE", enName: "SACRÉ-CŒUR • PIGALLE", streets: { ew: "Blvd de Clichy", ns: "Rue des Abbesses", stop: "Abbesses / Pigalle" }, stationLabel: "MONTMARTRE • MÉTRO M4", metroLines: ["M4"], water: null },
        { id: "gare_du_nord", col: 4, row: 1, code: "NORD", shortLabel: "GARE DU NORD", enName: "GARE DU NORD • EUROSTAR • RER B", streets: { ew: "Rue de Dunkerque", ns: "Blvd Magenta", stop: "Gare du Nord RER B" }, stationLabel: "GARE DU NORD • M4/RER B", metroLines: ["RERB", "M4"], water: null },
        { id: "gare_de_lyon", col: 4, row: 3, code: "LYON", shortLabel: "GARE DE LYON", enName: "GARE DE LYON • BASTILLE • TGV", streets: { ew: "Rue de Lyon", ns: "Blvd Diderot", stop: "Gare de Lyon M1/M14" }, stationLabel: "GARE DE LYON • M1/M14/RER A", metroLines: ["M1", "M14", "RERA"], water: { name: "LA SEINE", color: "#0369a1", bridgeName: "🌉 PONT D'AUSTERLITZ" } },
        { id: "la_defense", col: 0, row: 2, code: "DÉF", shortLabel: "LA DÉFENSE", enName: "LA DÉFENSE • GRANDE ARCHE", streets: { ew: "Espl. La Défense", ns: "Cours Valmy", stop: "La Défense M1/RER A" }, stationLabel: "LA DÉFENSE • M1/RER A", metroLines: ["M1", "RERA"], water: null },
        { id: "cdg_airport", col: 6, row: 0, code: "CDG", isAirport: true, shortLabel: "PARIS CDG", enName: "PARIS CHARLES DE GAULLE (CDG)", streets: { ew: "Autoroute A1", ns: "Roissypôle CDG", stop: "Aéroport CDG 2" }, stationLabel: "✈ PARIS CDG • INT'L FLIGHTS", expressBadge: "RER B CDG", metroLines: ["RERB"], water: null }
      ],
      metroLines: [
        { code: "RERB", num: "RER B", name: "RER B (CDG–GARE DU NORD–CHÂTELET)", color: "#38bdf8", isExpress: true, districts: ["cdg_airport", "gare_du_nord", "chatelet", "eiffel"] },
        { code: "RERA", num: "RER A", name: "RER A (LA DÉFENSE–ÉTOILE–LYON)", color: "#dc2626", districts: ["la_defense", "champs_elysees", "chatelet", "gare_de_lyon"] },
        { code: "M1", num: "M1", name: "MÉTRO 1 (LA DÉFENSE–LOUVRE–LYON)", color: "#facc15", districts: ["la_defense", "champs_elysees", "chatelet", "gare_de_lyon"] },
        { code: "M4", num: "M4", name: "MÉTRO 4 (MONTMARTRE–CHÂTELET)", color: "#a855f7", districts: ["montmartre", "gare_du_nord", "chatelet"] },
        { code: "M6", num: "M6", name: "MÉTRO 6 (ÉTOILE–TOUR EIFFEL)", color: "#22c55e", districts: ["champs_elysees", "eiffel"] },
        { code: "M14", num: "M14", name: "MÉTRO 14 EXPRESS", color: "#7e22ce", districts: ["chatelet", "gare_de_lyon"] }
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
      transitTitle: "🇬🇧 LONDON UNDERGROUND & ELIZABETH", transitAgency: "ELIZABETH LHR • PICCADILLY • CIRCLE • JUBILEE", transitColor: "#7c3aed",
      waterCells: ["5_3"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "M4 / A40" },
      arterials: [{ ew: [0, 6, 2] }, { ns: [3, 1, 3] }, { ew: [3, 6, 3] }],
      districts: [
        { id: "westminster", col: 3, row: 2, code: "WESTM", isPrimary: true, shortLabel: "WESTMINSTER", enName: "BIG BEN • PARLIAMENT • WHITEHALL", streets: { ew: "Whitehall / Strand", ns: "Parliament St", stop: "Westminster Tube" }, stationLabel: "WESTMINSTER • JUBILEE/CIRCLE", metroLines: ["CIR", "JUB"], water: { name: "RIVER THAMES", color: "#0369a1", bridgeName: "🌉 WESTMINSTER BRIDGE" } },
        { id: "soho", col: 2, row: 2, code: "SOHO", shortLabel: "SOHO • OXFORD", enName: "PICCADILLY CIRCUS • OXFORD ST", streets: { ew: "Oxford Street", ns: "Regent Street", stop: "Piccadilly / Bond St" }, stationLabel: "BOND ST / SOHO • ELZ/PIC", metroLines: ["ELZ", "PIC", "CEN"], water: null },
        { id: "stpancras", col: 3, row: 1, code: "KGX", shortLabel: "KING'S CROSS", enName: "ST PANCRAS INT'L • EUROSTAR", streets: { ew: "Euston Road", ns: "Pancras Road", stop: "King's Cross St Pancras" }, stationLabel: "ST PANCRAS • PIC/CIR/NOR", metroLines: ["PIC", "CIR", "NOR"], water: null },
        { id: "city_lon", col: 4, row: 2, code: "CITY", shortLabel: "CITY • TOWER", enName: "TOWER BRIDGE • ST PAUL'S • BANK", streets: { ew: "Fleet St / Cheapside", ns: "Bishopsgate", stop: "Liverpool St / Bank" }, stationLabel: "CITY / LIVERPOOL ST • ELZ/CEN", metroLines: ["ELZ", "CIR", "CEN", "NOR"], water: { name: "RIVER THAMES", color: "#0369a1", bridgeName: "🌉 TOWER BRIDGE" } },
        { id: "southbank", col: 3, row: 3, code: "WATER", shortLabel: "SOUTH BANK", enName: "LONDON EYE • WATERLOO", streets: { ew: "York Road", ns: "Waterloo Road", stop: "Waterloo Tube" }, stationLabel: "WATERLOO • JUBILEE/NOR", metroLines: ["JUB", "NOR"], water: { name: "RIVER THAMES", color: "#0369a1", bridgeName: "🌉 WATERLOO BRIDGE" } },
        { id: "canary_wharf", col: 6, row: 3, code: "CWRF", shortLabel: "CANARY WHARF", enName: "CANARY WHARF • DOCKLANDS", streets: { ew: "North Colonnade", ns: "Cabot Square", stop: "Canary Wharf ELZ/JUB" }, stationLabel: "CANARY WHARF • ELZ/JUB", metroLines: ["ELZ", "JUB"], water: { name: "THAMES DOCKS", color: "#0369a1", bridgeName: "🌉 MILLENNIUM FOOTBRIDGE" } },
        { id: "lhr_airport", col: 0, row: 2, code: "LHR", isAirport: true, shortLabel: "HEATHROW LHR", enName: "LONDON HEATHROW INT'L (LHR)", streets: { ew: "M4 Spur Road", ns: "Bath Road", stop: "Heathrow T5" }, stationLabel: "✈ LONDON HEATHROW (LHR) • FLIGHTS", expressBadge: "ELIZABETH LHR", metroLines: ["ELZ", "PIC"], water: null }
      ],
      metroLines: [
        { code: "ELZ", num: "ELZ", name: "ELIZABETH LINE (HEATHROW–CITY–CANARY WHARF)", color: "#7c3aed", isExpress: true, districts: ["lhr_airport", "soho", "city_lon", "canary_wharf"] },
        { code: "PIC", num: "PIC", name: "PICCADILLY LINE (HEATHROW–SOHO–KGX)", color: "#1d4ed8", districts: ["lhr_airport", "soho", "stpancras"] },
        { code: "JUB", num: "JUB", name: "JUBILEE LINE (WESTMINSTER–CANARY WHARF)", color: "#64748b", districts: ["westminster", "southbank", "canary_wharf"] },
        { code: "CIR", num: "CIR", name: "CIRCLE LINE", color: "#facc15", districts: ["westminster", "stpancras", "city_lon"] },
        { code: "CEN", num: "CEN", name: "CENTRAL LINE", color: "#dc2626", districts: ["soho", "city_lon"] },
        { code: "NOR", num: "NOR", name: "NORTHERN LINE", color: "#0f172a", districts: ["stpancras", "city_lon", "southbank"] }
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
      transitTitle: "🇩🇪 MÜNCHEN MVV • U-BAHN & S-BAHN", transitAgency: "S8 FLUGHAFEN MUC • U3/U6 • MVG TRAM 19", transitColor: "#1d4ed8",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "MITTL. RING" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [2, 0, 3] }, { ew: [4, 6, 0] }],
      districts: [
        { id: "marienplatz", col: 3, row: 2, code: "MARIEN", isPrimary: true, shortLabel: "MARIENPLATZ", enName: "FRAUENKIRCHE • ALTSTADT", streets: { ew: "Kaufingerstraße", ns: "Dienerstraße", stop: "Marienplatz S/U" }, stationLabel: "MARIENPLATZ • U3/U6/S8", metroLines: ["S8", "U3", "U6", "T19"], water: null },
        { id: "muenchen_hbf", col: 2, row: 2, code: "HBF", shortLabel: "MÜNCHEN HBF", enName: "HAUPTBAHNHOF • STACHUS", streets: { ew: "Bayerstraße", ns: "Bahnhofplatz", stop: "München Hbf" }, stationLabel: "MÜNCHEN HBF • S1/S8/TRAM 19", metroLines: ["S8", "S1", "T19"], water: null },
        { id: "odeonsplatz", col: 4, row: 1, code: "ENGL", shortLabel: "ENGL. GARTEN", enName: "ODEONSPLATZ • ENGLISCHER GARTEN", streets: { ew: "Prinzregentenstr.", ns: "Ludwigstraße", stop: "Odeonsplatz U3/U6" }, stationLabel: "ODEONSPLATZ • U3/U6", metroLines: ["U3", "U6"], water: null },
        { id: "olympiapark", col: 2, row: 0, code: "OLYMP", shortLabel: "OLYMPIAPARK", enName: "OLYMPIAPARK • BMW WELT", streets: { ew: "Spiridon-Louis-Ring", ns: "Lerchenauer Str.", stop: "Olympiazentrum U3" }, stationLabel: "OLYMPIAPARK • U-BAHN U3", metroLines: ["U3", "S1"], water: null },
        { id: "theresienwiese", col: 2, row: 3, code: "WIESN", shortLabel: "THERESIENWIESE", enName: "OKTOBERFEST • BAVARIA STATUE", streets: { ew: "Bavariaring", ns: "Schwanthalerstr.", stop: "Theresienwiese U4/U5" }, stationLabel: "THERESIENWIESE • U4/U5", metroLines: ["U6", "T19"], water: null },
        { id: "ostbahnhof", col: 5, row: 2, code: "OST", shortLabel: "OSTBAHNHOF", enName: "HAIDHAUSEN • EAST OF ISAR", streets: { ew: "Rosenheimer Str.", ns: "Orleansplatz", stop: "Ostbahnhof S8" }, stationLabel: "OSTBAHNHOF • S8/TRAM 19", metroLines: ["S8", "T19"], water: null },
        { id: "muc_airport", col: 6, row: 0, code: "MUC", isAirport: true, shortLabel: "FLUGHAFEN MUC", enName: "MUNICH INT'L AIRPORT (MUC)", streets: { ew: "Nordallee MUC", ns: "Autobahn A92", stop: "Flughafen München S8" }, stationLabel: "✈ FLUGHAFEN MÜNCHEN (MUC) • FLÜGE", expressBadge: "S-BAHN S8 MUC", metroLines: ["S8", "S1"], water: null }
      ],
      metroLines: [
        { code: "S8", num: "S8", name: "S-BAHN S8 (HBF–MARIENPLATZ–MUC)", color: "#facc15", isExpress: true, districts: ["muenchen_hbf", "marienplatz", "ostbahnhof", "muc_airport"] },
        { code: "S1", num: "S1", name: "S-BAHN S1 (HBF–OLYMP–MUC)", color: "#38bdf8", isExpress: true, districts: ["muenchen_hbf", "olympiapark", "muc_airport"] },
        { code: "U3", num: "U3", name: "U-BAHN U3 (OLYMPIA–MARIENPLATZ)", color: "#f97316", districts: ["olympiapark", "odeonsplatz", "marienplatz"] },
        { code: "U6", num: "U6", name: "U-BAHN U6", color: "#1d4ed8", districts: ["odeonsplatz", "marienplatz", "theresienwiese"] },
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
      transitTitle: "🇩🇪 BERLIN BVG • U-BAHN & S-BAHN", transitAgency: "FEX BER • RINGBAHN S41 • U2 • U5 • S5", transitColor: "#eab308",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "S-RING" },
      arterials: [{ ew: [1, 5, 2] }, { ns: [3, 1, 3] }, { ew: [4, 6, 4] }],
      districts: [
        { id: "mitte", col: 3, row: 2, code: "MITTE", isPrimary: true, shortLabel: "BRANDENBURGER TOR", enName: "MITTE • UNTER DEN LINDEN", streets: { ew: "Unter den Linden", ns: "Friedrichstraße", stop: "Brandenburger Tor U5" }, stationLabel: "BRANDENBURGER TOR • U5", metroLines: ["U5", "S5"], water: null },
        { id: "berlin_hbf", col: 2, row: 1, code: "HBF", shortLabel: "BERLIN HBF", enName: "HAUPTBAHNHOF • TIERGARTEN", streets: { ew: "Invalidenstraße", ns: "Europaplatz", stop: "Berlin Hbf FEX/S5" }, stationLabel: "BERLIN HBF • FEX/S5/U5", metroLines: ["FEX", "U5", "S5"], water: { name: "SPREE", color: "#0d9488", bridgeName: "🌉 MOLTKEBRÜCKE" } },
        { id: "alexanderplatz", col: 4, row: 2, code: "ALEX", shortLabel: "ALEXANDERPLATZ", enName: "FERNSEHTURM TV TOWER • ALEX", streets: { ew: "Karl-Liebknecht-Str.", ns: "Alexanderstraße", stop: "Alexanderplatz U2/U5" }, stationLabel: "ALEXANDERPLATZ • U2/U5/FEX", metroLines: ["FEX", "U2", "U5", "S5"], water: null },
        { id: "kudamm", col: 1, row: 3, code: "ZOO", shortLabel: "KU'DAMM • ZOO", enName: "CHARLOTTENBURG • KURFÜRSTENDAMM", streets: { ew: "Kurfürstendamm", ns: "Tauentzienstraße", stop: "Zoologischer Garten" }, stationLabel: "ZOO / KU'DAMM • U2/S5/S41", metroLines: ["U2", "S5", "S41"], water: null },
        { id: "potsdamer", col: 3, row: 3, code: "POTSD", shortLabel: "POTSDAMER PL.", enName: "POTSDAMER PLATZ • KULTURFORUM", streets: { ew: "Leipziger Straße", ns: "Potsdamer Platz", stop: "Potsdamer Platz U2" }, stationLabel: "POTSDAMER PLATZ • U2", metroLines: ["U2"], water: null },
        { id: "kreuzberg", col: 5, row: 3, code: "KREUZ", shortLabel: "KREUZBERG", enName: "OBERBAUMBRÜCKE • EAST SIDE GALLERY", streets: { ew: "Skalitzer Straße", ns: "Warschauer Straße", stop: "Warschauer Str. S41" }, stationLabel: "KREUZBERG • S41/U1", metroLines: ["S41", "FEX"], water: { name: "SPREE", color: "#0d9488", bridgeName: "🌉 OBERBAUMBRÜCKE" } },
        { id: "ber_airport", col: 6, row: 4, code: "BER", isAirport: true, shortLabel: "FLUGHAFEN BER", enName: "BERLIN BRANDENBURG INT'L (BER)", streets: { ew: "Willy-Brandt-Platz", ns: "Autobahn A113", stop: "Flughafen BER FEX" }, stationLabel: "✈ FLUGHAFEN BERLIN (BER) • FLÜGE", expressBadge: "FEX BER", metroLines: ["FEX"], water: null }
      ],
      metroLines: [
        { code: "FEX", num: "FEX", name: "FLUGHAFEN-EXPRESS FEX (HBF–ALEX–BER)", color: "#dc2626", isExpress: true, districts: ["berlin_hbf", "alexanderplatz", "kreuzberg", "ber_airport"] },
        { code: "S41", num: "RING", name: "S-BAHN RINGBAHN S41/S42", color: "#a16207", districts: ["kudamm", "berlin_hbf", "kreuzberg"] },
        { code: "U2", num: "U2", name: "U-BAHN U2 (ZOO–POTSDAMER–ALEX)", color: "#ea580c", districts: ["kudamm", "potsdamer", "alexanderplatz"] },
        { code: "U5", num: "U5", name: "U-BAHN U5 (HBF–BRANDENBURGER–ALEX)", color: "#7c2d12", districts: ["berlin_hbf", "mitte", "alexanderplatz"] },
        { code: "S5", num: "S5", name: "STADTBAHN S5", color: "#f97316", districts: ["kudamm", "berlin_hbf", "mitte", "alexanderplatz"] }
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
      transitTitle: "🇦🇹 WIENER LINIEN • U-BAHN & CAT", transitAgency: "CAT FLUGHAFEN VIE • U1/U3/U4 • RING TRAM 1", transitColor: "#dc2626",
      waterCells: ["4_0", "5_2"],
      ring: { c0: 2, c1: 4, r0: 1, r1: 3, label: "RINGSTRASSE" },
      arterials: [{ ew: [1, 5, 2] }, { ns: [3, 1, 3] }, { ew: [3, 6, 4] }],
      districts: [
        { id: "stephansplatz", col: 3, row: 2, code: "DOM", isPrimary: true, shortLabel: "STEPHANSPLATZ", enName: "STEPHANSDOM • INNERE STADT", streets: { ew: "Ringstraße", ns: "Kärntner Straße", stop: "Stephansplatz U1/U3" }, stationLabel: "STEPHANSPLATZ • U1/U3", metroLines: ["U1", "U3", "TR1"], water: null },
        { id: "wien_hbf", col: 3, row: 3, code: "HBF", shortLabel: "WIEN HBF", enName: "HAUPTBAHNHOF • BELVEDERE", streets: { ew: "Wiedner Gürtel", ns: "Favoritenstraße", stop: "Wien Hbf U1/Railjet" }, stationLabel: "WIEN HBF • U1/CAT", metroLines: ["U1", "CAT"], water: null },
        { id: "prater", col: 4, row: 1, code: "PRAT", shortLabel: "PRATER • WIEN MITTE", enName: "RIESENRAD • DONAUKANAL", streets: { ew: "Praterstraße", ns: "Ausstellungsstr.", stop: "Praterstern / Wien Mitte" }, stationLabel: "PRATER / MITTE • U1/CAT", metroLines: ["CAT", "U1", "TR1"], water: { name: "DONAUKANAL", color: "#0284c7", bridgeName: "🌉 SCHWEDENBRÜCKE" } },
        { id: "schoenbrunn", col: 1, row: 3, code: "SCHÖN", shortLabel: "SCHÖNBRUNN", enName: "SCHLOSS SCHÖNBRUNN PALACE", streets: { ew: "Schönbrunner Str.", ns: "Grünbergstraße", stop: "Schönbrunn U4" }, stationLabel: "SCHÖNBRUNN • U-BAHN U4", metroLines: ["U4"], water: null },
        { id: "westbahnhof", col: 2, row: 2, code: "WEST", shortLabel: "MUSEUMSQUARTIER", enName: "WESTBAHNHOF • MARIAHILF", streets: { ew: "Mariahilfer Str.", ns: "Neubaugürtel", stop: "Westbahnhof U3" }, stationLabel: "WESTBAHNHOF • U3/U4", metroLines: ["U3", "U4", "TR1"], water: null },
        { id: "donaucity", col: 5, row: 1, code: "DONAU", shortLabel: "DONAUCITY • UNO", enName: "DONAUINSEL • UNO CITY", streets: { ew: "Wagramer Straße", ns: "Donau-City-Str.", stop: "Kaisermühlen U1" }, stationLabel: "DONAUCITY • U-BAHN U1", metroLines: ["U1"], water: { name: "DONAU (DANUBE)", color: "#0284c7", bridgeName: "🌉 REICHSBRÜCKE" } },
        { id: "vie_airport", col: 6, row: 4, code: "VIE", isAirport: true, shortLabel: "FLUGHAFEN VIE", enName: "VIENNA INT'L AIRPORT (VIE)", streets: { ew: "Flughafenstraße", ns: "Ostautobahn A4", stop: "Flughafen Wien CAT" }, stationLabel: "✈ FLUGHAFEN WIEN (VIE) • FLÜGE", expressBadge: "CAT AIRPORT", metroLines: ["CAT"], water: null }
      ],
      metroLines: [
        { code: "CAT", num: "CAT", name: "CITY AIRPORT TRAIN (WIEN–VIE)", color: "#16a34a", isExpress: true, districts: ["prater", "wien_hbf", "vie_airport"] },
        { code: "U1", num: "U1", name: "U-BAHN U1 (DONAUCITY–DOM–HBF)", color: "#dc2626", districts: ["donaucity", "prater", "stephansplatz", "wien_hbf"] },
        { code: "U3", num: "U3", name: "U-BAHN U3 (WESTBHF–STEPHANSPLATZ)", color: "#f97316", districts: ["westbahnhof", "stephansplatz"] },
        { code: "U4", num: "U4", name: "U-BAHN U4 (SCHÖNBRUNN–WEST)", color: "#15803d", districts: ["schoenbrunn", "westbahnhof"] },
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
        { code: "MA", num: "M A", name: "METRO A (VATICAN–PANTHEON–TERMINI)", color: "#f97316", districts: ["vatican", "pantheon", "termini"] },
        { code: "MB", num: "M B", name: "METRO B (TERMINI–COLOSSEO–EUR)", color: "#1d4ed8", districts: ["termini", "colosseo", "eur"] },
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
      transitTitle: "🇮🇹 MILANO ATM METRO & MXP", transitAgency: "MALPENSA EXP • M1 RED • M2 GREEN • M3 YELLOW", transitColor: "#dc2626",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "TANGENZIALE" },
      arterials: [{ ew: [1, 4, 2] }, { ns: [3, 1, 3] }, { ew: [0, 3, 0] }],
      districts: [
        { id: "duomo", col: 3, row: 2, code: "DUOMO", isPrimary: true, shortLabel: "DUOMO • GALLERIA", enName: "DUOMO DI MILANO • LA SCALA", streets: { ew: "Corso Vittorio Em.", ns: "Via Torino", stop: "Duomo M1/M3" }, stationLabel: "DUOMO • M1/M3/TRAM 1", metroLines: ["M1", "M3"], water: null },
        { id: "centrale", col: 4, row: 1, code: "CENTR", shortLabel: "MILANO CENTRALE", enName: "MILANO CENTRALE • FRECCIAROSSA", streets: { ew: "Piazza Duca d'Aosta", ns: "Via Vittor Pisani", stop: "Centrale FS M2/M3" }, stationLabel: "MILANO CENTRALE • MXP/M2/M3", metroLines: ["MXP", "M2", "M3"], water: null },
        { id: "castello", col: 2, row: 2, code: "CAST", shortLabel: "CASTELLO • CADORNA", enName: "CASTELLO SFORZESCO • PARCO SEMPIONE", streets: { ew: "Foro Buonaparte", ns: "Via Dante", stop: "Cadorna FN M1/M2" }, stationLabel: "CADORNA • MXP/M1/M2", metroLines: ["MXP", "M1", "M2"], water: null },
        { id: "porta_nuova", col: 3, row: 1, code: "GARIB", shortLabel: "PORTA NUOVA", enName: "BOSCO VERTICALE • GARIBALDI", streets: { ew: "Corso Como", ns: "Via Melchiorre Gioia", stop: "Garibaldi FS M2/M5" }, stationLabel: "GARIBALDI • MXP/M2", metroLines: ["MXP", "M2"], water: null },
        { id: "navigli", col: 2, row: 3, code: "NAVIG", shortLabel: "NAVIGLI CANALS", enName: "NAVIGLIO GRANDE • DARSENA", streets: { ew: "Alzaia Naviglio Gr.", ns: "Corso Porta Ticinese", stop: "Porta Genova M2" }, stationLabel: "NAVIGLI • METRO M2", metroLines: ["M2"], water: { name: "NAVIGLI CANALS", color: "#0d9488", bridgeName: "🌉 PONTE DI FERRO" } },
        { id: "san_siro", col: 1, row: 2, code: "SIRO", shortLabel: "SAN SIRO", enName: "STADIO SAN SIRO • LOTTO", streets: { ew: "Via Federico Tesio", ns: "Piazzale Lotto", stop: "San Siro Stadio M5" }, stationLabel: "SAN SIRO • M1/M5", metroLines: ["M1"], water: null },
        { id: "mxp_airport", col: 0, row: 0, code: "MXP", isAirport: true, shortLabel: "MALPENSA MXP", enName: "MILAN MALPENSA INT'L (MXP)", streets: { ew: "SS336 Malpensa", ns: "Terminal 1 MXP", stop: "Malpensa T1 Express" }, stationLabel: "✈ MILANO MALPENSA (MXP) • VOLI", expressBadge: "MALPENSA EXP", metroLines: ["MXP"], water: null }
      ],
      metroLines: [
        { code: "MXP", num: "MXP", name: "MALPENSA EXPRESS (CENTRALE–CADORNA–MXP)", color: "#b91c1c", isExpress: true, districts: ["centrale", "porta_nuova", "castello", "mxp_airport"] },
        { code: "M1", num: "M1", name: "METRO M1 ROSSA (DUOMO–CASTELLO–SIRO)", color: "#dc2626", districts: ["san_siro", "castello", "duomo"] },
        { code: "M2", num: "M2", name: "METRO M2 VERDE (CENTRALE–NAVIGLI)", color: "#16a34a", districts: ["centrale", "porta_nuova", "castello", "navigli"] },
        { code: "M3", num: "M3", name: "METRO M3 GIALLA (CENTRALE–DUOMO)", color: "#facc15", districts: ["centrale", "duomo"] }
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
      transitTitle: "🇪🇸 METRO DE MADRID", transitAgency: "L8 BARAJAS MAD • L1 • L2 • L6 CIRCULAR • L10", transitColor: "#1d4ed8",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "M-30 RING" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [3, 0, 3] }, { ew: [3, 6, 1] }],
      districts: [
        { id: "sol", col: 3, row: 2, code: "SOL", isPrimary: true, shortLabel: "PUERTA DEL SOL", enName: "GRAN VÍA • PLAZA MAYOR", streets: { ew: "Gran Vía", ns: "Calle de Alcalá", stop: "Sol / Gran Vía" }, stationLabel: "SOL • L1/L2/L3", metroLines: ["L1", "L2"], water: null },
        { id: "atocha", col: 4, row: 3, code: "ATOCH", shortLabel: "ATOCHA AVE", enName: "MADRID ATOCHA • PRADO SOUTH", streets: { ew: "Paseo del Prado", ns: "Ronda de Atocha", stop: "Estación del Arte / Atocha" }, stationLabel: "ATOCHA AVE • L1", metroLines: ["L1"], water: null },
        { id: "retiro", col: 4, row: 2, code: "RETIR", shortLabel: "RETIRO • PRADO", enName: "PARQUE DEL RETIRO • PUERTA ALCALÁ", streets: { ew: "Calle de Alcalá", ns: "Paseo del Prado", stop: "Retiro L2" }, stationLabel: "RETIRO • METRO L2", metroLines: ["L2"], water: null },
        { id: "palacio", col: 2, row: 2, code: "PALAC", shortLabel: "PALACIO REAL", enName: "ROYAL PALACE • ÓPERA", streets: { ew: "Calle Mayor", ns: "Calle de Bailén", stop: "Ópera L2/L5" }, stationLabel: "PALACIO REAL • L2/L6", metroLines: ["L2", "L6"], water: null },
        { id: "chamartin", col: 3, row: 0, code: "BERN", shortLabel: "CHAMARTÍN", enName: "SANTIAGO BERNABÉU • CASTELLANA", streets: { ew: "Concha Espina", ns: "Paseo Castellana", stop: "Nuevos Ministerios L8/L10" }, stationLabel: "CHAMARTÍN • L8/L10", metroLines: ["L8", "L10", "L6"], water: null },
        { id: "salamanca", col: 5, row: 2, code: "SALAM", shortLabel: "SALAMANCA", enName: "BARRIO DE SALAMANCA • GOYA", streets: { ew: "Calle de Goya", ns: "Calle de Serrano", stop: "Goya / Avenida América" }, stationLabel: "SALAMANCA • L2/L6", metroLines: ["L2", "L6"], water: null },
        { id: "mad_airport", col: 6, row: 1, code: "MAD", isAirport: true, shortLabel: "BARAJAS MAD", enName: "MADRID BARAJAS INT'L (MAD • T4)", streets: { ew: "Autovía M-11", ns: "Terminal T4 MAD", stop: "Aeropuerto T4 L8" }, stationLabel: "✈ MADRID BARAJAS (MAD) • VUELOS", expressBadge: "METRO L8 MAD", metroLines: ["L8"], water: null }
      ],
      metroLines: [
        { code: "L8", num: "L8", name: "METRO L8 (CHAMARTÍN–BARAJAS MAD)", color: "#ec4899", isExpress: true, districts: ["chamartin", "mad_airport"] },
        { code: "L1", num: "L1", name: "METRO L1 (CHAMARTÍN–SOL–ATOCHA)", color: "#38bdf8", districts: ["chamartin", "sol", "atocha"] },
        { code: "L2", num: "L2", name: "METRO L2 (PALACIO–SOL–RETIRO–SALAMANCA)", color: "#dc2626", districts: ["palacio", "sol", "retiro", "salamanca"] },
        { code: "L6", num: "L6", name: "METRO L6 CIRCULAR", color: "#64748b", districts: ["palacio", "chamartin", "salamanca"] },
        { code: "L10", num: "L10", name: "METRO L10 CASTELLANA", color: "#1d4ed8", districts: ["chamartin", "sol"] }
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
      transitTitle: "🇪🇸 BARCELONA TMB METRO", transitAgency: "L9 SUD BCN • L1 RED • L2 PURPLE • L3 GREEN • L5", transitColor: "#dc2626",
      waterCells: ["5_3", "6_2", "6_3", "4_4", "5_4", "6_4"],
      ring: { c0: 1, c1: 4, r0: 1, r1: 3, label: "B-10 RONDA" },
      arterials: [{ ew: [2, 4, 2] }, { ew: [0, 4, 3] }, { ns: [3, 1, 3] }],
      districts: [
        { id: "catalunya", col: 3, row: 2, code: "CATAL", isPrimary: true, shortLabel: "PL. CATALUNYA", enName: "LAS RAMBLAS • EIXAMPLE • GÒTIC", streets: { ew: "Gran Via / Diagonal", ns: "Passeig de Gràcia", stop: "Plaça Catalunya L1/L3" }, stationLabel: "PLAÇA CATALUNYA • L1/L3", metroLines: ["L1", "L2", "L3"], water: null },
        { id: "sagrada", col: 4, row: 1, code: "SAGRA", shortLabel: "SAGRADA FAMÍLIA", enName: "GAUDÍ SAGRADA FAMÍLIA • EIXAMPLE", streets: { ew: "Carrer de Mallorca", ns: "Av. Gaudí", stop: "Sagrada Família L2/L5" }, stationLabel: "SAGRADA FAMÍLIA • L2/L5", metroLines: ["L2", "L5"], water: null },
        { id: "barceloneta", col: 4, row: 3, code: "PORT", shortLabel: "BARCELONETA", enName: "PORT VELL • MEDITERRANEAN BEACH", streets: { ew: "Passeig Marítim", ns: "Passeig Joan de Borbó", stop: "Barceloneta L4" }, stationLabel: "BARCELONETA • MED COAST", metroLines: ["L3"], water: { name: "MEDITERRANEAN SEA", color: "#0284c7", bridgeName: "🌉 PORT VELL BRIDGE" } },
        { id: "sants", col: 2, row: 2, code: "SANTS", shortLabel: "BARCELONA SANTS", enName: "SANTS ESTACIÓ • AVE HIGH-SPEED", streets: { ew: "Av. Roma", ns: "Carrer Tarragona", stop: "Sants Estació L3/L5" }, stationLabel: "SANTS AVE • L3/L5/L9S", metroLines: ["L3", "L5", "L9S"], water: null },
        { id: "montjuic", col: 2, row: 3, code: "MONTJ", shortLabel: "MONTJUÏC", enName: "PLAÇA ESPANYA • MAGIC FOUNTAIN", streets: { ew: "Av. Paral·lel", ns: "Av. Reina Maria Cr.", stop: "Espanya L1/L3" }, stationLabel: "PLAÇA ESPANYA • L1/L3", metroLines: ["L1", "L3", "L9S"], water: null },
        { id: "gracia", col: 3, row: 1, code: "GÜELL", shortLabel: "PARK GÜELL", enName: "GRÀCIA • PARK GÜELL HILLS", streets: { ew: "Travessera de Dalt", ns: "Carrer Gran de Gràcia", stop: "Lesseps / Fontana L3" }, stationLabel: "GRÀCIA • METRO L3", metroLines: ["L3"], water: null },
        { id: "bcn_airport", col: 0, row: 4, code: "BCN", isAirport: true, shortLabel: "EL PRAT BCN", enName: "BARCELONA EL PRAT INT'L (BCN)", streets: { ew: "Autovia C-31", ns: "Terminal T1 BCN", stop: "Aeroport T1 L9 Sud" }, stationLabel: "✈ BARCELONA EL PRAT (BCN) • VUELOS", expressBadge: "METRO L9 BCN", metroLines: ["L9S"], water: { name: "MEDITERRANEAN SEA", color: "#0284c7", bridgeName: "🌉 EL PRAT COAST" } }
      ],
      metroLines: [
        { code: "L9S", num: "L9S", name: "METRO L9 SUD (BCN AIRPORT–SANTS)", color: "#f97316", isExpress: true, districts: ["bcn_airport", "montjuic", "sants"] },
        { code: "L1", num: "L1", name: "METRO L1 RED", color: "#dc2626", districts: ["montjuic", "catalunya"] },
        { code: "L2", num: "L2", name: "METRO L2 PURPLE", color: "#9333ea", districts: ["catalunya", "sagrada"] },
        { code: "L3", num: "L3", name: "METRO L3 GREEN (GRÀCIA–RAMBLAS–SANTS)", color: "#16a34a", districts: ["gracia", "catalunya", "barceloneta", "montjuic", "sants"] },
        { code: "L5", num: "L5", name: "METRO L5 BLUE (SANTS–SAGRADA)", color: "#1d4ed8", districts: ["sants", "sagrada"] }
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
      transitTitle: "🇳🇱 AMSTERDAM GVB METRO & NS", transitAgency: "NS SCHIPHOL AMS • M52 NOORD/ZUID • TRAM 2", transitColor: "#1d4ed8",
      waterCells: ["0_0", "1_0", "2_0", "4_0", "5_0", "6_0"],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "RING A10" },
      arterials: [{ ns: [3, 0, 4] }, { ew: [2, 4, 2] }, { ew: [0, 3, 4] }],
      districts: [
        { id: "centraal", col: 3, row: 1, code: "AMS C", isPrimary: true, shortLabel: "CENTRAAL", enName: "AMSTERDAM CENTRAAL • IJ HARBOUR", streets: { ew: "Prins Hendrikkade", ns: "Damrak", stop: "Amsterdam Centraal" }, stationLabel: "CENTRAAL • NS/M52/TRAM 2", metroLines: ["NS", "M52", "M51", "T2"], water: { name: "HET IJ WATERFRONT", color: "#0369a1", bridgeName: "🌉 IJ FERRY PIER" } },
        { id: "dam", col: 3, row: 2, code: "DAM", shortLabel: "DAM • GRACHTEN", enName: "DAM SQUARE • HERENGRACHT CANALS", streets: { ew: "Herengracht", ns: "Rokin", stop: "Rokin M52" }, stationLabel: "DAM / ROKIN • M52/TRAM 2", metroLines: ["M52", "T2"], water: { name: "GRACHTENGORDEL", color: "#0369a1", bridgeName: "🌉 MAGERE BRUG" } },
        { id: "jordaan", col: 2, row: 2, code: "JORD", shortLabel: "JORDAAN", enName: "ANNE FRANK HOUSE • PRINSENGRACHT", streets: { ew: "Rozengracht", ns: "Prinsengracht", stop: "Westermarkt Tram 13" }, stationLabel: "JORDAAN • CANAL TRAM", metroLines: ["T2", "M51"], water: { name: "PRINSENGRACHT", color: "#0369a1", bridgeName: "🌉 LELIEGRACHT BRIDGE" } },
        { id: "museumplein", col: 3, row: 3, code: "MUSEU", shortLabel: "MUSEUMPLEIN", enName: "RIJKSMUSEUM • VAN GOGH MUSEUM", streets: { ew: "Stadhouderskade", ns: "Vijzelgracht", stop: "Vijzelgracht M52" }, stationLabel: "MUSEUMPLEIN • M52/TRAM 2", metroLines: ["M52", "T2"], water: null },
        { id: "noord", col: 3, row: 0, code: "NOORD", shortLabel: "AMSTERDAM NOORD", enName: "A'DAM LOOKOUT • NDSM WHARF", streets: { ew: "IJplein", ns: "Johan van Hasseltweg", stop: "Noorderpark M52" }, stationLabel: "NOORD • M52 / IJ FERRY", metroLines: ["M52"], water: { name: "HET IJ", color: "#0369a1", bridgeName: "🌉 IJ FREE FERRY" } },
        { id: "zuidas", col: 3, row: 4, code: "ZUID", shortLabel: "ZUIDAS", enName: "AMSTERDAM ZUID • WTC", streets: { ew: "Strawinskylaan", ns: "Parnassusweg", stop: "Amsterdam Zuid NS/M52" }, stationLabel: "ZUIDAS • NS/M52/M51", metroLines: ["NS", "M52", "M51"], water: null },
        { id: "ams_airport", col: 0, row: 4, code: "AMS", isAirport: true, shortLabel: "SCHIPHOL AMS", enName: "AMSTERDAM SCHIPHOL INT'L (AMS)", streets: { ew: "Ceintuurbaan", ns: "A4 Schiphol", stop: "Schiphol Airport NS" }, stationLabel: "✈ AMSTERDAM SCHIPHOL (AMS) • FLIGHTS", expressBadge: "NS SCHIPHOL", metroLines: ["NS"], water: null }
      ],
      metroLines: [
        { code: "NS", num: "NS", name: "NS INTERCITY (CENTRAAL–ZUID–SCHIPHOL AMS)", color: "#facc15", isExpress: true, districts: ["centraal", "zuidas", "ams_airport"] },
        { code: "M52", num: "M52", name: "NOORD/ZUIDLIJN M52", color: "#0284c7", districts: ["noord", "centraal", "dam", "museumplein", "zuidas"] },
        { code: "M51", num: "M51", name: "RINGLIJN M51", color: "#f97316", districts: ["centraal", "jordaan", "zuidas"] },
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
      transitTitle: "🇧🇪 BRUSSELS STIB/MIVB & SNCB", transitAgency: "SNCB AIRPORT BRU • M1 • M2 PENTAGON • M6", transitColor: "#eab308",
      waterCells: [],
      ring: { c0: 1, c1: 5, r0: 1, r1: 3, label: "RING R0" },
      arterials: [{ ew: [2, 5, 2] }, { ns: [3, 1, 3] }, { ew: [3, 6, 0] }],
      districts: [
        { id: "grand_place", col: 3, row: 2, code: "CENTR", isPrimary: true, shortLabel: "GRAND-PLACE", enName: "GRAND-PLACE • BRUXELLES-CENTRAL", streets: { ew: "Rue du Marché", ns: "Blvd Anspach", stop: "Gare Centrale M1/M5" }, stationLabel: "BRUXELLES-CENTRAL • M1/AIR", metroLines: ["AIR", "M1", "M2"], water: null },
        { id: "midi", col: 2, row: 3, code: "MIDI", shortLabel: "BRUXELLES-MIDI", enName: "MIDI / ZUID • EUROSTAR • THALYS", streets: { ew: "Av. Fonsny", ns: "Rue de France", stop: "Gare du Midi M2/M6" }, stationLabel: "BRUXELLES-MIDI • M2/M6/AIR", metroLines: ["AIR", "M2", "M6"], water: null },
        { id: "eu_quarter", col: 4, row: 2, code: "EU", shortLabel: "EU QUARTER", enName: "SCHUMAN • EUROPEAN PARLIAMENT", streets: { ew: "Rue de la Loi", ns: "Rond-Point Schuman", stop: "Schuman M1/M5" }, stationLabel: "SCHUMAN EU • M1/AIR", metroLines: ["M1", "AIR"], water: null },
        { id: "atomium", col: 2, row: 0, code: "ATOM", shortLabel: "ATOMIUM • HEYSEL", enName: "ATOMIUM • MINI-EUROPE (NW)", streets: { ew: "Blvd du Centenaire", ns: "Av. de Madrid", stop: "Heysel / Heizel M6" }, stationLabel: "ATOMIUM • METRO M6", metroLines: ["M6"], water: null },
        { id: "louise", col: 3, row: 3, code: "LOUIS", shortLabel: "LOUISE • SABLON", enName: "AVENUE LOUISE • PALAIS DE JUSTICE", streets: { ew: "Av. de la Toison d'Or", ns: "Av. Louise", stop: "Louise M2/M6/T92" }, stationLabel: "LOUISE • M2/TRAM 92", metroLines: ["M2", "T92"], water: null },
        { id: "nord", col: 3, row: 1, code: "NORD", shortLabel: "GARE DU NORD", enName: "BRUXELLES-NORD • ROGIER", streets: { ew: "Blvd du Jardin Bot.", ns: "Rue du Progrès", stop: "Gare du Nord / Rogier" }, stationLabel: "GARE DU NORD • M2/AIR", metroLines: ["AIR", "M2", "T92"], water: null },
        { id: "bru_airport", col: 6, row: 0, code: "BRU", isAirport: true, shortLabel: "BRUSSELS BRU", enName: "BRUSSELS INT'L AIRPORT (BRU • ZAVENTEM)", streets: { ew: "Leopoldlaan", ns: "A201 Zaventem", stop: "Brussels Airport SNCB" }, stationLabel: "✈ BRUSSELS AIRPORT (BRU) • FLIGHTS", expressBadge: "SNCB AIR BRU", metroLines: ["AIR"], water: null }
      ],
      metroLines: [
        { code: "AIR", num: "AIR", name: "SNCB AIRPORT EXPRESS (MIDI–CENTRAL–NORD–BRU)", color: "#1d4ed8", isExpress: true, districts: ["midi", "grand_place", "nord", "eu_quarter", "bru_airport"] },
        { code: "M1", num: "M1", name: "METRO M1 (CENTRAL–EU SCHUMAN)", color: "#7c3aed", districts: ["grand_place", "eu_quarter"] },
        { code: "M2", num: "M2", name: "METRO M2 PENTAGON RING", color: "#f97316", districts: ["midi", "louise", "grand_place", "nord"] },
        { code: "M6", num: "M6", name: "METRO M6 (MIDI–ATOMIUM)", color: "#0284c7", districts: ["midi", "atomium"] },
        { code: "T92", num: "92", name: "STIB TRAM 92", color: "#eab308", districts: ["louise", "nord"] }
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
      transitTitle: "🇸🇪 STOCKHOLM SL TUNNELBANA & ARLANDA", transitAgency: "ARLANDA EXP • RED • GREEN • BLUE • SPÅRVÄG 7", transitColor: "#0284c7",
      waterCells: ["0_2", "1_2", "6_1", "6_2", "6_3"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "E4" },
      arterials: [{ ns: [3, 0, 3] }, { ew: [2, 5, 2] }, { ew: [3, 5, 1] }],
      districts: [
        { id: "gamla_stan", col: 3, row: 2, code: "GAMLA", isPrimary: true, shortLabel: "GAMLA STAN", enName: "OLD TOWN ISLAND • ROYAL PALACE", streets: { ew: "Västerlånggatan", ns: "Skeppsbron", stop: "Gamla Stan T-Bana" }, stationLabel: "GAMLA STAN • T-RED/GREEN", metroLines: ["T_RED", "T_GRN"], water: { name: "RIDDARFJÄRDEN", color: "#0369a1", bridgeName: "🌉 CENTRALBRON" } },
        { id: "t_centralen", col: 3, row: 1, code: "CENTR", shortLabel: "T-CENTRALEN", enName: "STOCKHOLM C • NORRMALM • SERGELS", streets: { ew: "Klarabergsgatan", ns: "Drottninggatan", stop: "T-Centralen / Arlanda Exp" }, stationLabel: "T-CENTRALEN • ARN/T-BANA", metroLines: ["ARN", "T_RED", "T_GRN", "T_BLU", "SP7"], water: null },
        { id: "kungsholmen", col: 2, row: 2, code: "STADS", shortLabel: "KUNGSHOLMEN", enName: "STADSHUSET CITY HALL • THREE CROWNS", streets: { ew: "Hantverkargatan", ns: "Norr Mälarstrand", stop: "Rådhuset T-Blue" }, stationLabel: "STADSHUSET • T-BLUE", metroLines: ["T_BLU"], water: { name: "LAKE MÄLAREN", color: "#0369a1", bridgeName: "🌉 STADSHUSBRON" } },
        { id: "sodermalm", col: 3, row: 3, code: "SÖDER", shortLabel: "SÖDERMALM", enName: "SLUSSEN • SÖDERMALM ISLAND", streets: { ew: "Hornsgatan", ns: "Götgatan", stop: "Slussen / Medborgarpl." }, stationLabel: "SÖDERMALM • T-RED/GREEN", metroLines: ["T_RED", "T_GRN"], water: { name: "SALTSJÖN", color: "#0369a1", bridgeName: "🌉 SLUSSEN BRIDGE" } },
        { id: "ostermalm", col: 4, row: 1, code: "ÖSTER", shortLabel: "ÖSTERMALM", enName: "STRANDVÄGEN • NYBROPLAN", streets: { ew: "Strandvägen", ns: "Birger Jarlsgatan", stop: "Östermalmstorg" }, stationLabel: "ÖSTERMALM • T-RED/SP7", metroLines: ["T_RED", "SP7"], water: { name: "NYBROVIKEN", color: "#0369a1", bridgeName: "🌉 DJURGÅRDSBRON" } },
        { id: "djurgarden", col: 5, row: 2, code: "DJURG", shortLabel: "DJURGÅRDEN", enName: "VASA MUSEUM • ROYAL ISLAND", streets: { ew: "Djurgårdsvägen", ns: "Allmänna Gränd", stop: "Nordiska / Vasa SP7" }, stationLabel: "DJURGÅRDEN • SPÅRVÄG 7", metroLines: ["SP7"], water: { name: "SALTSJÖN ARCHIPELAGO", color: "#0369a1", bridgeName: "🌉 DJURGÅRDSBRON" } },
        { id: "arn_airport", col: 3, row: 0, code: "ARN", isAirport: true, shortLabel: "ARLANDA ARN", enName: "STOCKHOLM ARLANDA INT'L (ARN)", streets: { ew: "SkyCity Arlanda", ns: "E4 Arlanda", stop: "Arlanda Express" }, stationLabel: "✈ STOCKHOLM ARLANDA (ARN) • FLIGHTS", expressBadge: "ARLANDA EXP", metroLines: ["ARN"], water: null }
      ],
      metroLines: [
        { code: "ARN", num: "ARN", name: "ARLANDA EXPRESS (STOCKHOLM C–ARN)", color: "#facc15", isExpress: true, districts: ["t_centralen", "arn_airport"] },
        { code: "T_RED", num: "RED", name: "TUNNELBANA RED LINE", color: "#dc2626", districts: ["ostermalm", "t_centralen", "gamla_stan", "sodermalm"] },
        { code: "T_GRN", num: "GRN", name: "TUNNELBANA GREEN LINE", color: "#16a34a", districts: ["t_centralen", "gamla_stan", "sodermalm"] },
        { code: "T_BLU", num: "BLU", name: "TUNNELBANA BLUE LINE", color: "#1d4ed8", districts: ["kungsholmen", "t_centralen"] },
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
        { code: "M4", num: "M4", name: "METRO M4 HARBOUR LINE", color: "#0284c7", districts: ["kobenhavn_h", "nyhavn"] }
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
      transitTitle: "🇫🇮 HELSINKI HSL • METRO & TRAM", transitAgency: "RING RAIL I/P HEL • METRO M1 • TRAM 2 • FERRY", transitColor: "#15803d",
      waterCells: ["0_3", "0_4", "1_4", "2_4", "5_4", "6_3", "6_4"],
      ring: { c0: 2, c1: 5, r0: 1, r1: 3, label: "KEHÄ I" },
      arterials: [{ ns: [3, 0, 3] }, { ew: [2, 4, 2] }, { ns: [4, 1, 4] }],
      districts: [
        { id: "rautatientori", col: 3, row: 2, code: "CENTR", isPrimary: true, shortLabel: "HELSINKI CENTRAL", enName: "RAUTATIENTORI • CATHEDRAL", streets: { ew: "Kaivokatu", ns: "Mannerheimintie", stop: "Rautatientori HSL" }, stationLabel: "HELSINKI CENTRAL • I/P/M1", metroLines: ["I_P", "M1", "T2"], water: null },
        { id: "kauppatori", col: 4, row: 3, code: "HARB", shortLabel: "MARKET SQ • SENATE", enName: "KAUPPATORI • SOUTH HARBOUR", streets: { ew: "Esplanadi", ns: "Unioninkatu", stop: "Kauppatori Tram 2/Ferry" }, stationLabel: "KAUPPATORI • TRAM 2/FERRY", metroLines: ["T2", "FRY"], water: { name: "BALTIC SEA • HARBOUR", color: "#0369a1", bridgeName: "🌉 MARKET SQ PIER" } },
        { id: "kamppi", col: 2, row: 2, code: "KAMP", shortLabel: "KAMPPI", enName: "KAMPPI • AMOS REX • WEST HARBOUR", streets: { ew: "Fredrikinkatu", ns: "Runeberginkatu", stop: "Kamppi Metro M1" }, stationLabel: "KAMPPI • METRO M1/TRAM 2", metroLines: ["M1", "T2"], water: null },
        { id: "hakaniemi", col: 4, row: 1, code: "KALL", shortLabel: "HAKANIEMI • KALLIO", enName: "PITKÄSILTA BRIDGE • KALLIO", streets: { ew: "Siltasaarenkatu", ns: "Hämeentie", stop: "Hakaniemi M1" }, stationLabel: "HAKANIEMI • M1/TRAM 2", metroLines: ["M1", "T2"], water: { name: "SILTAVUORENSALMI", color: "#0369a1", bridgeName: "🌉 PITKÄSILTA BRIDGE" } },
        { id: "pasila", col: 3, row: 1, code: "PASIL", shortLabel: "PASILA HUB", enName: "PASILA • TRIPLA RAIL JUNCTION", streets: { ew: "Pasilansilta", ns: "Ratapihantie", stop: "Pasila I/P Train" }, stationLabel: "PASILA • RING RAIL I/P", metroLines: ["I_P"], water: null },
        { id: "suomenlinna", col: 4, row: 4, code: "SUOM", shortLabel: "SUOMENLINNA", enName: "UNESCO SEA FORTRESS ISLANDS", streets: { ew: "Susisaari", ns: "Iso Mustasaari", stop: "Suomenlinna HSL Ferry" }, stationLabel: "SUOMENLINNA • HSL FERRY", metroLines: ["FRY"], water: { name: "GULF OF FINLAND", color: "#0369a1", bridgeName: "🌉 SUOMENLINNA BRIDGE" } },
        { id: "hel_airport", col: 3, row: 0, code: "HEL", isAirport: true, shortLabel: "HELSINKI HEL", enName: "HELSINKI-VANTAA INT'L (HEL)", streets: { ew: "Lentoasemantie", ns: "Kehä III / E18", stop: "Lentoasema I/P" }, stationLabel: "✈ HELSINKI-VANTAA (HEL) • FLIGHTS", expressBadge: "RING RAIL HEL", metroLines: ["I_P"], water: null }
      ],
      metroLines: [
        { code: "I_P", num: "I/P", name: "HSL RING RAIL (CENTRAL–PASILA–HEL AIRPORT)", color: "#7c3aed", isExpress: true, districts: ["rautatientori", "pasila", "hel_airport"] },
        { code: "M1", num: "M1", name: "HELSINKI METRO M1 (KAMPPI–CENTRAL–HAKANIEMI)", color: "#f97316", districts: ["kamppi", "rautatientori", "hakaniemi"] },
        { code: "T2", num: "T2", name: "HSL GREEN TRAM 2", color: "#15803d", districts: ["kamppi", "rautatientori", "kauppatori", "hakaniemi"] },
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
      { code: "M2",   num: "2",     name: "METRO LINE 2 地铁2号线",           color: "#16a34a", dark: "#14532d", districts: ["hongqiao", "jingan", "bund", "lujiazui", "longyang", "zhangjiang", "pvg"] },
      { code: "M3",   num: "3",     name: "METRO LINE 3 地铁3号线",           color: "#eab308", dark: "#854d0e", districts: ["hongkou", "xuhui"] },
      { code: "M4",   num: "4",     name: "METRO LINE 4 地铁4号线(环线)",      color: "#7e22ce", dark: "#4c1d95", districts: ["hongkou", "lujiazui", "xuhui", "jingan"] },
      { code: "M5",   num: "5",     name: "METRO LINE 5 地铁5号线",           color: "#a855f7", dark: "#581c87", districts: ["xuhui"] },
      { code: "M6",   num: "6",     name: "METRO LINE 6 地铁6号线",           color: "#db2777", dark: "#831843", districts: ["lujiazui", "expo"] },
      { code: "M7",   num: "7",     name: "METRO LINE 7 地铁7号线",           color: "#f97316", dark: "#9a3412", districts: ["jingan", "expo", "longyang"] },
      { code: "M8",   num: "8",     name: "METRO LINE 8 地铁8号线",           color: "#0ea5e9", dark: "#0369a1", districts: ["yangpu", "hongkou", "bund", "expo"] },
      { code: "M9",   num: "9",     name: "METRO LINE 9 地铁9号线",           color: "#38bdf8", dark: "#0369a1", districts: ["xuhui", "lujiazui"] },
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
        landmarkStyle: "shanghai_pvg", landmarkLabel: "✈️ SHANGHAI PUDONG INT'L (PVG)",
        stationStyle: "intl_shanghai_pvg", stationLabel: "✈ 浦东国际机场 PVG • 国际航站楼", metroLineCode: "M2", metroLineColor: "#16a34a",
        streets: { ew: "迎宾大道 Yingbin Ave", ns: "启航路 Qihang Rd", stop: "浦东机场站 (磁浮431/M2/市域机场线)" },
        water: { name: "EAST CHINA SEA 东海", color: "#0c4a6e", bridgeName: "🌉 S1 AIRPORT CAUSEWAY" },
        highway: SH_HW_S1, profile: SH_TECH_PROF
      },
      {
        col: 5, row: 3, code: "LJZ", major: true,
        id: "lujiazui", shortLabel: "陆家嘴 LUJIAZUI", enName: "LUJIAZUI • PUDONG (INNER RING)", zhName: "陆家嘴金融城 (内环内 • 632m上海中心)",
        ringZone: "内环内 • 浦东滨江",
        metroLines: ["M2", "M4", "M6", "M9", "M14"],
        landmarkStyle: "shanghai_lujiazui", landmarkLabel: "🏙️ SHANGHAI TOWER 632m • 陆家嘴三件套",
        stationStyle: "intl_shanghai_metro", stationLabel: "陆家嘴 • M2/M14/M4/M6/M9", metroLineCode: "M2", metroLineColor: "#16a34a",
        streets: { ew: "世纪大道 Century Ave", ns: "陆家嘴环路 Lujiazui Ring", stop: "陆家嘴 / 世纪大道站 (M2/M4/M6/M9/M14)" },
        water: { name: "HUANGPU RIVER 黄浦江", color: "#0369a1", bridgeName: "🌉 LUJIAZUI RIVERSIDE 滨江" },
        highway: SH_HW_YANAN, profile: SH_GLASS_PROF
      },
      {
        col: 4, row: 3, code: "BUND", major: true,
        id: "bund", shortLabel: "外滩 THE BUND", enName: "THE BUND • HUANGPU (INNER RING)", zhName: "外滩 • 黄浦区 (内环内)",
        ringZone: "内环内 • 浦西外滩",
        metroLines: ["M1", "M2", "M8", "M10", "M14"],
        landmarkStyle: "shanghai_bund", landmarkLabel: "🏛️ THE BUND • 和平饭店 & 海关大楼",
        stationStyle: "intl_shanghai_metro", stationLabel: "南京东路 • 人民广场 M1/M2/M8/M10", metroLineCode: "M2", metroLineColor: "#16a34a",
        streets: { ew: "南京东路 Nanjing E. Rd", ns: "中山东一路 The Bund", stop: "南京东路 / 人民广场 (M1/M2/M8/M10/M14)" },
        water: { name: "HUANGPU RIVER 黄浦江", color: "#0369a1", bridgeName: "🌉 YAN'AN TUNNEL 外滩江畔" },
        highway: SH_HW_YANAN, profile: SH_BUND_PROF
      },
      {
        col: 3, row: 3, code: "JA", major: true,
        id: "jingan", shortLabel: "静安 JING'AN", enName: "JING'AN • NANJING W. (INNER RING)", zhName: "静安寺 • 南京西路 (内环内)",
        ringZone: "内环内 • 静安寺",
        metroLines: ["M2", "M4", "M7", "M12", "M13", "M14"],
        landmarkStyle: "shanghai_jingan", landmarkLabel: "⛩️ JING'AN TEMPLE • 静安寺",
        stationStyle: "intl_shanghai_metro", stationLabel: "静安寺 • M2/M7/M12/M13/M14", metroLineCode: "M7", metroLineColor: "#f97316",
        streets: { ew: "南京西路 Nanjing W. Rd", ns: "常德路 Changde Rd", stop: "静安寺枢纽站 (M2/M7/M12/M13/M14)" },
        water: null,
        highway: SH_HW_YANAN, profile: SH_JINGAN_PROF
      },
      {
        col: 3, row: 4, code: "XH", major: true,
        id: "xuhui", shortLabel: "徐汇 XUHUI", enName: "XUHUI • FRENCH CONC. (INNER RING)", zhName: "徐家汇 • 法租界 (内环西南)",
        ringZone: "内环内 • 徐家汇",
        metroLines: ["M1", "M3", "M4", "M5", "M9", "M10", "M11", "M12", "M15"],
        landmarkStyle: "shanghai_xuhui", landmarkLabel: "⛪ XUJIAHUI CATHEDRAL • 徐家汇",
        stationStyle: "intl_shanghai_metro", stationLabel: "徐家汇 • M1/M3/M4/M9/M11/M15", metroLineCode: "M1", metroLineColor: "#e4002b",
        streets: { ew: "淮海中路 Huaihai M. Rd", ns: "衡山路 Hengshan Rd", stop: "徐家汇站 (M1/M3/M4/M5/M9/M11/M15)" },
        water: null,
        highway: SH_HW_INNER, profile: SH_XUHUI_PROF
      },
      {
        col: 4, row: 2, code: "HK", major: true,
        id: "hongkou", shortLabel: "虹口 HONGKOU", enName: "HONGKOU • NORTH BUND (INNER RING)", zhName: "虹口 • 北外滩 (内环北)",
        ringZone: "内环内 • 虹口北外滩",
        metroLines: ["M1", "M3", "M4", "M8", "M10", "M12"],
        landmarkStyle: "shanghai_hongkou", landmarkLabel: "🌉 NORTH BUND • 白玉兰广场 & 外白渡桥",
        stationStyle: "intl_shanghai_metro", stationLabel: "北外滩 • M3/M4/M8/M10/M12", metroLineCode: "M12", metroLineColor: "#0f766e",
        streets: { ew: "东大名路 E. Daming Rd", ns: "四川北路 N. Sichuan Rd", stop: "北外滩 • 国际客运中心 (M3/M4/M8/M10/M12)" },
        water: { name: "SUZHOU CREEK 苏州河", color: "#0369a1", bridgeName: "🌉 WAIBAIDU BRIDGE 外白渡桥" },
        highway: SH_HW_INNER, profile: SH_BUND_PROF
      },
      {
        col: 4, row: 1, code: "YP", major: true,
        id: "yangpu", shortLabel: "杨浦 YANGPU", enName: "YANGPU • WUJIAOCHANG (MIDDLE RING)", zhName: "杨浦 • 五角场复旦 (中环东北)",
        ringZone: "中环高架 • 浦西杨浦",
        metroLines: ["M8", "M10", "M18"],
        landmarkStyle: "shanghai_yangpu", landmarkLabel: "🥚 WUJIAOCHANG & FUDAN • 五角场彩蛋",
        stationStyle: "intl_shanghai_metro", stationLabel: "五角场 • 复旦 M8/M10/M18", metroLineCode: "M10", metroLineColor: "#c084fc",
        streets: { ew: "邯郸路 Handan Rd", ns: "淞沪路 Songhu Rd", stop: "五角场 / 复旦站 (M8/M10/M18)" },
        water: null,
        highway: SH_HW_MIDDLE, profile: SH_JINGAN_PROF
      },
      {
        col: 0, row: 3, code: "SHA", major: true, isAirport: true,
        id: "hongqiao", shortLabel: "虹桥 HONGQIAO", enName: "HONGQIAO HSR • SHA (OUTSIDE S20)", zhName: "虹桥枢纽 • 四叶草 (外环西)",
        ringZone: "外环外 • 虹桥商务区",
        metroLines: ["M2", "M10", "M15", "M17", "APX"],
        landmarkStyle: "shanghai_hongqiao", landmarkLabel: "🍀 HONGQIAO HUB • 四叶草 & 虹桥高铁",
        stationStyle: "intl_shanghai_hub", stationLabel: "✈ 虹桥国际机场 SHA • 航站楼", metroLineCode: "M17", metroLineColor: "#b45309",
        streets: { ew: "申长路 Shenchang Rd", ns: "虹桥路 Hongqiao Rd", stop: "虹桥火车站 (M2/M10/M17/市域机场线)" },
        water: null,
        highway: SH_HW_OUTER, profile: SH_TECH_PROF
      },
      {
        col: 7, row: 3, code: "ZJ", major: true,
        id: "zhangjiang", shortLabel: "张江 ZHANGJIANG", enName: "ZHANGJIANG SCIENCE CITY (MIDDLE RING)", zhName: "张江科学城 (中环东 • 浦东)",
        ringZone: "中环高架 • 张江科学城",
        metroLines: ["M2", "M13", "M16"],
        landmarkStyle: "shanghai_zhangjiang", landmarkLabel: "🔬 ZHANGJIANG SCIENCE GATE • 张江科学之门",
        stationStyle: "intl_shanghai_metro", stationLabel: "张江高科 • 科学城 M2/M13/M16", metroLineCode: "M13", metroLineColor: "#ec4899",
        streets: { ew: "祖冲之路 Zuchongzhi Rd", ns: "科苑路 Keyuan Rd", stop: "张江高科站 (M2/M13/M16)" },
        water: null,
        highway: SH_HW_MIDDLE, profile: SH_TECH_PROF
      },
      {
        col: 6, row: 4, code: "MAG", major: true,
        id: "longyang", shortLabel: "龙阳磁浮 MAGLEV", enName: "LONGYANG RD • MAGLEV 431 (INNER RING SE)", zhName: "龙阳路磁浮总站 (内环东南)",
        ringZone: "内环高架 • 龙阳路磁浮",
        metroLines: ["MAG", "M2", "M7", "M16", "M18"],
        landmarkStyle: "shanghai_longyang", landmarkLabel: "🚄 MAGLEV 431 km/h • 龙阳路磁浮总站",
        stationStyle: "intl_shanghai_maglev", stationLabel: "🚄 龙阳路 • 磁浮/M2/M7/M16/M18", metroLineCode: "MAG", metroLineColor: "#06b6d4",
        streets: { ew: "龙阳路 Longyang Rd", ns: "白杨路 Baiyang Rd", stop: "龙阳路磁浮总站 (磁浮431/M2/M7/M16/M18)" },
        water: null,
        highway: SH_HW_INNER, profile: SH_TECH_PROF
      },
      {
        col: 5, row: 5, code: "EXPO", major: true,
        id: "expo", shortLabel: "世博 EXPO", enName: "EXPO • QIANTAN (INNER RING SOUTH)", zhName: "世博园 • 中华艺术宫 (内环南)",
        ringZone: "内环高架 • 世博滨江",
        metroLines: ["M6", "M7", "M8", "M11", "M13", "PJ"],
        landmarkStyle: "shanghai_expo", landmarkLabel: "🏯 CHINA ART MUSEUM • 中华艺术宫 (世博)",
        stationStyle: "intl_shanghai_metro", stationLabel: "中华艺术宫 • M6/M7/M8/M11/M13/浦江", metroLineCode: "M8", metroLineColor: "#0ea5e9",
        streets: { ew: "世博大道 Expo Ave", ns: "上南路 Shangnan Rd", stop: "中华艺术宫 / 东方体育中心 (M6/M7/M8/M11/M13/浦江)" },
        water: { name: "HUANGPU RIVER 黄浦江", color: "#0369a1", bridgeName: "🌉 LUPU BRIDGE 卢浦大桥" },
        highway: SH_HW_INNER, profile: SH_EXPO_PROF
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

  // Regional Metadata for Active Open-World Map (Switzerland, SF Bay Area, Shanghai 11-District Metro, or ANY Global World City!)
  function getOpenWorldRegionMeta(wx, wz) {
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
    if (id === 4) return { left: "16", right: "34", label: "RWY 16 / 34 • ZÜRICH INT'L (ZRH)" };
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

  // Returns the solid 3D City Block footprints inside a given district (4 grand corner blocks, cleanly clear of the segregated [6..62] SBB Heavy-Rail Corridor!)
  // - Rail cities pull NW block north edge cleanly to oz+114 so sweeping R=136px curved rail turnouts sit in 100% unobstructed view!
  // - Open-Air Airport districts NEVER enclose the southern apron — SW & SE blocks are replaced by a MASSIVE open-air Gate Apron + International Runway!
  function getDistrictCityBlocks(dist, zone) {
    if (!dist || !zone) return [];
    const ox = dist.ox;
    const oz = dist.oz;
    const blocks = [];
    const isAir = isAirportDistrictCell(dist, zone);
    const isRailC = !isAir && hasSbbHeavyRail(zone);

    // NW Block (holds vaulted shop entrance at ox+245, oz+270; slimmer on open-air airports & shifted slightly south on rail cities for open curved tracks!)
    const nwZ = isAir ? oz + 122 : isRailC ? oz + 114 : oz + 66;
    const nwD = oz + 270 - nwZ;
    blocks.push({ id: `${dist.col}_${dist.row}_nw`, x: ox + 66, z: nwZ, w: 358, d: nwD, h: isAir ? 96 : 164, corner: "nw", hasDoor: true });
    // NE Block (holds Iconic City Landmark & Flight Terminal / Station entrance at ox+976, oz+270; backs directly onto Rail Platform!)
    blocks.push({ id: `${dist.col}_${dist.row}_ne`, x: ox + 856, z: isAir ? oz + 96 : oz + 66, w: 388, d: isAir ? 174 : 204, h: isAir ? 124 : 176, corner: "ne", hasLandmark: true, hasStop: true });

    // South Blocks (skip on Open-Air Airports AND waterfront lakes/rivers so parked airliners & open tarmac are 100% visible!)
    if (!isAir && !getDistrictWaterInfo(zone, dist)) {
      blocks.push({ id: `${dist.col}_${dist.row}_sw`, x: ox + 66, z: oz + 736, w: 358, d: 256, h: 152, corner: "sw", isSouth: true });
      blocks.push({ id: `${dist.col}_${dist.row}_se`, x: ox + 856, z: oz + 736, w: 388, d: 256, h: 158, corner: "se", isSouth: true });
    }
    return blocks;
  }

  // Returns the solid 3D Swiss Street Furniture Colliders (Roundabout Central Islands + Traffic Island Raised Curb Wings + Tram Guard Island) for any cell!
  // Note: Leaves the exact 34px level yellow pedestrian refuge cut-through OPEN in the center of each Verkehrsinsel so pedestrians cross safely while curb wings & Inselpfosten bollards block solidly in every direction!
  function getCellStreetObstacles(c, r, zones) {
    const boxes = [];
    const circles = [];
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
    if (targetWorld && targetWorld.isShanghaiMetro) {
      // === SHANGHAI METROPOLITAN MULTI-MODAL TRANSIT FLEET (MAGLEV 431 km/h + METRO LINES 1/2/10 + BUS 71/82/AIRPORT + DAZHONG & QIANGSHENG TAXIS!) ===
      const shFleet = [
        // 1. SHANGHAI MAGLEV (上海磁浮 • 431 km/h): Pudong Int'l Airport PVG (10,4, 外环外!) <-> S20 外环 <-> 中环 <-> Longyang Rd Maglev Hub (6,4, 内环SE)!
        {
          id: "sh_maglev",
          kind: "train",
          subKind: "maglev",
          agency: "MAGLEV",
          network: "SH",
          lineNum: "431",
          name: "SHANGHAI MAGLEV 磁浮 431 km/h",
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
        // 2. SHANGHAI METRO LINE 2 (上海地铁2号线 • 绿色横贯线): Hongqiao (0,3, 外环西) <-> Jing'an (3,3) <-> The Bund (4,3) <-> Lujiazui (5,3) <-> Zhangjiang (7,3)!
        {
          id: "sh_metro_2",
          kind: "train",
          subKind: "sh_metro",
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
        // 3. SHANGHAI METRO LINE 1 (上海地铁1号线 • 红色南北动脉): Yangpu (4,1) <-> Hongkou (4,2) <-> The Bund (4,3) <-> Nanpu/Lupu (4,6)!
        {
          id: "sh_metro_1",
          kind: "train",
          subKind: "sh_metro",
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
        // 4. SHANGHAI METRO LINE 8 (上海地铁8号线 • 天蓝色杨浦-外滩-世博中华艺术宫线)
        {
          id: "sh_metro_8",
          kind: "train",
          subKind: "sh_metro",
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
        // 4b. SHANGHAI METRO LINE 10 (上海地铁10号线 • 淡紫色虹桥-外滩-虹口-五角场线)
        {
          id: "sh_metro_10",
          kind: "train",
          subKind: "sh_metro",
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
        // 4c. SHANGHAI METRO LINE 7 (上海地铁7号线 • 活力橙色静安寺-徐汇-龙阳路线)
        {
          id: "sh_metro_7",
          kind: "train",
          subKind: "sh_metro",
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
        // 4d. SHANGHAI METRO LINE 14 (上海地铁14号线 • 橄榄金静安寺-外滩-陆家嘴快线)
        {
          id: "sh_metro_14",
          kind: "train",
          subKind: "sh_metro",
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
        // 4e. SHANGHAI METRO LINE 18 (上海地铁18号线 • 暖铜色杨浦复旦-龙阳路线)
        {
          id: "sh_metro_18",
          kind: "train",
          subKind: "sh_metro",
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
        // 4f. SHANGHAI METRO LINE 4 CIRCLE (上海地铁4号线环线 • 皇室紫内环地铁环线)
        {
          id: "sh_metro_4",
          kind: "train",
          subKind: "sh_metro",
          agency: "SH-METRO",
          network: "M4",
          lineNum: "M4",
          name: "SHANGHAI METRO LINE 4 地铁4号线环线",
          livery: "#7e22ce",
          liveryDark: "#4c1d95",
          upper: "#e2e8f0",
          zvvBadge: "#7e22ce",
          axis: "z",
          x: 3 * TILE_W + LANE_NS.trainN,
          z: 4 * TILE_H + 400,
          minPos: 2 * TILE_H + 220,
          maxPos: 5 * TILE_H + 820,
          dir: -1,
          speed: 6.2,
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
    const elevA = tr.kind === "train" ? 0 : getOpenWorldRoadElevation(tr.x, tr.z);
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
      // Separate vertical layers (high bridge vs ground road) never conflict!
      const elevB = other.kind === "train" ? 0 : getOpenWorldRoadElevation(other.x, other.z);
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
    const roadAlt = kind === "train" ? 0 : getOpenWorldRoadElevation(tr.x, tr.z);
    const winCol = isRiding ? "#fde047" : "#38bdf8";
    const doorsOpen = Boolean(tr.atStationStop && (tr.waitTimer || 0) > 0 && kind !== "car");
    let labelAlt = 112;

    ctx.save();
    if (roadAlt > 0) ctx.translate(0, -roadAlt);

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
        txt = isRiding
          ? locFn({ en: `🚆 ${tr.name} • [SPACE] STATION ARRIVAL`, de: `🚆 ${tr.name} • [LEERTASTE] BAHNHOF`, zh: `🚆 ${tr.name} • [空格] 抵达车站` })
          : `🚆 ${tr.name}${stopTag}`;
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

  // --- SEAMLESS MULTI-LANE 2D OPEN-WORLD GROUND (E-BIKE LANES, BUS LANES, TRAM/RAIL TRACKS, CAR LANES & LAKES!) ---
  function drawOpenWorldGround(ctx, zones, camX, camZ, time) {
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

        // Granite Sidewalk Aprons around all 4 Corner Blocks — dynamically wider in Narrow European cities & crisp urban curbs in Wide US/Chinese avenues!
        const rwCity = getLocalRoadWidthSpec(ACTIVE_REGION_ID, zone);
        const ewZ0 = rwCity.ewZ0;
        const ewZ1 = rwCity.ewZ1;
        const nsX0 = rwCity.nsX0;
        const nsX1 = rwCity.nsX1;
        const walkCol = prof.isNature ? "#7c8d6a" : rwCity.tier === "narrow_eu" ? "#c7cbd3" : "#b8bec8";
        drawQuad(ox, oz + 270, TILE_W, 466, 4.2, walkCol, "rgba(255, 255, 255, 0.16)");
        drawQuad(ox + 424, oz, 432, TILE_H, 4.2, walkCol, "rgba(255, 255, 255, 0.16)");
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
          // --- REAL ZÜRICH BAHNHOFSTRASSE: NARROW CAR-FREE EUROPEAN GRANITE PROMENADE + EMBEDDED VBZ TRAM 6/11 TRACKS ONLY! ---
          drawQuad(ox, oz + ewZ0, TILE_W, ewZ1 - ewZ0, 0.9, "#c4c7ce", "rgba(255,255,255,0.18)");
          drawQuad(ox + nsX0, oz, nsX1 - nsX0, TILE_H, 0.95, "#c4c7ce", "rgba(255,255,255,0.18)");
          drawQuad(ox, oz + 418, TILE_W, 100, 0.98, "#8c939e");
          drawQuad(ox + 566, oz, 88, TILE_H, 0.98, "#8c939e");
          drawIsoLine(ox, oz + ewZ0, ox + TILE_W, oz + ewZ0, 1.4, "#f8fafc", 1.8);
          drawIsoLine(ox, oz + ewZ1, ox + TILE_W, oz + ewZ1, 1.4, "#f8fafc", 1.8);
          drawIsoLine(ox + nsX0, oz, ox + nsX0, oz + TILE_H, 1.4, "#f8fafc", 1.8);
          drawIsoLine(ox + nsX1, oz, ox + nsX1, oz + TILE_H, 1.4, "#f8fafc", 1.8);
          drawLaneLabel(ox + 220, oz + 382, "🚶 CAR-FREE", "rgba(30, 41, 59, 0.85)");
          drawLaneLabel(ox + 1040, oz + 382, "🚶 FUSSGÄNGER", "rgba(30, 41, 59, 0.85)");
          drawLaneLabel(ox + 220, oz + 610, "🚋 VBZ TRAM ONLY", "rgba(0, 91, 187, 0.92)");
          drawLaneLabel(ox + 1040, oz + 610, "🚋 BAHNHOFSTRASSE", "rgba(0, 91, 187, 0.92)");
        } else {
          // --- AUTHENTIC LOCALLY-WIDTH-ADAPTED CITY ROAD (NARROW EUROPEAN STREETS vs WIDE 6–8 LANE US/CHINESE BOULEVARDS!) ---
          const hasTramHere = hasCityStreetTrams(zone);
          drawQuad(ox, oz + ewZ0, TILE_W, ewZ1 - ewZ0, 0.9, "#373e49");
          drawQuad(ox + nsX0, oz, nsX1 - nsX0, TILE_H, 0.92, "#373e49");
          drawQuad(ox, oz + ewZ0, TILE_W, 6, 0.96, rStyle === "uk" ? "#eab308" : "#64748b");
          drawQuad(ox, oz + ewZ1 - 6, TILE_W, 6, 0.96, rStyle === "uk" ? "#eab308" : "#64748b");
          drawQuad(ox + nsX0, oz, 6, TILE_H, 0.96, rStyle === "uk" ? "#eab308" : "#64748b");
          drawQuad(ox + nsX1 - 6, oz, 6, TILE_H, 0.96, rStyle === "uk" ? "#eab308" : "#64748b");

          // 2. Authentic Regional Bike Lane Surface:
          //    - Narrow European cities: Raised Sidewalk-Level European Cycle Track (Radweg / Fietspad, brick-red in NL/DK, warm slate in CH/EU) flanking the narrow asphalt!
          //    - Wide US/CN & Medium cities: Full painted on-street bike lanes (Green in US/CN, Teal in Asia!)
          const bikeCol =
            rStyle === "us" || rStyle === "cn"
              ? "#15803d"
              : rStyle === "nl"
              ? "#9a3412"
              : rStyle === "asia_modern"
              ? "#0f766e"
              : rwCity.bikeOutsideRoad
              ? "#7f5539"
              : "#424854";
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
              drawLaneLabel(ox + 398, oz + 622, "LOOK RIGHT ►", "#f8fafc");
              drawLaneLabel(ox + 882, oz + 550, "◄ LOOK RIGHT", "#f8fafc");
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
          // 1. Massive Sunlit Concrete Gate Apron (ox..ox+1280, oz+530..798) — ZERO enclosing walls or cramped city blocks!
          drawQuad(ox, oz + 530, TILE_W, 270, 1.15, "#cbd5e1", "#64748b");
          drawIsoLine(ox, oz + 532, ox + TILE_W, oz + 532, 2.2, "#facc15", 3.6, [20, 14]); // Yellow Airside Apron Perimeter Stripe
          for (const [gx, gLbl] of [[ox + 228, "GATE A1"], [ox + 640, "GATE A2"], [ox + 1052, "GATE B1"]]) {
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
  }

  // Pass 3b: TRUE 3D ELEVATED HIGH-BRIDGE DECKS (高架桥面) — Drawn AFTER Ground-Layer Entities (Hero/Trains/Pedestrians underneath)
  // and BEFORE Elevated Viaduct-Layer Entities (Cars/Gantries/Hero driving on top of the 44px bridge deck)!
  function drawOpenWorldViaductDecks(ctx, zones, camX, camZ, time) {
    const Z = window.ZCR;
    if (!Z || !Z.projectIso) return;
    const camZoom = Z.getCameraZoom ? Z.getCameraZoom() : 1.0;
    const zp = Z.getZoomCullPad ? Z.getZoomCullPad() : { x: 0, y: 0 };
    const spanX = Math.ceil(1550 / camZoom);
    const spanZ = Math.ceil(1250 / camZoom);
    const col0 = Math.max(0, Math.floor((camX - spanX) / TILE_W));
    const col1 = Math.min(GRID_COLS - 1, Math.floor((camX + spanX) / TILE_W));
    const row0 = Math.max(0, Math.floor((camZ - spanZ) / TILE_H));
    const row1 = Math.min(GRID_ROWS - 1, Math.floor((camZ + spanZ) / TILE_H));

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

    for (let r = row0; r <= row1; r++) {
      for (let c = col1; c >= col0; c--) {
        if (!isElevatedViaductCell(c, r)) continue;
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

        // Connected North & East Arms (farther in 45° Iso, drawn first!)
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

        // Central Elevated High-Bridge Deck Hub [vx0..vx1] x [vz0..vz1] at wy = H (44)!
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

        // Connected West & South Arms (closer in 45° Iso, drawn last!)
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

        // Painted Elevated Highway Route Stencils Right on the High-Bridge Asphalt Deck (wy = H + 1.2)!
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
      }
    }
  }

  // Push all visible 3D Open-World City Blocks, Landmarks, Shop Archways, Trees & ALL Live Multi-Modal Vehicles into Unified Depth Sort!
  function pushOpenWorldRenderables(renderables, ctx, zones, gameEnv, camX, camZ, time, nearDoor, nearTransit) {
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
              // Massive Curved-Arch Steel Aviation Maintenance Hangar + 2 Remote Widebody Jets + Live Takeoff Airliner!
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
                renderables.push({
                  wx: ox + 640,
                  wz: oz + 235,
                  z: oz + 235,
                  nativeIso: true,
                  draw: () => Z.drawIsoAirportHangar3D(ctx, ox + 640, oz + 235, { label: hLbl, accentColor: hAcc }, camX, camZ, time)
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
            draw: () => {
              const heroBehind = Boolean(
                p &&
                  p.z < b.z + b.d &&
                  p.z > b.z - 160 &&
                  p.x > b.x - 90 &&
                  p.x < b.x + b.w + 90 &&
                  Z.getIsoDepth(p.x, p.z) < Z.getIsoDepth(b.x + b.w * 0.5, b.z + b.d * 0.5)
              );
              ctx.save();
              if (heroBehind) ctx.globalAlpha = 0.36;

              if (b.hasStop && Z.drawRealSwissStation3D && Z.getZoneStationStyle) {
                const st = (zone.transitStops && zone.transitStops[0]) || { label: zone.shortName };
                const wcSt = WORLD_CITY_CONFIGS[zone.id];
                const subD = dist.subDistrict;
                const sX = dist.ox + STATION_DOOR_OX;
                const isN = Boolean(nearTransit && nearTransit.portalType !== "metro" && Math.abs(nearTransit.x - sX) < 105);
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
                    stationLabel: (subD && subD.stationLabel) || (wcSt && wcSt.stationLabel) || st.label,
                    metroLineCode: subD && subD.metroLineCode,
                    metroLineColor: subD && subD.metroLineColor
                  },
                  camX,
                  camZ,
                  time
                );
              } else {
                // MULTI-WING STEPPED 3D SWISS TOWNHOUSE ARCHITECTURE + 100% UNOCCLUDED CITY LANDMARK MONUMENTS!
                // Painter's order in 45° Iso (+wx = NE/back, -wx = SW/front): ALWAYS draw East wing FIRST, West wing/Landmark SECOND!
                const baseRoofH = prof.roofStyle === "chalet" ? 42 : 50;
                const altRoofMat = prof.roofMat === "terracotta_roof" ? "slate_roof" : prof.roofMat === "slate_roof" ? "copper_roof" : "terracotta_roof";
                const hasFrontLandmark = Boolean(b.hasDoor && lmSpec && lmSpec.placement === "nw_front" && Z.drawCityLandmarkTower);

                if (hasFrontLandmark) {
                  // 1) East Heritage Shop Wing (ox+202..424, w=222, holds Vaulted Shop Entrance centered cleanly at ox+245!) — drawn FIRST (back)!
                  const lmSlotW = 136;
                  const shopW = b.w - lmSlotW;
                  Z.drawIsoTexturedBox(ctx, b.x + lmSlotW, b.z, 0, shopW, b.d, b.h, {
                    topMat: prof.roofMat,
                    wallMat: prof.wallMat,
                    roofStyle: prof.roofStyle,
                    roofMat: prof.roofMat,
                    roofH: baseRoofH,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade),
                    hasErker: Boolean(prof.hasErker),
                    shutterColor: prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes),
                    awningColor: prof.awningColor,
                    doorCenterX: zone.doors && zone.doors[0] ? dist.ox + SHOP_DOOR_OX : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);

                  // Vaulted Shop Entrance drawn cleanly on the East Shop Wing BEFORE the West Landmark so depth never clips!
                  if (zone.doors && zone.doors.length > 0 && Z.drawIsoArchedEntrance) {
                    const door = zone.doors[0];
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
                  // NW Shop Block without front tower (Airports / Waterfront-landmark cities): East Taller Corner Wing FIRST, West Shop Wing SECOND!
                  const wMain = 246;
                  const wWing = b.w - wMain;
                  const wingH = b.h + (prof.roofStyle === "flat" ? 64 : 36);
                  Z.drawIsoTexturedBox(ctx, b.x + wMain, b.z + 10, 0, wWing, b.d - 10, wingH, {
                    topMat: altRoofMat,
                    wallMat: prof.accentWallMat || prof.wallMat,
                    roofStyle: prof.roofStyle === "chalet" ? "chalet" : prof.roofStyle === "flat" ? "flat" : "mansard",
                    roofMat: altRoofMat,
                    roofH: prof.roofStyle === "flat" ? 0 : 44,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade),
                    shutterColor: prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes),
                    isNight,
                    shadow: true
                  }, camX, camZ);
                  Z.drawIsoTexturedBox(ctx, b.x, b.z, 0, wMain, b.d, b.h, {
                    topMat: prof.roofMat,
                    wallMat: prof.wallMat,
                    roofStyle: prof.roofStyle,
                    roofMat: prof.roofMat,
                    roofH: prof.roofStyle === "flat" ? 0 : baseRoofH,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade),
                    hasErker: Boolean(prof.hasErker),
                    shutterColor: prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes),
                    awningColor: prof.awningColor,
                    doorCenterX: zone.doors && zone.doors[0] ? dist.ox + SHOP_DOOR_OX : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
                } else if (b.isSouth && !prof.isFortress) {
                  // SW & SE South Blocks: Stepped Twin Architectural Wings (Tall Skyscraper Stepped Towers for Flat Modern Cities, Pitched Townhouses for Historic Cities!)
                  const splitLeft = b.corner === "sw" ? Math.round(b.w * 0.56) : Math.round(b.w * 0.44);
                  const splitRight = b.w - splitLeft;
                  const tallAdd = prof.roofStyle === "flat" ? 56 : 30;
                  const hLeft = b.corner === "sw" ? b.h + tallAdd : b.h - 10;
                  const hRight = b.corner === "sw" ? b.h - 12 : b.h + tallAdd + 6;
                  const wingRoofStyle = prof.roofStyle === "chalet" ? "chalet" : prof.roofStyle === "flat" ? "flat" : "gable";
                  Z.drawIsoTexturedBox(ctx, b.x + splitLeft, b.z + 12, 0, splitRight, b.d - 12, hRight, {
                    topMat: altRoofMat,
                    wallMat: b.corner === "sw" ? prof.wallMat : prof.accentWallMat,
                    roofStyle: wingRoofStyle,
                    roofMat: altRoofMat,
                    roofH: prof.roofStyle === "flat" ? 0 : 46,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade),
                    hasErker: Boolean(prof.hasErker && b.corner === "se"),
                    shutterColor: prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes),
                    awningColor: b.corner === "se" ? prof.awningColor : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
                  Z.drawIsoTexturedBox(ctx, b.x, b.z, 0, splitLeft, b.d, hLeft, {
                    topMat: prof.roofMat,
                    wallMat: b.corner === "sw" ? prof.accentWallMat : prof.wallMat,
                    roofStyle: prof.roofStyle,
                    roofMat: prof.roofMat,
                    roofH: prof.roofStyle === "flat" ? 0 : baseRoofH,
                    windows: true,
                    groundArcade: Boolean(prof.groundArcade),
                    hasErker: Boolean(prof.hasErker && b.corner === "sw"),
                    shutterColor: prof.shutterColor,
                    flowerBoxes: Boolean(prof.flowerBoxes),
                    awningColor: b.corner === "se" ? prof.awningColor : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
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
                    awningColor: b.corner === "nw" || b.corner === "se" ? prof.awningColor : null,
                    doorCenterX: b.hasDoor && zone.doors && zone.doors[0] ? dist.ox + SHOP_DOOR_OX : null,
                    isNight,
                    shadow: true
                  }, camX, camZ);
                }

                // Vaulted Shop Entrance on NW Block (when not already drawn in the hasFrontLandmark branch above)
                if (!hasFrontLandmark && b.hasDoor && zone.doors && zone.doors.length > 0 && Z.drawIsoArchedEntrance) {
                  const door = zone.doors[0];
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

        // OPEN-AIR AIRPORT FACILITIES: 3 GIANT Parked 3D Widebody Airliners IMMEDIATELY Visible at Gates A1/A2/B1 + Live Takeoff Jet on Runway + Dedicated Bus Station + Separate Tram/Rail/Metro Pavilion!
        const isAirDistNow = isAirportDistrictCell(dist, zone);
        if (isAirDistNow) {
          const airCountry = (Z.getZoneCountryCode ? Z.getZoneCountryCode(zone) : zone.country) || "CH";
          const airRwy = getAirportRunwayTag(zone, dist);
          // 1) 3 BIG Parked 3D Widebody Commercial Airliners at Gates A1, A2, B1 (oz+648 — IMMEDIATELY visible on arrival!)
          if (Z.drawIsoParkedAirliner3D) {
            const standList = [
              [dist.ox + 228, dist.oz + 648, 1, "GATE A1"],
              [dist.ox + 640, dist.oz + 648, 1, "GATE A2"],
              [dist.ox + 1052, dist.oz + 648, -1, "GATE B1"]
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
                ? "VBG BUS 768 • BUS STATION"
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
              ? "SBB • TRAM 10"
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
        const cornerN = Math.max(276, rwFurn.ewZ0 - 14);
        const cornerS = wInfo ? Math.min(712, rwFurn.ewZ1 + 10) : Math.min(726, rwFurn.ewZ1 + 14);
        if (Z.drawIsoTree3D && !prof.isFortress) {
          const tk = prof.treeKind || "tree";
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
        // Ornate 3D Boulevard Street Lamps flanking the 4 Local Sidewalk Corners (hugging narrow EU curbs OR outer US/CN boulevards!)
        if (Z.drawIsoStreetLamp3D && !prof.isFortress) {
          const lampW = rwFurn.tier === "narrow_eu" ? dist.ox + 452 : dist.ox + 412;
          const lampE = rwFurn.tier === "narrow_eu" ? dist.ox + 826 : dist.ox + 868;
          const lampN = rwFurn.tier === "narrow_eu" ? dist.oz + 314 : dist.oz + Math.max(276, rwFurn.ewZ0 - 4);
          const lampSouthZ = wInfo ? dist.oz + Math.min(716, rwFurn.ewZ1 + 8) : dist.oz + Math.min(726, rwFurn.ewZ1 + 14);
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
              draw: () => Z.drawIsoStreetLamp3D(ctx, lx, lz, isNight, camX, camZ, time)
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
                    { state: ls.state, pedState: ls.pedState, armDirX: ls.armDirX, armDirZ: ls.armDirZ, hasTramSignal: ls.hasTramSignal, isUS: isBayDist, isNight },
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

    // 8. Enemies (Red Dots)
    for (const en of gameEnv.enemies || []) {
      if (en.state === "ko" || en.hp <= 0) continue;
      ctx.fillStyle = en.isBoss ? "#facc15" : "#ef4444";
      ctx.fillRect(toMx(en.x) - 1.5, toMy(en.z) - 1.5, 3, 3);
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
        // Extra Bahnhofstrasse Car-Free Promenade Strollers!
        out.push(makePedestrian(cellKey, idx++, "tourist", "street", ox + 340, oz + 344, ox + 95, ox + 462, oz + 344, oz + 344, 0.76, zone));
        out.push(makePedestrian(cellKey, idx++, "shopper", "street", ox + 910, oz + 592, ox + 808, ox + 1180, oz + 592, oz + 592, 0.84, zone));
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
    getCellRoadConnections,
    getCellRailTopology,
    getCellTramTopology,
    getOpenWorldRoadElevation,
    getViaductPierPositions,
    resolveViaductLayerMovement,
    drawOpenWorldViaductDecks,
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
    getDistrictByZoneId,
    getExactCityCellAt,
    getDistrictAt,
    buildOpenWorldRouteWaypoints,
    getDistrictCityBlocks,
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
    syncAndUpdateOpenWorldPedestrians,
    syncAndUpdateOpenWorldTraffic
  });
})();
