# 🇨🇭 Limmat City Ransom: Operation Edelweiss

A zero-dependency, high-resolution (`1280×720` Retina) HTML5 Canvas beat-'em-up RPG inspired by *Kunio-kun / River City Ransom* — set across **Zürich**, **Switzerland**, and **40 playable locations worldwide**.

Follow a **7-Chapter Mission-Impossible spy storyline**, solve a **🦊 Zürich Foxtrail**, learn *Schwiizerdütsch* in **Hallenbad Oerlikon**, ride **real-life ZVV trams, SBB trains, EuroCity, TGV Lyria, Eurostar, VIA Rail & international flights** (with live intermediate station stops!), scratch **🍀 Swisslos** tickets, ski 3,020m Alpine peaks, paraglide over Interlaken, and rescue the kidnapped Swiss Ambassador!

---

## 🎮 Play Instantly (No Build or Server Needed)

1. **Local**: Clone or download this repository and open `index.html` directly in any modern desktop browser (`Chrome`, `Safari`, `Edge`, `Firefox`) — works straight over `file://` with zero dependencies.
2. **GitHub Pages**: Enable **Settings → Pages → Deploy from `main` branch (`/root`)** to make it playable directly at `https://raynald.github.io/limmat-city-ransom/`.

---

## 🕹️ Controls

| Key / Input | Action |
| :--- | :--- |
| **`WASD`** or **Arrow Keys** | Walk, Swim (Lakes & 50m Pool), Ski & Paraglide |
| **`J`** or **`Z`** | Punch / Pick Up Weapon / Confirm Purchase |
| **`K`** or **`X`** | Kick / Throw Held Weapon / Back |
| **`Space`** | Jump (combine with `J`/`K` for Jump-Kick / Acro Flip!) |
| **`1` / `2` / `3` / `4`** | **Warcraft III Hero Skills**: `[1]` Lv.1 • `[2]` Lv.2 • `[3]` Lv.4 • `[4]` Lv.6 Ultimate |
| **`LANG` button** *(or `L` on Title / Hero Select)* | Switch UI Language cleanly between **English**, **中文**, and **Deutsch** |
| **`E`** or **`↑`** | Talk to NPC / Inspect 🦊 Foxtrail Post / Ride Elevator / Enter Shop / Board Transit |
| **`U`** | Use Takeaway HP & MP Potion / Snack from Pocket |
| **`B`** | Open / Close **Top-Secret Mission Dossier** |
| **`T`** | Open **Context-Aware Direct Departures** Board |
| **`L`** *(in Transit Menu)* | Quick-Scratch a **🍀 Swisslos "Subito!"** Card (`CHF 10`) |
| **`H` / `G` / `R`** *(in Transit Menu)* | Buy **Halbtax**, Buy **GA Travelcard**, or Toggle **EasyRide** |
| **`P`** *(during Transit)* | Pause / Resume Ride to Read Intermediate Stations |
| **`Tab`** or **`I`** | Agent Skill Level, Stats, Gear & Campaign Progress |
| **`M`** | Toggle Chiptune Music, SFX & Multilingual Voice-Overs |

---

## ✨ Highlights & Features

- **Real-Life Swiss & Global Transit + Live Intermediate Stops (`Perlschnur`)**:
  - **VBZ Trams & Buses**: `Tram 6` (*Zoo Zürich*), `Tram 10` (*Glattalbahn via Oerlikon to ZRH Airport*), `Tram 11` (*Hallenbad Oerlikon / Stadelhofen*), `Tram 4` (*Hardbrücke / Prime Tower / Altstetten*), `Trolleybus 31`, `BVB Tram 8 / Bus 50` (Basel), `TPG Tram 18` (Genève).
  - **Mountain & Rail Lines**: Car-free `SZU S10` (*Uetlibergbahn*), `SBB S8 / S16 / S5`, `IC1 / IC2 / IC3 / IC61 / IR70`, `Luzern–Interlaken Express`, `SBB EuroCity EC 196` (*Zürich → Munich*), `TGV Lyria 9218` (*Zürich → Paris*), `Eurostar 9014` (*Paris → Channel Tunnel → London*), and `VIA Rail "The Canadian"` (*Toronto → Vancouver*).
  - **Realistic Airfares, Real-World Airlines & Context-Aware Departures**: Route-accurate commercial jet liveries (**Korean Air**, **China Eastern**, **Singapore Airlines**, **ANA**, **Qantas**, **British Airways**, **Lufthansa**, **Air France**, **Air Canada**, **United Airlines**, and **SWISS**), car-free mountain rules, and a simplified **Direct Departures** board that only displays destinations actually reachable from your current station (e.g., only Gondola lines at Ski Peak, only local Zürich stops from Bahnhofstrasse, and international flights only at airports).
