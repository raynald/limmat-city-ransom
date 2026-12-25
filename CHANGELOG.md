# Changelog

All notable changes to **Global City Ransom** are documented in this file.
This project follows [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

---

## [10.2.0] — Unified 3-Tab Mission & Lifestyle Hub, 1st-Person Scuba Diving, River Rafting & 3rd-Person Skiing, Walk-In Fine Dining & Luxury Fashion Boutiques, NBA 2K Basketball & EA Sports FC Football, Counter-Strike Gun Shops & 装备栏, AAA Driving, Multi-Track Rail & Optical 3D Water (2026-12-25)

### Added
- **Unified 3-Tab Mission, Special Ops & Lifestyle Hub, Bulletproof Legacy Mission Rewrite & 3D Mission Props (`js/story.js`, `js/rpg.js`, `js/web_aaa_special_scenes.js`, `js/three_engine.js`, `js/sprites.js`, `js/game.js`, `index.html`)**:
  - **Unified 3-Tab AAA Mission Hub (`[B]` — `[1]`/`[2]`/`[3]` Tabs)**: Replaced the disconnected legacy Swiss-only dossier & career board with a globally localized 3-Tab Hub showing the player's actual active Country Flag and City:
    - **Tab 1 (`📜 CAMPAIGN & COUNTRY`)**: Rewritten 4-Act branching campaign that dynamically adapts to any city worldwide alongside the active Local Country Mission card, live Fate Log, and a 1-click `✈ PASSPORT [C]` button.
    - **Tab 2 (`⚔️ SPECIAL OPS — 10 ARENAS`)**: Added **3 new playable 3D Special Ops** — **🏯 Great Wall Beacon Defense** (`zone 153`: ignite 3 glowing 3D Ming Dynasty Signal Fire Beacons `烽火台 [E]` & defeat raiders), **⛷️ Alpine Ski Slalom Cup** (`zone 8/144`: carve 6 Giant Slalom gates in GTA 3rd-person chase cam with free skis), and **🪂 First Cliff Paraglide Run** (`zone 9`: free rental wing + 5 interactive Alpine Sky Rings) — alongside Nuclear Plant, Gotthard Bunker, Meiringen Air Base, Thun Tank Battle, Botanical Zombie Lawn, CERN LHC, and Silicon Valley AI, all with 1-click `▶ DEPLOY` and guaranteed 3D `[E]` exit portals.
    - **Tab 3 (`🌟 LIFESTYLE & SPORTS — 8 CHALLENGES`)**: Interconnected all lifestyle, sports, and combat systems (*Reef Treasure Diver*, *Limmatböötle River Captain*, *NBA 2K Streetball Champion*, *EA Sports FC Stadium Cup*, *Michelin World Gourmet*, *Bahnhofstrasse Couture*, *Counter-Strike Sharpshooter*, and *Zürich Foxtrail 3D Mystery*) with live progress bars, permanent stat/level rewards, and 1-click `▶ PLAY / GO` launchers.
  - **Visible 3D Mission Props, Fixed Open-World Coordinates & Accurate 3D Waypoints**:
    - Added live 3D mission interactables with world-space `[E]` pills: glowing orange 3D **Foxtrail Totem Pillars** (`zones 28/29/30`), glowing turquoise **CERN LHC Antimatter Console** relocated cleanly to CERN's Open-World cell `(ox+640, oz+292)` (fixing legacy unreachable `x=1580`), 3 blazing **Great Wall Signal Fire Braziers**, 3 **KKW Leibstadt Reactor Consoles** & parked free **Panzer 87 Tanks**, **Gotthard Bunker Redoubt Command Terminal**, parked **Swiss F/A-18 Hornet** on Meiringen runway, and **Prime Tower Glass Sky-Elevators**.
    - Upgraded `drawMissionWaypointArrow` to project directly through Three.js `projectWorldToScreen` for accurate 3D/1st-person/chase-camera guidance, and removed legacy soft-locks (free Paraglide Wing on Zone 9, free Ski Gear on Ski Resorts, and breaking Big Ueli's finale shield via any 3 Country Missions / Special Ops / Cantons instead of grinding all 26 cantons).
  - **Interactive Click-to-Travel 27-Country World Passport (`[C]`) & Cross-System Synergy**: Clicking any of the 27 Country Cards in `[C]` tracks that country's mission and flies you straight to its flagship city. Restaurant dining grants a 3-minute **Well-Fed Buff (`+15% DMG & +15% XP`)**, and dining, luxury outfits, scuba chests, rafting, basketball/football victories, and CS gun eliminations all feed directly into Local Country Missions, RPG Story Contracts, and Lifestyle Challenge rewards.
- **Scuba Diving (1st-Person Reef View), River Rafting / Limmatböötle & Alpine Skiing (GTA-Style 3rd-Person Chase), Walk-In Fine-Dining Restaurants, Luxury Fashion Boutiques (Bahnhofstrasse 32) & Playable 3D NBA 2K Basketball / EA Sports FC Football (`js/web_aaa_activities.js`, `js/data.js`, `js/web_aaa_characters.js`, `js/web_aaa_shop_interior.js`, `js/three_engine.js`, `js/open_world.js`, `js/sprites.js`, `js/audio.js`, `js/game.js`, `index.html`)**:
  - **🤿 Scuba Diving in Coastal, Reef & Crystal-Lake Countries**: Press **`[O]`** at waterfronts in dive-enabled nations (`US`/Hawaiʻi, `AU`, `NZ`, `JP`, `KR`, `SG`, `HK`, `AE`, `ES`, `IT`, `PT`, `FR`, `CH`, `IS`, `NO`, `SE`, `CA`, `GB`) to dive into dedicated 3D underwater biomes (*Hanauma Bay & Waikiki Coral Reef*, *Sydney Bondi Coral Sea*, *Mediterranean Amphora Cove*, *Silfra Fissure / Crystal Swiss Verzasca*, *Pacific Kelp Reef*) in default **1st-person curved dive mask view** (`[V]` toggles 3rd-person diver rig with SCUBA tank & flippers) featuring alpha-feathered additive sun god-rays, undulating sandy seabeds, staghorn/brain corals, swaying multi-frond kelp, rising regulator bubbles, animated tropical fish, gliding manta rays, sea turtles, patrolling reef sharks, interactive `[E]` sunken treasure chests, and a dive computer HUD.
  - **🚣 River Rafting / Limmatböötle & ⛷️ GTA-Style 3rd-Person Skiing Chase Camera**: Press **`[H]`** along the **Limmat** (*Limmatböötle*), **Aare** (*Aareböötle*), **Rhine**, **Seine**, **Thames**, **Huangpu**, **Han**, **Sumida**, or coastal waterfronts to launch an orange-and-yellow 3D inflatable raft with animated paddle, layered translucent foam wake rings, river current drift, `[SPACE]` paddle surge, and trailing **GTA-style 3rd-person chase camera (`updateActionChaseCamera`)**; extended the same dynamic FOV-warping GTA 3rd-person chase camera and carve-lean kinematics to Alpine skiing on snowy ski pistes (e.g., *Mount Titlis Ski Resort*, *Lake Tahoe*) while keeping `[V]` instant 1st/3rd-person switching.
  - **🍽️ Walk-In Fine-Dining Restaurants (HP & MP Multi-Course Menus)**: Added regional north-sidewalk walk-in 3D restaurants (*Kronenhalle & Zeughauskeller Zürich*, *Prime Steakhouse & Bistro*, *老正兴本帮菜馆*, *Ginza Omakase & Ramen*, *Grand Brasserie*) with bespoke `"restaurant"` 3D interiors (3-tier illuminated wine cellar backwall, silver dining cloche / crystal wine decanter / patisserie vitrine, and candle-lit white-tablecloth dining table) plus structured `[STARTER]`, `[MAIN]`, `[DESSERT]`, and `[DRINK]` courses that restore HP & MP with plating audio.
  - **👔 Luxury Fashion Boutiques & Live 3D Outfit Wardrobe**: Upgraded **Bahnhofstrasse 32 • Luxury Fashion Maison** (relocated to the sunny north Bahnhofstrasse promenade) and added global **Luxury Fashion Boutiques** featuring `"boutique"` 3D interiors (cream-and-gold marble salon, gold garment rails, gilded fitting mirror, Hermès/Chanel handbag counter vitrine, and live 360° rotating 3D try-on preview) across 12 wearable 3D designer & streetwear outfits (*Louis Vuitton*, *Gucci*, *Chanel*, *Prada*, *Moncler*, *Hermès*, *Ermenegildo Zegna*, *Burberry*, *Waikiki Aloha Silk*, *Tokyo Streetwear*, etc.) with 3D coats, scarves, sunglasses, hats, puffers, and permanent free wardrobe switching (`★ WEARING` / `EQUIP (FREE)`).
  - **🏀⚽ Playable 3D Cultural Sports Arenas (NBA 2K & EA Sports FC Style)**: Added north-sidewalk **Sports Arena (`🏀⚽ SPORTS ARENA • 2K / FC`)** portals in every city district letting players compete in **3v3 Pro Basketball** (varnished maple hardwood court, twin tempered-glass hoops & animated nets, wide NBA 2K broadcast camera, curved green-window Arc Shot Meter, poster dunks, steals & scoreboard) or **4v4 Stadium Football** (striped emerald stadium pitch, 3D goals & corner floodlights, wide EA Sports FC tele-broadcast camera, diving goalkeepers, Power Shot bar, passes/tackles & match scorebug) with cash and XP prizes.
- **Country-Legal Gun Shops, 6-Slot 装备栏 (Equipment Hotbar), Pickable Street Tools & AAA Counter-Strike 1st/3rd-Person Gunplay (`js/data.js`, `js/open_world.js`, `js/web_aaa_shop_interior.js`, `js/web_aaa_characters.js`, `js/three_engine.js`, `js/audio.js`, `js/sprites.js`, `js/heroes.js`, `js/game.js`, `index.html`)**:
  - **Real-World Country Gun Shop Legality**: Added enterable 3D Tactical Gun Shops (**Liberty Arms** in `US`, **Schweizer Waffengeschäft SIG / B&T Armory** in `CH`, **Northwoods Sporting Arms** in `CA`, and **Licensed European Sporting Armory** in `AT`/`FI`/`NO`/`SE`) ONLY in countries where civilian firearm retail is legal — strictly absent (`0`) in prohibited nations (`CN`, `JP`, `KR`, `SG`, `HK`, `GB`, `FR`, `DE`, `IT`, `ES`, `PT`, `NL`, `BE`, `DK`, `IE`, `IS`, `AU`, `NZ`, `AE`).
  - **3D Gun Shop Storefronts & Walk-In Armory Interiors**: Illuminated front-facing north-sidewalk 3D Gun Shop storefronts with sliding glass doors and backwall rifle displays leading into a dedicated `"armory"` 3D interior featuring wall-mounted 3D AWP/AK-47/M4A1-S gun racks, a glass counter showcase displaying 3D Chrome Desert Eagle, Glock-18 & tactical ammo cases, and an 11-row armory catalog (Glock-18, Desert Eagle .50 AE, MP5-SD, M4A1-S, AK-47, AWP Magnum Sniper, HE Frag Grenades, Tactical Medkits, 100 AP Kevlar Vest, and Full Ammo Refill).
  - **6-Slot Interactive 装备栏 (Equipment Hotbar) & Street Tool Pickups**: Bottom-center clickable/hotkeyable `[5-0]` + `[Q]` CS Quick-Switch equipment bar (`[5]` Primary Rifles, `[6]` Sidearms, `[7]` Karambit Knife & picked-up street tools — Baseball Bat, Steel Pipe, Crowbar, Katana, Cowbell, Toblerone, Ski Pole — `[8]` HE Frag Grenades, `[9]` Tactical Medkits, `[0]` Unarmed) with sidewalk pickable 3D tools and enemy ammo/medkit drops collected via `[E]` or `[J]`.
  - **Counter-Strike 1st-Person (`[V]`) & 3rd-Person Ballistics, Viewmodels & Audio**: Added sculpted camera-locked 3D first-person CS2 weapon viewmodels with tactical gloved hands, recoil kick, blazing HDR muzzle flash, ejecting golden brass shell casings, tilted `[R]` reload animations + circular reload progress ring, 3rd-person two-handed firearm stances, full-auto & bolt-action timing, pixel-exact 3D camera raycast hitscan with **Headshot detection (`🎯 HEADSHOT!` + metallic *dink!* audio)**, 3D glowing HDR bullet tracers, **full-screen 2.5× / 4.5× AWP Optical Sniper Scope** & tactical ADS (`RMB` / `[K]`), bouncing 3D HE Frag Grenades, Kevlar 55% armor absorption, CS2 top-right Kill Feed, procedural weapon gunfire/reload/scope/explosion audio, and a sculpted 3D Quadcopter Hunter Combat Drone rig for aerial drone squads.
- **AAA GTA-Style Driving Engine, Turbo Nitro Boost, Chase Camera & Speedometer Cluster (`js/game.js`, `js/three_engine.js`, `js/web_aaa_models.js`, `js/audio.js`, `index.html`)**:
  - Unified smooth 360° arcade-realism car physics in **both 3rd-Person Chase View and 1st-Person Cockpit View (`[V]`)**: responsive `[W/S]` throttle/ABS-braking/reverse, speed-sensitive `[A/D]` steering with visual turning front wheels, suspension acceleration squat / brake dive / corner body roll, automatic 6-speed gearbox (`R / N / 1..6`), and 2-step anti-tunneling collision safety at extreme boost speeds.
  - Added **`[SHIFT]` 🔥 Sport / Plaid Boost** calibrated to realistic **Tesla Model 3 / Model Y** acceleration curves (**0–100 km/h in ~4.6 s** normal `[W]` throttle up to 130 km/h city / 165 km/h highway, and **~2.5 s** on `[SHIFT]` boost up to 185 km/h city / 250 km/h Autobahn) with twin 3D cyan-gold afterburner exhaust flames, speed-scaled FOV warp (`46° → 68°` chase / `64° → 84°` cockpit), radial wind speed streaks, turbo spool audio (`sfxNitroBoost`), and auto-recharging Boost gauge.
  - Added **`[SPACE]` 💨 Handbrake Drift** (tail-out slip angle, billowing tire smoke, tire screech, and 3× faster Nitro recharge around corners) plus `[X]` / slow `[SPACE]` authentic dual-tone car horn (`sfxCarHorn`) and multi-gear engine RPM audio.
  - Added **GTA V Third-Person Chase Camera (`updateCarChaseCamera`)** trailing behind the car with drift showcase lag, dynamic look-ahead, auto-recentering mouse orbit, and building spring-arm collision avoidance.
  - Added a dedicated **Carbon-Glass Automotive Speedometer Cluster** (240° glowing speed arc + redline + needle, large digital `km/h` / `MPH` readout, live 6-speed gear badge, regional speed limit sign, and plasma Nitro bar) docked cleanly beside the minimap with zero HUD overlap.
- **Photorealistic Optical 3D Water Engine (`js/web_aaa_shaders.js`, `js/three_engine.js`)**:
  - Upgraded lakes, rivers, bays, oceans, and tropical beaches to subdivided `36×28` 3D Gerstner-wave meshes with 7-octave wind-gust normals, real Poly Haven HDRI equirectangular sky/cloud/sun reflections (`uSkyMap`), Beer-Lambert exponential depth absorption, refracted submerged pebble/sand shoals with dual-layer Voronoi caustics, backlit wave-crest subsurface scattering (SSS), animated lapping shoreline surf foam, ocean whitecaps, and HDR sun glitter paths.
  - Added seamless multi-tile harbor/lake shorelines, wet stone quay splash lines, cast-iron waterfront railings, weathered timber ferry piers with pilings & warm lanterns, coastal granite boulders, and living animated 3D sailboats & lake ferries bobbing on real Gerstner swells with foamy V-wakes.
- **Universal First-Person View Everywhere (`js/three_engine.js`, `js/game.js`, `index.html`)**:
  - Toggleable **all the time everywhere** via **`[V]`** (with `[Q]` alias and the bottom-left **`👁️ 1ST PERSON [V]`** pill) across on-foot exploration, B1 underpasses, 2F rooftops, all 12 special arenas, **PubliBike** (with 3D turning handlebars, bell & front basket), **E-Scooter** (with 3D T-bar & glowing digital display), **Mobility Car** (full LHD/RHD 3D cockpit, turning wheel & painted hood), live **Trams/Trains/Buses** (panoramic front cab view), ski lifts, skiing, swimming, paragliding, Tank, and Fighter Jet — with smooth 360° `[W/S]` + `[A/D]` controls and mouse-drag free look.
- **Authentic Global 3D Road Signage System (`js/open_world.js`, `js/three_engine.js`)**:
  - Added double-sided overhead highway gantries with real directional destinations, lane arrows, and split exit panels (`Ausfahrt`, `Sortie`, `Uscita`, `EXIT`, `出口 EXIT`, `출구 EXIT`, `Salida`, `Afrit`, `Avkjøring`, `Avfart`, `Liittymä`, `مخرج EXIT`) — including automatic 3-language Swiss Canton detection (DE/FR/IT).
  - Added roadside off-ramp exit signs, highway on-ramp entrance signs, Alpine tunnel portal gantries, authentic regional city entrance `Ortstafeln` (Swiss Blue, German Yellow, French Red-Border, Chinese Blue, US Green), and eye-level intersection street-name & directional `Wegweiser` guideposts.

### Changed & Fixed
- **Multi-Track Quad-Rail (`Vierspur`) Heavy-Rail Corridors & Zero-Wait Train Separation (`js/open_world.js`, `js/three_engine.js`)**:
  - Widened parallel heavy-rail track spacing from `30px` (`19 / 49`, which was narrower than the `39px` train conflict width and forced opposing trains to brake/wait for each other) to **`36px` center-to-center** (`16 / 52`) with matching `30px`-wide 3D train hulls (`halfWid = 15`), giving a clean `6px` ballast clearance between passing trains.
  - Added full **4-Track Quadruple Mainlines (`16 / 52 / 88 / 124`)** across all multi-train rail corridors (Zürich HB `Gleisfeld`, Shanghai Maglev + Fuxing HSR + Metro, Beijing Chang'an, Tokyo, Paris, London, NYC, Munich, etc.) with automatic per-corridor **Local (`Pair 0: 16/52`) vs. Express (`Pair 1: 88/124`)** track-pair assignment & terminus turnaround preservation so Express trains blast right past local trains in both directions without ever waiting or colliding.
  - Grade-separated Shanghai's perpendicular N-S elevated rail viaducts (`+46px` above E-W elevated viaducts) and N-S/E-W underground bores (`-52` vs `-24`), synced all 3D rail ballast beds, steel rails, overhead catenary gantries, safety fences, level-crossing boom gates, and adjacent city/chalet building setbacks (`0` waits, `0` overlaps, `0` building hits across 1,200-tick multi-region simulations).
- **AAA Live-Driven Car Exterior, Chase Camera, Elevated Viaduct Width Sync & Highway Ramp Polish (`js/web_aaa_models.js`, `js/three_engine.js`, `js/open_world.js`, `js/game.js`, `js/heroes.js`)**:
  - **Fixed Viaduct Physics vs. 3D Deck Width Mismatch Across US/CN/INTL Cities**: Synced 3D viaduct decks, ramps, T-junction hubs, flyover piers, ground road asphalt, traffic-light masts, highway gantries, and ramp portals 1:1 with `getLocalRoadWidthSpec(regionId)` (`436×388` US/CN, `380×352` INTL, `338×308` EU) + full-ramp inset parapet containment & concrete center Jersey median physics — completely eliminating floating over grass or clipping through gantry posts on Shanghai, Beijing, Bay Area, and US/Asia elevated expressways.
  - **Sculpted Wide-Stance Sports Sedan & Rear Fascia Overhaul**: Re-proportioned sedans (`36.2W × 32.4H`) and SUVs with muscular rear fender haunches, tapered fastback greenhouse, smoked recessed taillight housing + razor-thin LED lightbar + dual outer brake clusters + white reverse LED pips + rear-glass CHMSL 3rd brake light + flush carbon trunk lip spoiler + wide matte-carbon rear diffuser + twin brushed-chrome tailpipes aligned with twin Nitro exhaust flames, snugly recessed Ferrari `.GLB` front plates, and hid `heroXrayRing` underneath driving cars.
  - **Cinematic Low-Profile GTA Chase Camera & High-Clearance Portals**: Lowered Chase Cam framing (`baseHeight = 56`, `lookAhead = 92..150`) with smooth ramp elevation interpolation and full district + countryside building spring-arm checks; raised overhead ramp portals (`postH = 144`) and highway gantries (`postH = 112`) strictly above Chase Cam sightlines so climbing ramps never clips overhead signs.
  - **Driving Physics, Street Obstacles, Enemy Clearing & HUD Polish**: Added smooth glancing guardrail wall-slide deflection, Tesla Model 3 Performance / Model S Plaid acceleration (~3.6s / ~2.0s 0–100 km/h) with instant `[S]` reverse engagement, removed unrendered phantom 2D street island collision boxes in Zürich, tightened lake/harbor shoreline clamping, grounded non-water hydro-fly enemies so none float over dry streets, had street enemies step aside instead of crowding the Chase Camera, fixed clean PVG airport landside `?drive=1` spawn, hid the pedestrian `2F/B1` floor pill while driving, refined 1st-person cockpit wheel/speedometer clearance, and synced the EN/DE/ZH footer control bar legend.
- **Real-World Legal Driving Lanes, Strict Traffic-Light Compliance & Clear Highway Entrance/Exit Portals (`js/open_world.js`, `js/three_engine.js`, `js/game.js`)**:
  - Fixed N-S bus, tram, and bike lane parity (`busS=508/busN=548`, `tramS=588/tramN=632`, `ebikeW=479/ebikeE=801`) and added `isLeftHandTrafficRegion` / `getLegalCarLanes` so 100% of cars, vans, taxis, Waymos, buses, trams, and bikes strictly follow **Right-Hand Traffic** in Switzerland/EU/US/China/Korea/Canada/UAE and **Left-Hand Traffic** in UK/Japan/Hong Kong/Singapore/Australia/New Zealand/Ireland, with painted asphalt directional arrows on every lane and Mobility bay cars facing legal traffic flow.
  - Upgraded intersections to **4-corner real-world cantilevered 3D traffic signals** directly above all 4 crisp white `Haltelinie` stop bars (`492 / 838 / 276 / 720`) with visored optical lenses facing straight toward oncoming drivers, a realistic 16s signal cycle, a live Speedometer HUD traffic-light indicator, and **100% strict red/amber stop compliance** for ALL civilian cars, delivery vans, city buses, taxis, and Waymos.
  - Upgraded highway ramps with full-width **3D Entrance (`▲ EINFAHRT / ENTRANCE / 入口`) & Exit (`↗ AUSFAHRT / SORTIE / EXIT / 出口`) Overhead Portals**, green overhead ON-RAMP lane-open markers, red `⛔ NO ENTRY` wrong-way signs on opposing off-ramps, yellow-black crash-cushion gore noses, and physical **3D concrete center Jersey median barriers** dividing opposing highway traffic.
- **Restored Authentic 3D Regional Vehicle License Plates, Brand Emblems, Side Liveries & Delivery Vans (`js/iso_world.js`, `js/web_aaa_models.js`, `js/three_engine.js`, `js/game.js`)**:
  - Fixed 3D license plate texture sizing (`256×72` long EU/CH/CN/KR/SG & `204×84` short US/CA/JP/HK/DXB full-bleed 4×-supersampled retroreflective plates instead of miniature 8.6px stamps) and recessed dark bumper plate housings placed cleanly proud of every bumper across all cars, SUVs, Cybertrucks, London Black Cabs, supercars, delivery vans, Mobility/car-share rentals & bay cars, live street taxis, Waymos, and wheeled city buses.
  - Enhanced regional license plate emblems across all 36+ global cities & 26 Swiss cantons (Swiss Cross + Canton Coats-of-Arms, EU blue band + star ring + country codes `D/F/I/NL/B/E/P/A/UK/...`, FR/IT dual bands, DE TÜV dots, China blue & New-Energy emerald gradient `沪A/沪AD/浙A/浙AD/浙B/浙BD/京A/京AD`, authentic 2-row Japan `品川/なにわ/京都 330`, Korea `KOR` + Hangul, US `CALIFORNIA` / `NEW YORK` / `HAWAIʻI` rainbow, Canada `ONTARIO` / `BC`, UK & HK white front / yellow rear, SG black, AU `NEW SOUTH WALES`, Dubai UAE flag).
  - Restored 3D hood & rear trunk car brand emblems (`BMW`, `Mercedes`, `Audi`, `Porsche`, `Tesla`, `VW`, `Ferrari`, `Lamborghini`, `BYD`, `Xiaomi`, `NIO`, `Toyota`, `Hyundai`, `Mini` + twin bonnet stripes), dedicated 3D **Tesla Cybertruck** & **London Black Cab** bodies, **Waymo** LiDAR & door wordmarks, illuminated `TAXI` roof boxes & checker door ribbons, **Swiss Mobility** / **Zipcar** door liveries, and all 14 global delivery van liveries (`Die Post`, `Migros`, `Coop`, `DHL`, `SF 顺丰`, `JD 京东`, `Yamato`, `Amazon Prime`, `FedEx`, `UPS`, `USPS`, `La Poste`, `Royal Mail`, `DPD`).
- **Car Driver Protection, Run-Over Physics & Single-Car Rental Bay Sync (`js/game.js`, `js/three_engine.js`)**:
  - Sealed car cabin protection: while driving inside a car (`inMobilityCar`), enemies outside cannot damage, stun, dizzy, slow, or knock down the driver — enemy blows and projectiles spark off the chassis instead.
  - Physical car-vs-enemy collision & run-over physics: enemies surround and physically block a stopped or creeping car along its true oriented bounding box (OBB) without clipping inside the cabin; accelerating or driving into non-tank ground enemies runs them over with velocity-scaled damage, knockdown launch, lateral hood deflection, sparks, and subtle impact drag (while 60-ton enemy tanks physically block passenger cars).
  - Eliminated duplicate rental cars: renting a Mobility / Regional Car-Sharing car from a street bay hides the bay's original 3D display car (`bayCar.mesh.visible = false`, excluded from static InstancedMesh merging) and updates the stall pill to `BAY (CAR OUT)` both while driving and while parked on the street, spawning the drivable car directly from that bay stall.
- **Authentic 3D Bicycle & E-Scooter Rider Kinematics (`js/web_aaa_characters.js`)**:
  - Locked both hands onto the handlebars with natural forward cycling posture and smooth pedaling legs on PubliBike (and upright staggered deck stance gripping the T-bar on E-Scooters) instead of running arm-swing animations.
- **Restored 3D Bike / E-Scooter Rental Docks & Mobility Car-Sharing Bays (`js/three_engine.js`, `js/web_aaa_characters.js`, `js/game.js`)**:
  - Built full 3D regional Bike-Share & E-Scooter docks (illuminated kiosk, 3 sculpted bicycles with front baskets, and 2 electric kick-scooters) and 3D regional Mobility / Car-Sharing bays (reserved painted parking stall, illuminated sign pylon, EV charger, and sculpted parked rental car) in every city district and airport landside boulevard.
  - Added distinct 3D ridden & parked Bicycle (`PubliBike`) vs. standing Electric Kick-Scooter (`E-Scooter`) models, regional rental car colors/plates, and world-space 3D labels (`[V]/[E]` for Bike/E-Scooter, `[G]/[E]` for Mobility Car & parked personal rides).
- **Vehicle-Only Highways & Expressways (`js/open_world.js`, `js/game.js`)**:
  - Blocked characters on foot, PubliBikes, E-Scooters, foot enemies, and harmless pedestrians from entering vehicle-only highways, Autobahns, elevated expressway on-ramps, motorway tunnels, and over-water highway bridges across all 38 global regions — while keeping city streets, Europaallee, Golden Gate Bridge pedestrian walkways, and ground-level walkways *underneath* full-height elevated viaducts freely accessible.
  - Prevented stepping out of a Mobility Car (`[G]` / attack keys) or Tank while driving on a vehicle-only highway/expressway, with localized EN/DE/ZH guidance to drive off to a city street first.
  - Preserved full vehicle driving access across all highways, 2-level flyover interchanges, bridges, and tunnels when driving a rented Mobility Car or Tank.

### Removed
- Removed `js/web_aaa_gta_systems.js`, `[G] 🚗 HIJACK / DRIVE CAR` civilian carjacking prompts and commandeering logic, 5-star police wanted levels, pursuit police cruisers, and pursuit police helicopters across `index.html`, `js/game.js`, and `js/three_engine.js`.
- Preserved legitimate self-driven Swiss **Mobility Car Sharing**, **PubliBike**, and **E-Scooter** rentals (dock-based rental & `[G]` park/re-enter).

---

## [10.1.0] — Hardware Three.js r172 WebGL 3D Engine, CC0 Photorealistic Real-Asset Pipeline (1K PBR, Float HDRI, Sculpted `.glb`/`.gltf`), Google Street View Global Public Transit & Landmarks, GTA Spring-Arm Street-Level Camera & `file://` Safe Fallback

### Added
- **Unified Always-On Three.js `r172` Hardware 3D WebGL Engine (`js/three.min.js`, `js/three_loaders.js`, `js/three_engine.js`, `js/web_aaa_shaders.js`)**:
  - Upgraded from 2D Canvas to an always-on Three.js `r172` 3D engine with `AgXToneMapping`, `SRGBColorSpace`, 2048×2048 zoom-fitted `PCFSoftShadowMap`, half-resolution 8-tap separable Depth GTAO/SSAO, quarter-resolution selective HDR Bloom, FXAA, animated Fresnel GLSL water, and dark glossy rain-puddle reflections.
  - Added GPU `InstancedMesh` static chunk batching and time-budgeted incremental chunk streaming (`<= 6.5 ms/frame`) for smooth 60 FPS open-world exploration across all 38 global regions.
  - Replaced legacy 2D/2.5D view toggles with an expanded bottom-left 3D Angle & Pitch pill (`[⟲] [3D 45°] [⟳] | [▲] [▼]`) featuring **GTA-style spring-arm building-collision avoidance** and dynamic street-level FOV widening (`34°` → `44°`).
- **100% Offline-Bundled CC0 Photorealistic Real-Asset Pipeline (`js/web_aaa_assets.js`, `assets/`, `js/draco/`)**:
  - Bundled **39 Poly Haven CC0 photographic 1K PBR maps** (`Diffuse`, `Normal`, `Roughness`) across 13 real-world materials (`asphalt`, `pavers`, `cobble`, `plaster`, `concrete`, `brick`, `roof_clay`, `roof_slate`, `gravel`, `grass`, `denim`, `cotton`, `leather`).
  - Bundled **3 real floating-point 1K `.hdr` environment skies** (`day.hdr`, `dusk.hdr`, `night.hdr`) loaded via `RGBELoader` + `PMREMGenerator` for realistic sky/sun specular reflections across cars, glass towers, windshields, wet asphalt, and steel rails.
  - Bundled **5 sculpted `.glb`/`.gltf` 3D models** (`ferrari.glb` with offline Draco WASM, `delivery_truck.glb`, `soldier.glb` with Mixamo `Idle`/`Walk`/`Run` skeletal animation, Poly Haven cast-iron `street_lamp`, and weathered `park_bench`).
  - Added automatic `location.protocol === "file:"` zero-CORS procedural 3D PBR fallback so opening `index.html` locally via `file://` renders cleanly while `http://` and GitHub Pages (`https://*.github.io`) automatically load all photographic textures, Float `.hdr` skies, and `.glb`/`.gltf` models.
- **Google Street View Global Public Transit Vehicles (`js/three_engine.js`)**:
  - Built sculpted `ExtrudeGeometry` aerodynamic front cowls (`tramNose`, `bulletNose`, `busCab`), raised wooden clerestory roofs, ribbed metallic HVAC roofs, and authentic operator front/side liveries across **30+ global transit networks**: Zürich VBZ Flexity, Swiss PostAuto (red roof brow + Posthorn), SBB IC2000 Double-Deck (charcoal/silver + red doors + Swiss-cross nose), London New Routemaster (diagonal staircase glass), Paris RATP, Berlin BVG yellow double-decker, Munich MVG, Frankfurt VGF, Vienna, Amsterdam GVB, Oslo SL18, Helsinki HSL, Barcelona TMB, Lisbon Tram 28, Milan Vintage Tram 1, DB ICE 4, TGV inOui, Shinkansen N700S, JR Yamanote E235, CR400AF Fuxing, Hong Kong Ding Ding double-decker tram, Seoul Blue Bus & KTX, Kyoto City Bus, Singapore SBS double-decker, Dubai Metro, Sydney Light Rail, Honolulu TheBus rainbow stripe, San Francisco burgundy/teak Cable Car, pearl-white Waymo Jaguar I-PACE SUV with glowing cyan rooftop LiDAR dome, NYC MTA & R211 Subway, SF BART, Caltrain, Vancouver SkyTrain, and Toronto TTC.
- **Google Street View Storefronts, Sidewalk Props, 60+ Landmarks, 25+ Stations, 12 Special Scenes & Walk-In 3D Shop Interiors (`js/web_aaa_models.js`, `js/web_aaa_landmarks_stations.js`, `js/web_aaa_special_scenes.js`, `js/web_aaa_shop_interior.js`, `js/web_aaa_characters.js`, `js/web_aaa_gta_systems.js`)**:
  - Added ground-floor retail display arcades, slanted striped canvas awnings, and city-signature props (London crimson K6 phone boxes, Paris `Colonne Morris` columns, Swiss `Brunnen` fountains & Post mailboxes, Tokyo vertical glowing Kanji blade signs, NYC subway globe-lamp posts, Chinese boulevard lanterns).
  - Upgraded all 25+ train stations and 60+ landmarks with photographic sandstone/limestone/granite/brick/slate/terracotta PBR — including Neo-Renaissance 3-arch **Zürich Hauptbahnhof**, Gothic fluted **London Big Ben**, alpha-cutout wrought-iron **Tour Eiffel**, and continuous sweeping catenary suspension cables on the **Golden Gate Bridge**.
  - Upgraded all 12 special arenas (including Great Wall cobble battlements & Ming watchtowers, Titlis/Lake Tahoe ski lifts, Hallenbad 50m pool, Gotthard Bunker), B1 underground concourses, 2F rooftops, and 3D walk-in shop interiors with live waving 3D shopkeepers.

### Fixed
- **Zero OBB Collisions & 100% Track-Aligned Transit Across All 38 Regions (`js/open_world.js`, `js/three_engine.js`)**:
  - Added unified `FLEET_CORRIDOR_MAP` and `registerFleetTrackCorridors` ensuring `0` off-track trains/trams and `0` car/tram OBB overlaps across 10,000 simulated ticks, fixed Swiss Kreisel roundabout radii, moved traffic lights onto sidewalks, and ensured cyclists render as 3D bicycles with riders.

---

## [3.2.2] — True-WGS84 `28×26` SF Bay Area Expansion (All 5 Real Usable Bridges, North-of-SF Golden Gate Bridge, Alcatraz, Treasure Island & 4 New Bay Hubs) + Solid City & Countryside Building Wall Collision

### Added
- **True-WGS84 `28×26` SF Bay Area Open-World Expansion (`35,840 × 27,040`, 18 Bay Hubs — `js/data.js`, `js/iso_world.js`, `js/open_world.js`, `js/game.js`)**:
  - Added **4 new Bay Area hubs** (`ZONES[149..152]`, 153 zones total): **Marin Headlands & Sausalito (Zone 149)** directly north of SF across the Golden Gate Strait, **UC Berkeley & Sather Tower Campanile (Zone 150)**, **Oakland Downtown & Lake Merritt / Tribune Tower (Zone 151)**, and **Oakland Int'l Airport `OAK` (Zone 152)** with its bespoke multi-terminal architecture (`47` unique airports total), open-air Bayfront `RWY 12/30`, BART Coliseum Connector, and Americas flights.
  - Built **all 5 real walkable & drivable elevated (`wy = 44`) Bay Area bridges**:
    1. **US-101 Golden Gate Bridge (`(5, 6)` South Span & `(5, 5)` North Span)**: Positioned accurately **NORTH of SF Presidio `(5, 7)`** running **North–South** across open Golden Gate Strait water into **Marin `(5, 4)`**, featuring **Fort Point (1861)** brick arch beneath the south approach, twin `368px` stepped Art Deco International Orange towers, continuous parabolic cables, overhead portal struts, and live **Golden Gate Transit Bus 130**.
    2. **I-80 SF–Oakland Bay Bridge (`(9..12, 7)`)**: Western twin-tower silver suspension span with animated night **"Bay Lights"** LEDs, dry green **Yerba Buena / Treasure Island `(10, 7)`**, iconic white 525-ft single-tower Eastern SAS span, Oakland approach, and live **AC Transit Line F** + continuous vehicle crossings into Oakland.
    3. **I-580 Richmond–San Rafael Bridge (`(6..11, 2)`)**: 6-tile teal cantilever truss across San Pablo Bay linking Marin ↔ UC Berkeley.
    4. **CA-92 San Mateo–Hayward Bridge (`(10..17, 15)`)**: 8-tile mid-bay crossing linking Half Moon Bay / San Mateo ↔ Hayward / I-880.
    5. **CA-84 Dumbarton Bridge (`(15..19, 17)`)**: 5-tile South Bay crossing linking Meta HQ Menlo Park ↔ Tesla Fremont HQ with live **Dumbarton Express** buses.
  - Added **Alcatraz Island `(8, 5)`** (`drawIsoAlcatrazIsland3D`) with cellhouse and rotating lighthouse beam in Central SF Bay, **16 real Bay Area mountain ranges** (*Mt. Tamalpais, Muir Woods, Marin Headlands, Twin Peaks, San Bruno Mtn, Santa Cruz Mtns, Black Mtn, Loma Prieta, Berkeley Hills, Oakland Hills, Mt. Diablo, Mission Peak, Sunol, Mt. Hamilton, Diablo Range*), and a **1:1 `28×26` Bay Area Minimap**.

### Fixed
- **Solid City & Countryside Building Wall Collision for Pedestrians, Dogs, Heroes & Enemies (`js/open_world.js`)**:
  - Eliminated pedestrian wall-clipping across all inland districts (including Zhujiajiao `课植园 KEZHI ANCIENT GARDEN`), Europaallee corridor, and countryside terrain via `isPedestrianBlockedAt`, road-width-adapted building-free sidewalk spawns, per-frame wall-reversal, and `28px` leash clearance for dogwalkers.
  - Unified all countryside 3D buildings (Bay Area Silicon Valley glass tech offices and Swiss Mittelland Alpine farmhouse chalets) under a single source of truth (`getCountrysideBuildingBlocks`) shared by rendering, `resolveOpenWorldBuildingCollision`, and `isPedestrianBlockedAt`, added front glass/timber entrance doorways, and moved countryside lawn pedestrians cleanly onto open front lawns.

---

## [3.2.1] — Complete 31-City Global Metropolis Audit (462 Districts, 429 Transit Lines, 46 Bespoke Airports, 3D Universities/Hospitals/Company HQs), Full Shanghai & Beijing Subway/HSR/Viaduct Networks, Proportional 60×38 Switzerland, Highway Visibility & Airport Airside Encapsulation

### Added
- **Complete 31-City Global Metropolis Scale-Up & Civic Institution Audit (`js/open_world.js`, `js/iso_world.js`)**:
  - Scaled every cramped `7×5` world city up to spacious real-geography open-world grids (`9×6`, `9×7`, `10×7`, `10×8`, `11×8`, `11×9`) totaling **462 districts** with authentic city shapes (including NYC's full 5-borough silhouette: Manhattan, Brooklyn, Queens, The Bronx & Staten Island) and **429 complete official metro/rail/tram/ferry lines** (zero orphan districts, zero single-stop stub lines, zero coordinate collisions).
  - Added **8 secondary metropolitan airports** (`LGA` LaGuardia, `LCY` London City, `ORY` Paris-Orly, `NRT` Tokyo Narita, `GMP` Seoul Gimpo, `YTZ` Billy Bishop Toronto, `LIN` Milano Linate, `BMA` Stockholm Bromma) with dedicated multi-terminal 3D architectures, skybridge links, and authentic runway tags — expanding the bespoke global airport catalog to **46 real airports**.
  - Built 3 new full-block 3D architectural renderers (`civic_university` academic quadrangle + Ionic portico + copper dome, `civic_hospital` clinical tower + red ambulance canopy + blinking `+` beacon + rooftop `H` helipad, and `civic_company_hq` terraced corporate tower with brand-accented crown) and populated **60 University hubs, 40 Hospital hubs, and 103 Major Company HQ hubs** across all 31 world cities, **Switzerland** (*USZ/UZH Zürich, Inselspital/Uni Bern, Novartis & USB Basel, HUG/UniGE, UBS/Swiss Re, ABB, Nestlé & Uni Fribourg*), and the **SF Bay Area** (*UCSF Medical Center, OpenAI/Anthropic SF, Stanford University & Stanford Health Care*).
- **Shanghai Full 22-Line Metro Linemap, 7 HSR Stations & 4-Ring + 申字形 Expressways (`js/open_world.js`, `js/iso_world.js`, `js/data.js`, `js/vehicles.js`)**:
  - Expanded Shanghai (`11×8`, 30 hubs) with all **22 official lines** (`MAG`, `APX`, `JS`, `M1–M18`, `PJ`, closed `M4` loop), all **7 High-Speed Rail hubs** (*Hongqiao, Shanghai, South, Songjiang, West, Baoshan, Oriental Hub*), Fuxing CR400BF trains, full 4 concentric ring roads (`内环`, `中环`, `S20 外环`, `G1503 绕城高速`) + `延安高架` + `南北高架` with authentic Chinese 3D highway gantries, and full-block 3D civic institutions (*Ruijin, Huashan & Zhongshan Hospitals, Fudan, SJTU, SMIC/Alibaba, Ctrip/PDD, NIO/SAIC*).
- **Beijing `11×9` Metropolis: Dual Airports (`PEK` + `PKX`), 7 HSR Hubs, 27-Line Subway & 5 Ring Expressways (`js/open_world.js`, `js/iso_world.js`, `js/data.js`, `js/vehicles.js`)**:
  - Expanded Beijing to `11×9` (28 hubs) featuring **Beijing Capital (`PEK`)** & **Daxing Starfish (`PKX`)**, all **7 HSR stations**, all **27 official subway lines** (including closed `L2` & `L10` loops), **5 concentric square ring expressways** + `长安街` + `G1/G2/G4/G6/S12/S3501`, and civic landmarks (*Peking Union Medical College Hospital, PKU Third Hospital, Tsinghua/PKU, Baidu/ByteDance, Meituan/Alibaba, JD/Xiaomi, ICBC/Sinopec*).
- **True-Proportion `60×38` WGS84 Switzerland Map (`js/open_world.js`, `js/iso_world.js`)**:
  - Upgraded Switzerland's unified open world to a true WGS84-proportional `60×38` (`76,800 × 39,520`) grid with authentic national border polygon and subtle canton borders: **Kanton Zürich** occupies its true compact North-Central footprint (placing **Google Hürlimann-Areal** accurately in North-Central Zürich rather than the center of Switzerland), while **Graubünden, Bern, Valais, Vaud & Ticino** scale proportionally to their real geographic areas.

### Fixed
- **Highway Enemy Occlusion Fix (`js/open_world.js`, `js/game.js`)**: Added ramp layer tracking (`roadLayer`/`roadWy`), cross-tile West/South seam combat-actor sorting guards, and lower foreground ramp/lawn layering so enemies are never hidden behind elevated highways or on-ramps.
- **Global Airport Airside Encapsulation (`js/open_world.js`, `js/iso_world.js`, `js/game.js`)**: Enclosed all 46 airports and multi-tile airfield expansions with 3D security perimeter fences (`drawIsoAirportSecurityFence3D`) and solid airside collision exclusion so zero civilians, street cars, or enemies ever wander onto active aprons or runways.

---

## [3.2.0] — Monumental Full-Block Landmarks (84 Icons), Expanded Switzerland/Bay Area/Barcelona Maps, Ski Resorts & Live Lifts, Silicon Valley Campuses, Complete Gaudí Barcelona, Oslo Bjørvika & Zürich Skylines

### Added
- **3D Alpine & Sierra Nevada Ski Resorts with Live Rideable Gondolas & Chairlifts (`js/open_world.js`, `js/iso_world.js`, `js/game.js`, `js/vehicles.js`, `js/data.js`)**:
  - Restored and upgraded **Mount Titlis 3,020m Ski Resort (Zone 8)** with valley gondola stations across Alpine hubs (*Engelberg, Kriens, Zermatt, St. Moritz*), live rideable **Titlis Rotair 3D Gondola**, **Ice Flyer 4-seat Ski Chairlift**, complimentary resort ski rack, and Giant Slalom race gates.
  - Added **Lake Tahoe Ski Resort (Zone 144)** with live **Heavenly Gondola & KT-22 Chairlift**, plus **Half Moon Bay (Zone 142 — Mavericks & Lighthouse)** and **Mission Peak (Zone 143 — 2,517 ft hiking summit pole & interactive photo)** in the expanded **SF Bay Area (`18×16`, `23,040×16,640`)**.
- **Expanded `42×26` Switzerland (`53,760×27,040`), Organic Curved Swiss Roads & 46 Real-Life Swiss Train Stations (`js/open_world.js`, `js/iso_world.js`)**:
  - Expanded Switzerland's unified open world with winding/curved Swiss roads, sweeping L-bends, and curved elevated Autobahns where vehicles smoothly steer with the road geometry.
  - Modeled **all 46 Swiss train stations** after their real-life facades — including curved Ticino-granite **Bahnhof Enge**, **Stadelhofen** (Calatrava), **Aarau** (*Wolke*), **Chur** (*Postautodeck*), **Interlaken Ost**, **St. Moritz**, **Zermatt**, **Bellinzona**, **Neuchâtel**, **Olten**, **Montreux**, **Lausanne**, **Baden 1847**, **Brig**, **Thun**, **Sion**, **Glarus**, **Rapperswil**, **Arth-Goldau**, **Altdorf**, **Locarno**, and **Liestal**.
- **Authentic Zürich Architectural Overhaul (`js/iso_world.js`, `js/open_world.js`)**:
  - Separated **Google Zürich Europaallee** (3-tile corridor alongside a 4-track SBB *Gleisfeld* & overhead catenary bridges featuring all 7 buildings `EUR-A1, B, D, E, F, G, H`, Sihlpost, PH Zürich, Baufeld C, Frame Cinema & 25hours Hotel) from **Google Hürlimann-Areal (Zone 148)** near Bahnhof Enge.
  - Rebuilt **Opernhaus Zürich** (Fellner & Helmer 1891 cream-white Neo-Baroque palace, convex Pizrog slate corner domes, composer bust niches, paired Corinthian columns, triangular pediment & Sechseläutenplatz Vals quartzite paving) and **ETH Zürich Hauptgebäude** (Semper/Gull Berner sandstone Renaissance Revival palace, dark weathered-bronze cupola dome & gilded 1868 Polyterrasse candelabras).
  - Upgraded **Flughafen Zürich "The Circle" & "Der Park"** (Riken Yamamoto's curved overhanging glass crescent, slender white concrete columns, glass-roofed internal *Gassen* & Butzenbüel hillside park) and built **ETH Hönggerberg Science City** (*HCI comb labs, HIT E-Science Lab, HPH Steiner Physics Pavilion & Student Village*).
  - Built freestanding multi-tower skylines with walkable plazas at **Bahnhof Oerlikon** (*Andreasturm 80m, Franklinturm 80m, Credit Suisse Towers 90m/72m, Oerlikon One 85m, SkyKey 63m*) and **Bahnhof Altstetten** (*Dominique Perrault's 3 Vulcano 80m towers, West-Link, Baslerpark, Labitzke & Altstetten West*).
- **Monumental Full-Block Landmarks Engine (84 Hand-Crafted Icons) & Multi-District Global Sightseeing (`js/iso_world.js`, `js/open_world.js`)**:
  - Eliminated all miniature statue + side-shop hacks across every city — Tour Eiffel (560px), Roche Tower (454px), Prime Tower (394px), Burj Khalifa (594px), Empire State, Big Ben, Colosseum, Duomo, Tiananmen, BoC HK, Tokyo Tower, Marina Bay Sands, Salesforce Tower, Apple Park, Grossmünster, Basler Münster & all other landmarks occupy full city blocks with integrated walk-in `[E]` entrances.
  - **Expanded Barcelona (`9×6`, 12 districts)** with the complete **Antoni Gaudí** collection (*8-spire Sagrada Família, Casa Batlló, Casa Milà / La Pedrera, Park Güell with Gingerbread Gatehouses / El Drac / Hypostyle Hall / Serpentine Bench, Casa Vicens, Palau Güell, Torre Bellesguard*) plus *Casa Amatller, Hospital de Sant Pau, Catedral Gòtic & La Boqueria, Torre Glòries, W Barcelona "Hotel Vela", Mirador de Colom, MNAC & Magic Fountain, Spotify Camp Nou, and Tibidabo*.
  - **Oslo Bjørvika Masterplan**: Monumental full-scale **Oslo Opera House** (Snøhetta marble glacier peninsula), **New MUNCH Museum "Lambda"** (20°-leaning corrugated aluminum waterfront tower), **6 separate freestanding Oslo Barcode high-rises** with walkable *stikkveier* alleys (*Visma, MVRDV DNB Pixel-Brick, Deloitte Iceberg, KLP, PwC, MAD Timber*), plus *Holmenkollen Ski Jump, Royal Palace & Vigeland Monolith* — and fixed waterfront bridge-parapet clearance globally.
  - Added **45 bespoke multi-district sightseeing landmarks** across **Paris, London, Rome, NYC, Tokyo, Beijing, Hong Kong, Dubai, Singapore, Sydney, Berlin, Milan, Vienna & Amsterdam** (zero duplicate landmarks across all 31 world cities).
- **Silicon Valley Tech Campuses, Shanghai Cultural Landmarks & True Mountain Scale (`js/iso_world.js`, `js/open_world.js`, `js/data.js`)**:
  - Built multi-building Silicon Valley tech campuses: **Googleplex / Gradient Canopy / Bay View**, **Apple Park / Steve Jobs Theater / Visitor Center**, **Meta HQ (MPK 20/21)**, **Tesla HQ / Gigafactory / Supercharger**, and **NVIDIA Endeavor / Voyager / AI Lab** (and removed misplaced Cupertino airport geometry).
  - Rebuilt **Shanghai Lujiazui** as 3 full-scale enterable skyscrapers (*Shanghai Tower 632m, SWFC 492m, Jin Mao 420m & Oriental Pearl*), added **Jing'an Temple, Fudan University, SJTU, Shanghai Disneyland, LEGOLAND, Yuyuan Garden, Xintiandi, Nanjing Road Pedestrian Street, and Zhujiajiao Ancient Water Town**, aligned the N-S **Huangpu River** Puxi/Pudong divide, and removed shipping-river swimmers.
  - Scaled all mountains (incl. **Uetliberg 871m** with authentic TV tower) to monumental `460–820px` wilderness massifs with zero road/rail/car overlaps.

### Fixed
- Fixed a `ReferenceError: fromZone is not defined` bug in the gondola transit cutscene HUD (`js/vehicles.js`).
- Fixed curved-waypoint yield race in `updateOpenWorldTrams` so trams cleanly brake and hold heading when yielding.

---

## [3.1.0] — Global City Ransom Rebrand, 37 Real Multi-Terminal Airports, Global Street-View Streetscapes, Open-World Flights/Rail & 27 Country Missions

### Added
- **Global City Ransom Rebrand & New World Emblem (`index.html`, `js/game.js`, `js/sprites.js`, `js/heroes.js`)**:
  - Officially renamed from *Limmat City Ransom* to **Global City Ransom** with a brand-new custom global emblem/logo replacing the Swiss-only flag icon, plus **Hong Kong** added as a front-page selectable starting city.
- **37 Bespoke Real-World Multi-Terminal International Airports (`js/iso_world.js`, `js/open_world.js`)**:
  - Replaced identical generic airport boxes with **37 unique real-life 3D terminal architectures** — including **Dubai DXB T3** titanium wing & gold ribs, **Shanghai PVG T1/T2** double gull-wing beam-string roof + magnolia **S1/S2 Satellite**, **Singapore Changi Jewel** toroidal diagrid glass dome with animated 40m Rain Vortex waterfall, **Beijing PEK T3** Foster crimson-gold dragon roof with triangular dragon-scale skylights, **Hong Kong HKG T1** Foster parallel barrel vaults, **London Heathrow T5** Rogers single-span wave & 87m mast ATC, **Paris CDG T1** circular brutalist *Camembert* drum with glass escalator tubes, **Madrid Barajas T4** undulating bamboo roof & rainbow Y-columns, **New York JFK TWA Flight Center / T5**, **SFO** SOM winged steel truss & Torch ATC, **Zürich-Kloten ZRH** Airside Center / The Circle / Midfield Dock E, **Genève GVA Aile Est** steel exoskeleton & solar roof, **Munich MAC Forum** PTFE tent, **Berlin BER** Prussian colonnade, **Stockholm Arlanda** twin terrazzo raven-cab ATC, **Vienna VIE** twisting spire ATC, **Amsterdam Schiphol**, **Oslo/Helsinki/Copenhagen/Dublin/Toronto/Vancouver/Sydney/Auckland** & more.
  - Added **multi-terminal complexes** (NE Flagship Terminal + NW Sister Terminal + animated elevated **Inter-Terminal Skybridge / APM / AirTrain / Skytrain / Skymetro** + **18 Midfield Satellite Concourses** on adjacent airfield expansion tiles), authentic tarmac gate numbers, modern automatic sliding glass vestibules, and Swiss Mondaine clocks restricted strictly to Swiss airports.
- **Real Google Street-View Global Streetscapes & 77 Bespoke 3D Landmarks (`js/iso_world.js`, `js/open_world.js`)**:
  - Added **32 global city street-view profiles** with authentic local pavements (*Calçada Portuguesa*, Barcelona *Panot*, Amsterdam *klinkers*, Rome *sampietrini*, Seoul animated LED pedestrian curbs), road markings (Tokyo Shibuya diagonal scramble + `止まれ`, HK/SG yellow boxes & `望右 LOOK RIGHT`, London zigzags, Copenhagen blue bike carpets, Reykjavík rainbow street, Dubai `SALIK`), **8 regional street-lamp styles**, **Berlin `Ampelmännchen`** traffic signals, **5 new local street tree species**, and **25+ iconic 3D sidewalk props** (London K6 phone boxes, Paris *Colonnes Morris*, Tokyo vending machines, NYC steaming ConEdison chimneys, Seoul *Pocha* stalls, Dubai A/C bus shelters, Amsterdam `XXX` bollards, Rome *Nasoni* & Vespas, etc.).
  - Audited **21 regional building facade textures**, fixed **per-cell 3D viaduct-behind-skyscraper depth sorting** so elevated highways never clip taller skyscrapers, rebuilt **Shanghai Lujiazui** (*Shanghai Tower*, *SWFC*, *Jin Mao*, *Oriental Pearl*) and 14+ other iconic landmarks, relocated **Zürich Airport (ZRH)** accurately to **Kloten (ZH)**, and added **Zürich Bahnhofstrasse** luxury boutiques, café terraces, fountains & overhead *Lucy* lights.
- **Open-World Commercial Flights, Cross-Border Rail & Complete Global Transit (`js/open_world.js`, `js/game.js`, `js/audio.js`)**:
  - Converted **international flights** and **cross-border express trains** into animated open-world journeys with takeoff/landing/rail SFX, map zoom-out to a live World Map trajectory, and smooth zoom-in on arrival.
  - Expanded all **24 major global metro networks** (complete multi-line coverage), upgraded **Shanghai** with authentic local venues & strict grade-separated elevated/underground metro, enforced realistic direct flight routes (removing invalid direct PVG↔BSL), and unified all **142 zones** into the open world with smooth 3D building entrance portals.
- **27 Country Missions, Local Currencies, 24-Genre Local Music & Hero-Class Scene Leaders (`js/story.js`, `js/data.js`, `js/rpg.js`, `js/audio.js`, `js/game.js`)**:
  - Added dedicated missions for **all 27 countries** (*World Heroes*), real **local currencies & realistic cost-of-living shop pricing** across all 27 countries (including HUD wealth display), and **24 regional local BGM styles** matched to each city.
  - Added **Hero-Class Scene Leaders** (distinct color, higher level, 4 hero skills, and tactical squad-coordination AI), scoped early-game `Lv-1..Lv+1` enemy balancing to `Lv < 6`, removed unused Halbtax/GA/EasyRide passes, and removed noisy level-up banners.

---

## [3.0.0] — True 45° Isometric 2.5D Open World, Global City Networks, Multi-Tile Open-Air Airports & Sweeping Curved Rail/Tram Tracks

### Added
- **Seamless 45° Isometric 2.5D Open World (`js/iso_world.js`, `js/open_world.js`)**:
  - Replaced linear zone transitions with a continuous walkable 2.5D isometric open world featuring authentic regional architecture, landmarks (Zürich HB, Basel, Luzern, Bern, St. Gallen, Geneva, SF Bay Area & Silicon Valley US-101, Shanghai Outer/Middle/Inner Ring + Maglev + Metro + skyscrapers, Oslo, and major cities across 25+ countries), realistic geographically shaped city minimaps, alpine mountains, lakes, rivers, bridges, and region-accurate local flags and street signage.
  - **2-Layer Elevated Highways & Viaducts (*高架桥*)**: True dual-elevation physics (`resolveViaductLayerMovement`) separating ground streets beneath concrete bridge piers from upper highway traffic decks, plus city-appropriate ground-level tunnels and regionally adapted road widths (narrow European streets vs. wider US/Chinese avenues).
- **Live Open-World Transit, Curved Tracks & Zero-Deadlock Traffic**:
  - Real on-map **SBB trains, ZVV/VBG trams, local buses, Shanghai Maglev & Metro lines, Rega helicopters, self-driven PubliBike/Mobility rentals, civilian traffic, traffic lights, traffic islands, and *Kreisel* roundabouts** with strict boarding at proper stations and anti-deadlock traffic flow.
  - **Large Sweeping Curved Train & Tram Tracks**: `R = 136px` (city) / `R = 228px` (countryside) heavy-rail curves, station-throat S-curve turnouts (*Gleisvorfeld*) with curve chevron markers, and `R = 128px` grooved street tram curves with smooth 360° articulated vehicle bending.
- **Giant Multi-Tile Open-Air International Airports**:
  - Expanded airports into **2–4 full `1,280×1,040` open-air airfield tiles** (e.g. Zürich Airport ZRH spans 4 tiles) with strictly separated Flight Terminal, Airport Bus Station, and Rail/Tram/Metro Station entrances, 3 parked widebody airliners at open concrete gates, a live rolling/climbing takeoff jet on full-width runways, 3D aviation maintenance hangars, runway minimap overlays, and automatic **`0.72×` panoramic wide-angle camera zoom** inside airfields.
- **New Modes, RPG Balance & Gameplay Polish**:
  - Added **Tank Battle (*坦克大战*)** and **Zombies Siege (*植物大战僵尸*)** scenes plus extended Fighter Jet missions with trilingual (`EN` / `中文` / `Deutsch`) naming.
  - Start Screen picks a random hero and lets players select a starting city (guaranteed unique countries), doubles total HP/MP linearly per level, grounds Serendipity Mystery Boxes for easy hits, audits true ranged projectile attacks across heroes, and fixes character/summon facing and unreachable coin drops.

---

## [1.2.2] — Christmas & New Year Holiday Theme & Cleaner Header

### Added
- **Toggleable Christmas & New Year Holiday Theme (`🎄 HOLIDAY: ON / OFF`)**:
  - Enabled by default and persisted via `localStorage` (`zcr_holiday_theme`), with a trilingual header toggle button (`EN` / `中文` / `Deutsch`) and a festive crimson-emerald-gold arcade cabinet marquee frame.
  - **Festive World Decorations**: Decorated Swiss Christmas trees with golden star toppers & wrapped presents across outdoor plazas, Zürich HB, and alpine pine zones; Bahnhofstrasse *"Lucy"* twinkling overhead fairy-light garlands; Christmas holly wreaths above shop doors; gift-wrapped `?` Mystery Boxes; swaying Santa hats on active heroes; gentle winter snowfall flurries; and animated New Year 2027 fireworks bursting across dusk/night skies (without mutating the dynamic weather system).
  - **Holiday Screens & Welcome Gift**: Festive snow, fairy lights, Christmas tree showcase, New Year fireworks, and trilingual holiday greetings (`🎄 MERRY CHRISTMAS & HAPPY NEW YEAR 2027 🎆`) across Title, Hero Select, and Victory screens, plus a **`+CHF 50` Holiday Welcome Gift** on starting a new game while Holiday Mode is enabled.
  - **Holiday Chiptune Music & SFX**: Added an 8-bit *Jingle Bells + We Wish You a Merry Christmas* street medley (`holiday_street`), a warm *Auld Lang Syne* shop chime (`holiday_shop`) that switches live when toggled, plus `sfxHolidayBells()` and `sfxFireworkPop()`.

### Changed
- **Removed Cluttered City-List Subtitle**:
  - Removed the long city-list subtitle (`"ZÜRICH • REGA ALPS • INTERLAKEN • MUNICH • LONDON • TORONTO / VANCOUVER • SEOUL • SINGAPORE"`) from the HTML marquee header, trilingual i18n strings, and Title Screen for a cleaner layout.

---

## [1.2.1] — Unified Armored Swordsman Redesign (`Crimson Ronin` / `绯刃剑豪`) & Original 16-Hero Roster Renaming

### Changed
- **Unified Swordsman Visual Redesign (`Crimson Ronin` / `绯刃剑豪`)**:
  - Rebuilt the swordsman sprite in `drawMythicHeroBody` to match the exact heroic armored format, proportions, bold `#090d16` outlines, and card framing of all other heroes: crimson-and-gold flowing cape, visibly animated slate-steel greaves with gold knee-guards, V-taper lamellar cuirass with gold-trimmed surcoat, matched crimson-and-gold layered shoulder pauldrons, sculpted visage with swept dark hair & crimson-gold headband, and an armored gauntlet wielding a silver-steel curved katana (with matching Mirror Image clones).
- **100% Original Copyright-Safe 16-Hero Roster (`EN` / `中文` / `Deutsch`)**:
  - Renamed all 16 playable heroes across all three languages (`Dawn Knight / 黎明圣卫`, `Frost Magus / 冰霜大贤`, `Alpine Thane / 雷锤岩王`, `Solar Mage / 烈阳炎尊`, `Crimson Ronin / 绯刃剑豪`, `Storm Oracle / 雷狼祭司`, `Earth Titan / 撼地蛮尊`, `Hex Stalker / 咒灵萨满`, `Runic Knight / 符文黑骑`, `Glacier Wraith / 霜骨冰灵`, `Blood Baron / 猩红血爵`, `Scarab Titan / 圣甲巨擘`, `Veiled Glaive / 盲眼双刃`, `Stag Druid / 森冠鹿灵`, `Lunar Huntress / 银月游弓`, and `Umbra Sentinel / 暮影哨卫`), updated the Undying Legion Chinese faction title (`永夜军团`), freshened 5 ability titles/descriptions, and added automatic Hero Select card font-fitting for crisp layout.

---

## [1.2.0] — Swiss Special Operations Missions, Nuclear Plant Tank Warfare, Gotthard Alpine Bunker Siege & Interactive Mission Guide

### Added
- **Interactive Swiss Tactical Mission Guide (`[B]` / `[N]` / One-Click HUD Access) & Waypoint Compass**:
  - Open the **Mission Guide** effortlessly by clicking the top **Live Mission Objective Bar** (`📖 GUIDE [B]`), clicking the new **`📋 MISSION GUIDE [B]`** HUD pill next to the Cantons pill, clicking the **`MISSION GUIDE [B]`** header button, or pressing **`[B]`** / **`[N]`**.
  - Browse and track **4 Swiss Special Operations** alongside the **7-Chapter Main Campaign** (`[↑/↓]` or click left sidebar + **`★ TRACK THIS MISSION [T]`**), complete with live objective checklists (`✓` / `►`) and **step-by-step travel guidelines from Zürich (or your current location)** in **English**, **中文**, and **Deutsch**.
  - Entering any SBB / Tram station (`[E]`) automatically selects your tracked mission's destination and highlights it with a **`★ MISSION TARGET`** badge; an on-screen pulsing **Waypoint Compass** points directly to your next station, tank, blast door, or console.
- **☢️ OP MELTDOWN — KKW Leibstadt Nuclear Power Plant & Tank Warfare (`Zone 71`, Canton AG)**:
  - Travel from Zürich HB via **SBB IR36 / S27** (or walk right from Aarau SBB) to **KKW Leibstadt Nuclear Power Plant**, featuring twin hyperbolic cooling towers with steam plumes, reactor containment dome, meltdown alert signage, Swiss Tank Depot, and 3 interactive Reactor Control Consoles.
  - **Driveable Swiss Army Panzer 87 (Leopard 2A4) Tank**: Press **`[E]`** or **`[F]`** to climb in (`650` composite armor HP; safe ejection at `0 HP` with reserve tank deployment at the depot). Fire mouse-aimed **120mm HE Tank Shells (`[J]` / Left-Click)** with `+55%` anti-armor bonus against tanks/turrets, fire **Coaxial Heavy MG (`[K]`)**, and ram foot commandos while driving.
  - Fight **4 Armored Terrorist Battle Tanks** (`Terrorist Battle Tank` & `Iron Goliath Siege Tank` with cannon telegraphs & artillery shells), Terrorist Commandos, and **Commander Krypton**, then press **`[E]`** at all **3 Reactor Control Consoles** to restore safe Swiss grid control (`+CHF 950`, `+1 LV`, Canton `AG` seal).
- **🏔️ OP REDUIT — Gotthard Alpine Fortress Bunker Siege (`Zone 72`, Canton UR)**:
  - Travel from Zürich HB via **SBB IC2 Gotthard Express** (or walk right from Altdorf SBB) to an authentic 3-chamber subterranean *Schweizer Réduit* mountain fortress bunker (`indoor` lighting, granite mountain tunnel entrance with *Zivilschutz* emblem, vaulted concrete ribs, rotating bunker emergency beacons, and **2 Hydraulic Steel Blast Bulkhead Doors**).
  - Clear **Terrorist Commandos**, **Heavy Breachers**, and stationary **Automated Bunker Sentry Turrets** across Chamber 1 & Chamber 2, press **`[E]`** at the Blast Door Override Consoles to raise each steel bulkhead, defeat **Iron Kommandant** in the Deep Redoubt Command Vault, and secure the Redoubt Command Terminal (`+CHF 900`, `+1 LV`, `+15` permanent Defense, Canton `UR` seal).
- **✈️ OP SKYSHIELD (`Zone 69`, Meiringen Air Base, BE) & ⚛️ OP ANTIMATTER (`Zone 14`, CERN, GE)**:
  - Turned Meiringen Fighter Jet defense (down 5 hostile Viper Jets/Gunships; `+CHF 750`, `+1 LV`, Canton `BE`) and CERN Large Hadron Collider antimatter lockdown (`[E]` at the LHC Containment Console; `+CHF 700`, `+1 LV`, `+25 Max MP`, Canton `GE`) into full tracked Special Operations.
- **New Synthesized Audio SFX**:
  - Added 120mm tank cannon boom (`sfxTankCannon`), coaxial MG (`sfxTankMg`), tank hatch/turbine (`sfxTankBoard`), tank hull explosion (`sfxTankExplode`), hydraulic bunker blast gate (`sfxBlastDoor`), console override chime (`sfxConsoleHack`), and sentry turret laser fire (`sfxTurretFire`).

---

## [1.1.3] — Full Codebase Bug Audit, Default Hero Fix & Sculpted Hero Redesign (剑神西门吹雪 & All 16 Heroes)

### Changed
- **Blademaster (`剑圣`) — Redesigned as 剑神西门吹雪 (Snow-Robed Young Sword-God)**:
  - Completely redesigned Blademaster into a tall, poised, snow-robed young wuxia sword-god (`白衣胜雪`) wearing spotless snow-white flowing martial robes with ice-silver collar trim, crimson silk waist sash & white-jade pendant (`白玉佩`), long flowing raven-black hair bound in a silver-jade hair crown (`白玉银冠`) with fluttering silk ribbons, chiseled fair visage (`剑眉星目`) with sharp sword-brows & starlight eyes, wielding a snow-forged straight sword (`吹雪神剑`) with crimson tassel and drifting snow/plum-blossom petals (301 vector draw ops; matching snow-white Mirror Image clones).
- **All Other 15 Mythic Heroes Elevated with Sculpted Proportions & Visages**:
  - Rebuilt `drawMythicHeroBody` with sculpted V-taper jawlines, sharp eyebrows, layered starlight eyes with catchlights, athletic silhouettes, and flowing hair/capes across **Paladin**, **Archmage**, **Blood Mage**, **Death Knight**, **Demon Hunter**, **Priestess of the Moon**, **Keeper of the Grove**, **Far Seer**, **Dreadlord**, **Warden**, **Mountain King**, **Shadow Hunter**, **Tauren Chieftain**, **Lich**, and **Crypt Lord**.
- **Hero Select Persistence & Random Hero Picker**:
  - Removed all 8 hardcoded Demon Hunter defaults; Hero Select now starts cleanly at index `0` (**Paladin**), remembers your last chosen hero via `localStorage`, adds a clickable **`🎲 RANDOM [R]`** button & hotkey in `EN` / `中文` / `DE`, and supports clicking the showcase panel to confirm.

### Fixed
- **Input, Focus & Modal State Bugs**:
  - Fixed accidental shop/station/elevator entry when walking upward with `W` / `ArrowUp` — interactions now require explicit **`[E]`** or **`[Enter]`**.
  - Added `window.blur` and `document.visibilitychange` input resets so held keys never get stuck when switching windows/tabs.
  - Blurred top header buttons after clicks so pressing `Space` to jump never re-triggers them; allowed direct modal switching (`MISSION` / `CANTONS` / `STATS`), clicking the top-left `CANTONS: X/26 [C]` HUD pill, and clicking to close `stats` and `victory`.
- **Combat, Resurrection, Shops, HUD & Mission Hints**:
  - Moved the 10-second Altar Resurrection guard above `[1–4]` skill casting and modal shortcuts so fallen heroes cannot cast abilities or open menus mid-ceremony; cleared `game.skillTarget` cleanly across all mode/zone/shop/portal transitions.
  - Fixed Chapter 2 (`heidiDone`) and Chapter 3 (`federerDone`) HUD objective hints and Transit Board auto-focus.
  - Fixed shop row clipping overflow on `sbb_center` (9 rows), `duty_free` (7 rows), and `swiss_watch_boutique` (7 rows) with shared `getShopRowLayout()` alignment; prevented duplicate Swiss Watch purchases and added owned Watch indicators.
  - Fixed aerial fighter jet / gunship KO rewards (`e.isAirEnemy` → `e.isAerial || e.isHydroflying`), clamped HUD HP/MP/Robot/Bike/Boss bar widths (fixing Mountain King **Avatar** bar overflow), stacked overlapping HUD banners cleanly, grounded hovering Paragliders/Hydroflyers during doorway walk-in/out animations, dismounted ladders on `Blink`/`Mass Teleport`, decremented `e.banishTimer`, removed double-scaling on Roger Federer's rally aces, guarded delayed victory timers with `game.sessionId`, replaced hardcoded `"AGENT KUNIO"` in `drawCaptiveRoli`, and replaced the blinking Title Start button with a smooth continuous pulse.

---

## [1.1.2] — Roger Federer Mission, Swiss Watches, Motorcycle Gangs, HD Hero Sprites, Tactical Squad AI & New Allies

### Added
- **Roger Federer in the Mission Campaign (`Zone 10: Basel`)**:
  - Integrated **Roger Federer** into **Chapter 3 (`🎾 OPERATION FEDERER & PRIME TOWER`)** and the `[B]` Mission Dossier (`EN` / `中文` / `DE`).
  - Meet **Roger Federer `[E]`** in Basel (`Zone 10`) for `+CHF 520` (+ Canton `BS` bounty), `+1 Skill Level`, a **FREE `⌚ Basel Champion Perpetual` Swiss Watch (`+20% Move Speed`)**, and **Roger Federer as a cross-scene Rally Ally** firing Golden Tennis Ace Volleys.
- **Swiss Watches (`+14%` to `+38%` Character Movement Speed + `[Y]` Toggle)**:
  - Added luxury **`⌚ SWISS WATCH BOUTIQUE`** salons on **Bahnhofstrasse Zürich (`Zone 1`)**, **Basel (`Zone 10`)**, and **Genève (`Zone 13`)**, plus watches at SBB Reisezentrum, Airport Duty Free, and Cantonal Guildhalls:
    - `⌚ SBB Railway Chronograph` (`CHF 65` • `+14%` Speed), `⌚ Basel Champion Perpetual` (`CHF 160` / Free from Federer • `+20%` Speed), `⌚ Schaffhausen Aviator Chrono` (`CHF 290` • `+28%` Speed), and `⌚ Geneva Royal Tourbillon` (`CHF 580` • `+38%` Speed).
  - Renders visibly on your hero's wrist with ticking second hand, sapphire crystal glint, and speed streaks (`[Y]` switches or removes watches).
- **Outlaw Motorcycle Gangs (`Iron Chopper Biker` & `Hellfire Road Captain`)**:
  - Added roaring V-Twin chopper & nitro superbike gangs across urban streets with throttle-rev headlight telegraphs (`🏍️ BIKER CHARGE! [SPACE JUMP!]`), nitro wheelie charges, and swinging steel chains.
- **All 16 Mythic Heroes HD Visual Overhaul & Spotlight Stage**:
  - Rebuilt all 16 playable heroes (`135–278` layered vector shapes per hero) with authentic mounts (**Archmage** armored stallion, **Far Seer** dire wolf, **Death Knight** skeletal deathcharger, **Priestess** striped frostsaber), capes, pauldrons, beards, horns, crowns, wings, 3D orbiting spheres, twin warglaives, X-crossed totems, and Hero Select spotlight pedestals.
- **Collaborative Enemy Squad AI, Hero-Like CC Skills & Nocturnal Regeneration**:
  - Enemies coordinate in **Left + Right Pincer formations** with backline casters/supports, casting **💫 Dizzy Concussion**, **🐌 Cripple Speed-Slow**, **❄️ Frost Nova**, **🌿 Entangle**, **💚 Teammate Squad Heal**, and **🎺 Pincer War-Cry**, plus synchronized combo rushes.
  - Increased enemy counts across streets (`6–7`), forests (`7–8`), and air base (`7`); removed random mid-scene pop-ups so defeated enemies stay cleared until **both a nocturnal shift occurs AND your character leaves and re-enters the scene**.
- **New `?` Serendipity Box Allies: 🦅 War Hawk (`猛禽/战鹰`), 🦔 Quillbeast (`刀背兽/豪猪`) & 🐗 War-Boar (`狂暴野猪`)**:
  - **🦔 Razorback Quillbeast (`刀背兽/豪猪`)**: Fires venom-tipped spine quills that passively poison enemies, slowing **both enemy Movement Speed and Attack Speed**.
  - **🦅 Thunder War Hawk (`猛禽/战鹰`)**: Orbits overhead granting **Aerial Vision (`+18%` Crit)**, prioritizes Bosses/Chiefs/Elite targets, dive-bombs with **Sky-Lightning + Entangle (`缠绕`)**, and scales bombardment frequency faster with your Attack Speed.
  - **🐗 Tusked War-Boar (`狂暴野猪`)**: High-impact ground-charging companion.

### Fixed
- **Ground Allies & Blademaster Mirror Image (`镜像分身`) Water & Illusion Fixes**:
  - Clamped all ground-bound `?`-box animal allies and `blade_clone` illusions strictly to dry land (`z <= waterZStart - 10`) so they never walk onto lakes, rivers, or pools.
  - Adjusted Blademaster's `Mirror Image` shadows to deal light symbolic illusion chip damage (`1–3 HP`) while acting as tactical decoys that intercept close-range enemy swings.

---

## [1.1.1] — Mouse-Targeted Hero Skills, All 16 Heroes Overhaul & Door/Transit Walk Animations

### Added
- **Interactive Mouse-Click Hero Skill Targeting (`[1–4]` + Left-Click to Cast, Right-Click/`Esc` to Cancel)**:
  - Pressing `[1–4]` (or clicking a HUD skill slot) on targeted hero abilities enters live 2.5D mouse-aiming mode with mode-specific street reticles (`blink` portal + arc preview, `aoe` blast radius, `unit` enemy lock-on crosshair, and `line` directional corridor), a glowing `🖱️ CLICK` HUD badge, and trilingual (`EN` / `中文` / `DE`) aiming prompts — deducting `0 MP` until confirmed (`Right-Click` or `Esc` cancels cleanly; pressing the same `[1–4]` key a second time quick-casts).
  - **Exact Mouse-Clicked Teleport & Blink**: **Archmage `[4]` Mass Teleport Storm** (bringing all friendly summons, animal companions, and drones along) and **Warden `[2]` Blink** now teleport directly to your clicked `(X, Z)` destination, including onto elevated 2.5D street platforms.
- **Building, Shop, Elevator, Station, Train, Bus & Tram Door-Open + Walk-In / Walk-Out Animations**:
  - Entering or exiting any shop, building, elevator, or transit station plays a live door-open sequence with your character visibly walking inside (`[E]`) and walking back out onto the street on exit.
  - Taking any **SBB / SZU / TGV train**, **VBZ tram**, or **bus** renders animated sliding carriage doors opening at departure and arrival platforms as your character boards and alights.

### Fixed
- **All 16 Mythic Heroes (64 Skills) Overhaul & Combat Mechanics**:
  - Upgraded ground AoEs (*Blizzard, Flame Strike, Earthquake, Death & Decay, Voodoo Spirits, Starfall*) and tactical summons (*Water Elemental, Phoenix, Feral Wolves, Serpent Ward, Animate Dead, Carrion Beetles, Inferno, Treants, Spirit of Vengeance*) to deploy at the exact mouse-clicked `(X, Z)`.
  - Upgraded unit-targeted spells (*Storm Bolt, Holy Light, Chain Lightning, Hex, Death Coil, target-centered Frost Nova, Sleep, Entangling Roots, Shadow Strike, Mana Burn, Banish, Siphon Mana*) and 2.5D directional skillshots (*Shockwave, Carrion Swarm, progressive Impale, 8-dagger radial Fan of Knives*).
  - Fixed **Blood Mage `Siphon Mana`** and **Demon Hunter `Mana Burn`** against `0-MP` street enemies so both extract spirit energy, deal bonus damage, and restore MP; added **`+50%` spell damage amplification** on `Banish`; and decoupled **Demon Hunter `Immolation`** from **`Metamorphosis`** so both run simultaneously.

---

## [1.1.0] — Swiss Folklore Forests, Free Air Base Fighter Jet, Heidi & Cross-Scene Allies

### Added
- **Authentic Swiss Typical Dishes Across All Swiss Regions (Recover HP & MP)**:
  - Introduced and upgraded traditional Swiss dishes across Zürich, Alpine huts, lakeside Badis, Basel, Romandie, Ticino, and all 26 Cantonal Guildhalls to restore **both HP & MP** (dine-in & `[U]` takeaway), including **Fondue Moitié-Moitié**, **Walliser Raclette**, **Zürcher Geschnetzeltes mit Rösti**, **Zürcher Birchermüesli**, **St. Galler Olma-Bratwurst mit Bürli**, **Zürichsee Egli-Knusperli**, **Ghackets mit Hörnli & Apfelmus**, **Berner Platte**, **Älplermagronen mit Apfelmus**, **Lozärner Chügelipastete**, **Basler Mehlsuppe & Läckerli**, **Papet Vaudois**, **Filets de Perche du Léman**, **Risotto alla Ticinese**, **Polenta e Brasato**, **Bündner Capuns & Nüsslitörtli**, **Meiringen Meringue**, **Zuger Kirschtorte**, and **Cervelat**.
- **Swiss PubliBike & E-Scooter Stations Across Switzerland (`[E]` Short-Distance Hops, `[V]` Rent, `[G]` Leave/Re-Mount & Low-HP Breakdown)**:
  - Added physical **🚲 PubliBike & 🛴 Swiss E-Scooter** docking racks across Swiss cities, campuses, lakesides, and all 26 cantonal hubs, with your chosen Mythic Hero visibly seated on the saddle / standing on the scooter deck and gripping the handlebars in both transit cutscenes and live street rides.
  - Press **`[V]`** at any dock to rent and ride a **PubliBike** (`CHF 4`, `CHF 2` with Halbtax, `FREE` with GA • `65 HP`) or **Swiss E-Scooter** (`CHF 3` • `45 HP`), press **`[G]`** anytime to immediately leave / park or re-mount your bike on the street, or press **`[E]`** at a dock for short-distance Veloweg hops (`<= 18 km` by PubliBike, `<= 12 km` by E-Scooter).
  - While riding, enemy attacks damage the bike/scooter's low HP (`65 HP` / `45 HP`) until `0 HP` breaks it down in a burst of sparks and returns your character to normal foot combat with their own HP/MP.
- **Explicit Mount Shortcuts (`[P]` Paraglider & `[H]`/`[O]` Hydro-Flyboard / Swimsuit) + Live On-Screen Shortcut Hints**:
  - Press **`[P]`** to mount or fold your **Paraglider Wing** anywhere (stays active on streets and across zone transitions until you press **`[P]`** again).
  - Press **`[H]`** to mount/cycle your **Hydro-Flyboard** and **Swiss Swimsuit** (`[O]` also toggles Swimsuit directly), keeping your chosen mode active when returning from rivers/lakes to the street until unmounted.
  - Added live **top-right HUD shortcut pills**, **post-purchase street tutorial speech bubbles**, **shoreline/cliff launch prompts**, and **shop/stats shortcut legends** in `EN` / `中文` / `DE` so players always see which key mounts or leaves each equipment mode.
- **Swiss Primeval & Folklore Forests Across Switzerland (`Zones 66, 67 & 68`)**:
  - **Sihlwald Primeval Forest (`Zone 66`, Zürich)**, **Jura Schwarzwald & Creux du Van Woods (`Zone 67`, Jura)**, and **Pfynwald & Aletsch Ancient Alpine Forest (`Zone 68`, Valais)**, complete with sunbeams, drifting mist, floating *Irrlicht* wisps, and **Forsthaus Herbalist Lodges**.
  - **Aggressive New Wild Predators & Swiss Folklore Spirits**:
    - **Eurasian Shadow Lynx** (`lynx`): Fast spotted forest predator with rapid slash-pounces.
    - **Alpine Tatzelwurm** (`tatzelwurm`): Legendary Swiss folklore dragon-cat wyrm with clawed forelegs and venomous spit.
    - **Sennentuntschi / Berggeist Forest Ghost** (`berggeist`): Translucent floating Swiss folklore phantom that phases through forest mist and hurls eerie ghost wisps.
  - Enemies in forest zones move `1.25×` faster, recover attack cooldowns faster, and swarm with up to 4–5 simultaneous attackers.
- **Meiringen Swiss Air Force Base & FREE Rideable Fighter Jet (`Zone 69`)**:
  - Added **Meiringen Swiss Air Force Base** featuring the iconic Alpine rock cavern hangar (*Fliegerkaverne*) and active scramble runway.
  - **100% FREE Fighter Jet (`CHF 0` — No Purchase Needed)**: Press `[E]` / `[F]` by the parked Swiss Air Force Hornet or walk onto the active runway to scramble into the sky and dogfight **Syndicate Viper Fighter Jets** and **Armored Rotor Gunships** using **`[J]` Twin 20mm Vulcan Nose Cannons** and **`[K]` Guided Air-to-Air Missiles**.
- **Heidi & Goat Schwänli in the Mission (`Zone 70: Heididorf Maienfeld`)**:
  - Added **Heididorf Maienfeld (Canton Graubünden)** with **Heidi**, her white Alpine goat **Schwänli**, and **Grandfather Alm-Öhi's Alpine Hut**.
  - Integrated **Heidi** into **Chapter 2** of the mission campaign (`+CHF 480 & +1 Skill Level` + Edelweiss Pass Map upon speaking to Heidi `[E]` or dining at Alm-Öhi's Hut).

### Fixed
- **Lake / Hydroflying Permanent Freeze Bug & Added Live Freeze / Status Countdown Timer**:
  - Fixed a state-recovery bug where taking damage (`state === "hurt"`) or plunging (`plungeslam`) while Hydroflying over lakes/rivers (`y > 0`) prevented `p.state` from returning to `"idle"`, leaving the character frozen until KO, and added `3.0s` anti-chain-freeze immunity after enemy `Frost Nova` chills.
  - Added both an **overhead character timer badge** (with ice crystals/vines) and a **top-center HUD countdown banner** (`❄️ FROZEN / FROST-CHILLED: 1.8s`, `⚡ STUNNED`, `🌿 ENTANGLED`, `💫 DIZZY`, `☠️ POISONED`) so the player always sees why movement is impaired and the exact remaining seconds.
- **Allies Follow Character Across Scene Transitions**:
  - Fixed a bug in `loadZone` where `game.summons` was cleared when moving to the next scene. Friendly `?`-box Animal Companions and mobile Hero Summons now follow your character across crosswalks, trains, trams, and flights, and keep up briskly while moving.

---

## [1.0.0] — Official Release 1.0

### Highlights
- **Official v1.0.0 Milestone**: Complete 7-chapter Swiss & global beat-'em-up RPG across **66 playable zones**, **all 26 Swiss Cantons**, **16 non-human Mythic Heroes**, **Zürich Robotics & Autonomous Drone Startups**, and **full trilingual UI (`English` • `中文` • `Deutsch`)** — playable directly over `file://` or GitHub Pages with zero external dependencies.

### Added
- **Zürich Robotics Startup Hangars & Piloted Multi-Size Exo-Mechs (`CHF 5k – 100k`)**:
  - Enterable robotics startup hangars at **Technopark Zürich-West (`Zone 18`)** and **Zürich Oerlikon (`Zone 31`)**.
  - Four progressively larger Swiss Exo-Mech tiers with transparent glass cockpits showing your character seated inside:
    - `Limmat-Scout S1` (`CHF 5,000` • Size M `1.20×` • `450 Robot HP`)
    - `Oerlikon-Vanguard M2` (`CHF 10,000` • Size L `1.38×` • `1,000 Robot HP`)
    - `Technopark-Goliath H3` (`CHF 35,000` • Size XL `1.56×` • `2,600 Robot HP`)
    - `Helvetia-Colossus X100` (`CHF 100,000` • Size XXL `1.76×` • `6,500 Robot HP`)
  - **`[F]` Enter / Exit Robot Shortcut**: Hop out to leave your robot parked in standby on the street or press `[F]` anytime to board again. While piloted, your character casts skills using their own `MP` while incoming attacks hit **only Robot HP** until `0` HP triggers a robotic breakdown and ejects you back to normal mode.
- **Zürich Autonomous Combat Drone Shops (`CHF 1k – 3k`) & Hunt-and-Return AI**:
  - Drone storefronts at **Zürich HB (`Zone 0`)**, **Google Zürich / Europaallee (`Zone 2`)**, and **ETH Hönggerberg (`Zone 43`)** offering up to **3 simultaneous drones**:
    - `Limmat-Bee MK-I` (`CHF 1,000` • Weak 4-rotor scout quadcopter)
    - `Glattal-Falcon MK-II` (`CHF 2,000` • Medium 6-rotor plasma hexacopter)
    - `Alpine-Valkyrie MK-III` (`CHF 3,000` • Strong 8-rotor laser & micro-missile gunship)
  - **Autonomous Hunt-and-Return Flight Cycle**: Drones escort closely beside your character, break formation to fly across the street/sky/water to intercept and eliminate enemies, and return to close escort formation once clear.
- **River & Lake Hydroflying (Player & Enemy Hydroflyers)**:
  - Buy the **🌊 Swiss Turbo Hydro-Flyboard & Water-Jetpack** (`CHF 320`) at watersports docks along the **Limmat River** (*Grossmünster* & *Landesmuseum*), **Rhine River** (*Basel*), **Lake Zurich**, **Lake Geneva**, **Lake Lugano**, **Vancouver Inlet**, and **Sydney Harbour**.
  - Both your character and **Enemy Hydroflyer Jet-Aces** soar above rivers and lakes on twin pressurized water-jet columns (`[Space]` to surge higher).
- **All 26 Swiss Cantons, Heraldic Flags & Geographic Map of Switzerland (`[C]`)**:
  - Nationwide SBB rail network connecting all **26 Swiss Cantons (`ZH, BE, LU, UR, SZ, OW, NW, GL, ZG, FR, SO, BS, BL, SH, AR, AI, SG, GR, AG, TG, TI, VD, VS, NE, GE, JU`)**.
  - Interactive **Geographic Map of Switzerland (`[C]`)** rendering all 26 cantonal borders and Coat-of-Arms flags, lighting up completed cantons in emerald green (`26/26` required to break the final boss's Confederation Shield).
- **Iconic Zürich Landmarks**:
  - Playable scenes and custom vector architecture for **Grossmünster**, **Zürich Opernhaus**, **Landesmuseum Zürich**, **ETH Hönggerberg (Science City)**, and **USZ / UZH Irchel**, alongside *Bahnhofstrasse*, *Stadelhofen*, *Zoo Zürich*, *Uetliberg*, *Hallenbad Oerlikon*, and *Prime Tower*.
- **Dynamic Day/Night Cycle & City-Authentic Weather**:
  - 24-hour world clock (`Dawn` → `Day` → `Evening` → `Night`) where nighttime enemies move faster and hit harder while dropping `+35%` bonus XP & CHF, paired with `☀️ Sunny`, `🌧️ Rainy`, and `❄️ Snowy` weather tailored per city.
- **2.5D Verticality, `?` Serendipity Mystery Boxes, Combos & 8 Wild Beast Enemies**:
  - Jumpable street platforms, **climbable ladders (`W`/`S`)**, rooftop treasure chests, smashable crates, jump-over street hazards, 3-hit launcher combos, and mid-air **Meteor Plunge Slam (`↓ + J/K`)**.
  - Floating **`?` Serendipity Mystery Boxes** granting Full HP/MP, CHF Jackpots, or fighting Animal Companions — or bad-luck Dizzy Stars / Very-Slow Poison.
  - 8 non-human beast & creature enemies (*Cave Bats, Guard Rottweilers, Alpine Wolves, Wild Boars, ETH Robo-Hounds, Bernese Grizzly Bears, Limmat Swans & Harbour Sharks*).
- **10-Second Celestial Altar Resurrection Ceremony & Game Over**:
  - Automatic CHF resurrection plays a **10-second Altar ceremony** (golden rune circle, sky pillar of light, levitation with unfurling light-wings, harp chimes, and live `0%–100%` recharge banner), or triggers **Game Over** when insufficient CHF remains.

### Changed & Fixed
- **16 Mythic Heroes Full Skill & Animation Overhaul (`64 Skills`)**:
  - Blademaster **Wind Walk (`[1]`)** grants semi-transparent stealth + `+60%` movement speed for `6s` and a `2.5×` critical backstab without unintended teleporting.
  - Blademaster **Mirror Image (`[2]`)** and all hero summons render full animated character/creature sprites rather than placeholder boxes.
  - Converted all **11 passive skills** (*Critical Strike, Devotion Aura, Brilliance Aura, Bash, Endurance Aura, Unholy Aura, Vampiric Aura, Spiked Carapace, Evasion, Thorns Aura & Trueshot Aura*) into true `0`-MP always-on passives (`PASSIVE ✓`).
  - Scaled active skill MP cost with hero level and set **Skill 4 (Lv.6 Ultimate)** cooldown to **3 minutes (`180s`)**.
- **Physical Station-Entry Transit & 🚁 Rega 1414 Helicopter Airlifts**:
  - Travel requires physically entering stations, tram stops, gondolas, airport gates, or mountain **Rega 1414** helipads via `[E]`.

---

## [0.3.0] — GitHub Pages & Mythic Hero Foundations
- Added `.nojekyll` and direct GitHub Pages live play link (`https://raynald.github.io/limmat-city-ransom/`).
- Introduced 16 non-human Mythic Hero vector designs across 4 factions, Rega mountain-to-city helicopter airlifts, and station-entry boarding.

## [0.2.0] — Global Campaign & Multilingual Expansion
- Added 7-chapter *Operation Edelweiss* spy campaign, Zürich Foxtrail, Hallenbad Oerlikon Swiss-German course, Prime Tower elevators, EuroCity/TGV/Eurostar/VIA Rail/airline liveries, Swisslos tickets, and trilingual `EN` / `中文` / `DE` UI.

## [0.1.0] — Initial Prototype
- Initial zero-dependency HTML5 Canvas (`1280×720` Retina) Swiss beat-'em-up engine, Web Audio chiptune synthesizer, Zürich & Alpine zones, and Kunio-style RPG shop progression.
