# Changelog

All notable changes to **Limmat City Ransom: Operation Edelweiss** are documented in this file.
This project follows [Semantic Versioning](https://semver.org/).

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