- **Multilingual Local Voice-Overs & Authentic National Flags**:
  - Speaks local greetings, shop welcomes, and KO exclamations via the Web Speech API (`de-CH` Swiss-German, `de-DE`, `fr-CH` / `fr-FR`, `it-CH`, `en-GB`, `en-CA`, `en-US`, `zh-CN` Mandarin, `ko-KR` Korean, `en-SG` Singlish, `ja-JP` Japanese, `en-AU` Australian English) and renders accurate vector flags (`🇨🇭 🇨🇳 🇰🇷 🇸🇬 🇯🇵 🇦🇺 🇩🇪 🇫🇷 🇬🇧 🇨🇦 🇺🇸`).
- **Context-Specific Sports & Skyscraper Elevators**:
  - **Alpine Skiing (`3,020m`)**: Equip Stöckli skis to match fast downhill Ski Enforcers and launch off snow ramps.
  - **Paragliding (`2,450m` First Cliff & Interlaken Höhematte)**: Buy a Paraglider Wing to soar on thermal updrafts and fight aerial enemies.
  - **Swimming**: Swim in **Hallenbad Oerlikon's 50m Olympic pool**, **Lake Zurich**, **Lake Geneva**, **Lake Lugano**, **Vancouver's Burrard Inlet**, and **Sydney Harbour**.
  - **Prime Tower Zürich**: Clear guards floor-by-floor (`Fl.1 → Fl.18 → Fl.35`) to unlock animated high-speed glass elevators up to *Clouds Café*.
- **RPG Skill Leveling, Dynamic Enemy Scaling & 🍀 Swisslos**:
  - Start at **Lv.1** and train at **Google Zürich**, **Hallenbad Oerlikon**, **Oerlikon Boxing**, **Roche Basel**, **CERN Geneva**, **CSCS Lugano**, **ETH Robotics**, **London Savile Row**, **Toronto Vector AI Lab**, **Silicon Valley AI Keynote**, **Seoul Kukkiwon Taekwondo**, **Shanghai Bund Wushu**, and **Tokyo Nekketsu Dojo**.
  - Enemies and bosses dynamically scale up in level, stamina, XP, and drop larger Swiss Franc banknotes (`CHF 20` up to purple `CHF 1,000` notes) as you grow stronger — or test your luck on **Swisslos Subito!** (`up to CHF 600`) and **Swiss Lotto 6/42** (`up to CHF 3,500`)!
  - **3 Selectable UI Languages (`English` • `中文` • `Deutsch`)**: Switch the entire interface, HUD, controls bar, mission dossiers, and ability names cleanly anytime with zero mixed-language clutter.
  - **All 16 *Warcraft III* Heroes across 4 Races (`64 Abilities & Lv.6 Ultimates`)**:
    - **Human Alliance**: `Paladin`, `Archmage`, `Mountain King`, `Blood Mage`
    - **Orc Horde**: `Blademaster`, `Far Seer`, `Tauren Chieftain`, `Shadow Hunter`
    - **Undead Scourge**: `Death Knight`, `Lich`, `Dreadlord`, `Crypt Lord`
    - **Night Elf Sentinels**: `Demon Hunter`, `Keeper of the Grove`, `Priestess of the Moon`, `Warden`
    - **Start-of-Campaign Hero Lock & Bahnhofstrasse Opening**: Pick one of the 16 Warcraft III Heroes at the beginning of a new game and begin your mission on **Zürich Bahnhofstrasse & Paradeplatz**.
    - **Altar of Heroes Resurrection & Enemy Hero Skills**: Enemies wield MP-powered Warcraft III abilities (*Storm Bolt, Mana Burn, Frost Nova, Entangling Roots, Healing Wave, Chain Lightning, Shockwave, Wind Walk, Bladestorm, Avatar*). If your hero falls in combat, you must spend **CHF at the Altar of Heroes** to resurrect — with revival fees scaling steeply by hero level!

