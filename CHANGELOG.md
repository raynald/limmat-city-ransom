# Changelog

All notable changes to **Global City Ransom** are documented in this file.
This project follows [Semantic Versioning](https://semver.org/).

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