---

## 🕵️‍♂️ The 7-Chapter Campaign

1. **Chapter 1 — 🦊 Zürich Foxtrail ("Trail Züri-Fuchs")**: Follow clues across *Bahnhof Stadelhofen* → *VBZ Tram 6* to *Zoo Zürich* → *SZU S10* to *Uetliberg (871m)*.
2. **Chapter 2 — 🏊 Hallenbad Oerlikon & Interlaken**: Learn *Schwiizerdütsch* (`"Chuchichäschtli!"`) and 50m Olympic swimming at *Hallenbad Oerlikon*, then ride *SBB IC61* to *Interlaken Ost* beneath the Eiger, Mönch & Jungfrau.
3. **Chapter 3 — 🏢 Prime Tower Skyscraper Raid**: Fight floor-by-floor via Glass Elevators up to *Clouds Café* on the 35th floor.
4. **Chapter 4 — 🥨 Munich & 🎡 London MI6**: Ride *SBB EuroCity EC 196* to *Munich's Marienplatz Brauhaus*, then cross via *Paris / Eurostar* to *London's Westminster MI6 Pub* when Ambassador Keller is kidnapped!
5. **Chapter 5 — 🍁 Toronto, Vancouver & 🌉 Silicon Valley**: Track the relay across *Toronto's CN Tower* and *Vancouver's Canada Place*, then fly *United* to *SFO* and hail a *Yellow Cab (42 km)* to the *Silicon Valley AI Conference*.
6. **Chapter 6 — 🇰🇷 Seoul, 🇸🇬 Singapore & Asia-Pacific**: Decode the *Namsan Cyber-Chip* in *Seoul*, recover Uncle Tan's *Merlion Chilli Crab Microfilm* in *Singapore*, and defeat Syndicate Chiefs across *Seoul, Singapore, Shanghai, Tokyo, and Sydney*.
7. **Chapter 7 — 🇨🇭 Operation Edelweiss Finale**: Fly back to *Zürich*, storm *ETH Polyterrasse*, defeat *Big Ueli*, and rescue *Ambassador Keller*!

---

## 📁 Project Structure

```text
limmat-city-ransom/
├── index.html        # Zero-server entry point (1280x720 Retina Canvas + Arcade Cabinet UI)
├── css/
│   └── style.css     # Responsive Swiss arcade cabinet styling & optional CRT scanlines
├── js/
│   ├── audio.js      # Web Audio chiptune synthesizer, SFX & multilingual Web Speech voice-overs
│   ├── data.js       # 40 Swiss/global zones, shops, Swisslos, real airlines & transit routes/fares
│   ├── heroes.js     # EN/中文/DE i18n engine + all 16 Warcraft III Heroes (4 Races × 4 Heroes)
│   ├── story.js      # Trilingual 7-Chapter Operation Edelweiss & Zürich Foxtrail campaign engine
│   ├── vehicles.js   # Vector VBZ Cobra tram, buses, SBB/SZU/TGV trains & live Perlschnur stop bar
│   ├── sprites.js    # HD fighters, 11 national flags, landmarks, ski/swim/paraglide & shop scenes
│   └── game.js       # Core 60fps loop, physics, dynamic level scaling, combat & state machine
└── README.md
```

---

## 📜 License

MIT License — feel free to fork, remix, and add your favorite cities and transit lines!
