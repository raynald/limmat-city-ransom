// Zürich Foxtrail + Hallenbad Oerlikon / Interlaken + Munich / London / Canada / Silicon Valley / Seoul / Singapore Campaign
(function () {
  "use strict";

  const MISSIONS = [
    {
      chapter: 1,
      codeName: "🦊 FOXTRAIL: TRAIL ZÜRI-FUCHS",
      title: "1. ZÜRICH FOXTRAIL: STADELHOFEN -> ZOO -> UETLIBERG",
      giver: "AMBASSADOR KELLER (AT ZÜRICH HB)",
      ambassadorStatus: "BRIEFING AT ZÜRICH HB",
      lines: [
        "Grüezi Agent! Solve our 3-stop ZÜRICH FOXTRAIL (+CHF 360 total stipend!)",
        "or play 🍀 SWISSLOS at SBB / k kiosk counters to build your travel fund:",
        "• POST 1: Ride S-Bahn S16 or Tram 11 to STADELHOFEN & inspect the 🦊 Dial!",
        "• POST 2: Ride VBZ TRAM 6 up Zürichberg to ZOO ZÜRICH & check the 🦊 Periscope!",
        "• POST 3: From Zürich HB, ride SZU S10 to UETLIBERG (871m) for the Keycard!"
      ],
      hudHint: (st) => {
        if (st.foxStep === 0) {
          return st.zoneIndex === 28
            ? "🦊 FOXTRAIL 1/3: Walk right to the orange 🦊 FOXTRAIL POST at Stadelhofen & press [E]!"
            : "🦊 FOXTRAIL 1/3: Take S-Bahn S16 or Tram 11 to STADELHOFEN [Press T]!";
        }
        if (st.foxStep === 1) {
          return st.zoneIndex === 29
            ? "🦊 FOXTRAIL 2/3: Walk right to the 🦊 PENGUIN PERISCOPE at Zoo Zürich & press [E]!"
            : "🦊 FOXTRAIL 2/3: Clue says 'Take VBZ TRAM 6 to ZOO ZÜRICH' [Press T]!";
        }
        return st.zoneIndex === 30
          ? "🦊 FOXTRAIL 3/3: Inspect the 🦊 SUMMIT TELESCOPE on Uetliberg [E] for the Keycard!"
          : "🦊 FOXTRAIL 3/3: Go to ZÜRICH HB & ride SZU S10 to UETLIBERG (871m) [Press T]!";
      }
    },
    {
      chapter: 2,
      codeName: "OPERATION SCHWIIZERDÜTSCH & JUNGFRAU",
      title: "2. HALLENBAD OERLIKON (LEARN SWISS) -> INTERLAKEN!",
      giver: "AMBASSADOR KELLER",
      ambassadorStatus: "ACTIVE AT ZÜRICH HB",
      lines: [
        "To meet our Bernese Oberland informant in INTERLAKEN, you must pass as a true Swiss!",
        "1) Go to HALLENBAD OERLIKON [T -> Oerlikon / Bad / Uetli] & take Bademeister",
        "   Beat's ★ LEARN SWISS ('Schwiizerdütsch') & 50m Olympic Swim Course!",
        "2) Swim laps if you like, then ride SBB IC61 (via Bern, Thun & Spiez) to",
        "   INTERLAKEN OST and give Heiri the Swiss password inside CHALET JUNGFRAU!"
      ],
      hudHint: (st) => {
        if (!st.learnedSwiss) {
          return st.zoneIndex === 33
            ? "MISSION 2A: Enter HALLENBAD OERLIKON [E] & take ★ Learn Swiss & 50m Swim!"
            : "MISSION 2A: Travel to HALLENBAD OERLIKON [Press T -> Oerlikon / Bad / Uetli]!";
        }
        return st.zoneIndex === 34
          ? "MISSION 2B: Enter CHALET JUNGFRAU [E] in Interlaken & give your Swiss password!"
          : "MISSION 2B: Ride SBB IC61 to INTERLAKEN OST [Press T -> Interlaken & Alps]!";
      }
    },
    {
      chapter: 3,
      codeName: "OPERATION GLASS SKYSCRAPER",
      title: "3. PRIME TOWER: FIGHT FLOOR-BY-FLOOR TO 35TH FL. CAFÉ",
      giver: "ALPINE GUIDE HEIRI & AMBASSADOR KELLER",
      ambassadorStatus: "MONITORING FROM ZÜRICH",
      lines: [
        "Heiri's Interlaken ledger unlocked PRIME TOWER (Bhf. Hardbrücke / Altstetten)!",
        "1) Take S-Bahn or Tram 4 to PRIME TOWER (FL.1) [T -> Oerlikon / Bad / Uetli].",
        "2) Clear ALL guards on Floor 1 & Floor 18 to unlock the Glass Elevators!",
        "3) Ride the Elevator to FLOOR 35 and order the ★ SKY LUNCH at",
        "   CLOUDS TOP-FLOOR CAFÉ to uncover Big Ueli's Munich & London trail!"
      ],
      hudHint: (st) => {
        if (st.zoneIndex === 18) return "MISSION 3: Clear Floor 1 guards, then press [E] at the ELEVATOR -> Floor 18!";
        if (st.zoneIndex === 19) return "MISSION 3: Clear Floor 18 guards, then press [E] at the ELEVATOR -> Floor 35!";
        if (st.zoneIndex === 20) return "MISSION 3: Enter CLOUDS 35TH FLOOR CAFÉ [E] & order the ★ Sky Lunch!";
        return "MISSION 3: Travel to PRIME TOWER (FL.1) [Press T -> Oerlikon / Bad / Uetli]!";
      }
    },
    {
      chapter: 4,
      codeName: "OPERATION BAVARIA & WHITEHALL",
      title: "4. MUNICH (EUROCITY) -> PARIS / EUROSTAR -> LONDON MI6!",
      giver: "AMBASSADOR KELLER",
      ambassadorStatus: "EN ROUTE BRIEFING",
      lines: [
        "Follow the European courier across MUNICH and LONDON [T -> Munich / Paris / UK]:",
        "1) Ride SBB EUROCITY EC 196 (CHF 68 via St. Gallen & Lindau) or Fly to MUNICH,",
        "   and order the ★ Bavarian Cipher Brezn at MARIENPLATZ BRAUHAUS!",
        "2) Travel via PARIS (TGV + Eurostar 9014 under the Channel Tunnel) or Fly",
        "   to LONDON, and visit MI6 Agent Arthur inside THE CROWN & MI6 PUB!"
      ],
      hudHint: (st) => {
        if (!st.munichDone) {
          return st.zoneIndex === 35
            ? "MISSION 4A: Enter MARIENPLATZ BRAUHAUS [E] in Munich for the ★ Bavarian Cipher!"
            : "MISSION 4A: Ride SBB EuroCity EC 196 or Fly to MUNICH [Press T -> Munich / Paris / UK]!";
        }
        return st.zoneIndex === 36
          ? "MISSION 4B: Enter THE CROWN & MI6 PUB [E] in London for the ★ Whitehall Flash!"
          : "MISSION 4B: Ride Eurostar (via Paris) or Fly to LONDON [Press T -> Munich / Paris / UK]!";
      }
    },
    {
      chapter: 5,
      codeName: "RED ALERT: CANADA & SILICON VALLEY",
      title: "5. TORONTO & VANCOUVER -> UNITED SFO -> SILICON VALLEY!",
      giver: "MI6 LONDON — AMBASSADOR KIDNAPPED!!",
      ambassadorStatus: "🚨 KIDNAPPED BY BIG UELI!!",
      lines: [
        "🚨 MI6 FLASH: Big Ueli KIDNAPPED AMBASSADOR KELLER! (+CHF 1,500 Wired!)",
        "1) Fly to TORONTO or VANCOUVER [T -> Toronto & Vancouver], ride VIA Rail",
        "   'The Canadian' west, & decrypt the Pacific Relay at VANCOUVER GASTOWN!",
        "2) Fly UNITED AIRLINES (CHF 290 from Vancouver) to SFO AIRPORT,",
        "   hail a TAXI (42 km, CHF 75) to SILICON VALLEY & attend the ★ AI KEYNOTE!"
      ],
      hudHint: (st) => {
        if (!st.canadaDone) {
          if (st.zoneIndex === 37) return "MISSION 5A: In Toronto! Train at CN Tower Lab or ride VIA Rail / walk right to VANCOUVER!";
          if (st.zoneIndex === 38) return "MISSION 5A: Enter GASTOWN MAPLE & RELAY [E] in Vancouver to decrypt the Pacific signal!";
          return "MISSION 5A: Fly to TORONTO or VANCOUVER [Press T -> Toronto & Vancouver]!";
        }
        if (st.zoneIndex === 22) return "MISSION 5B: At SFO! Take a TAXI [Press T or Cab Stand] (42 km) to SILICON VALLEY!";
        if (st.zoneIndex === 23) return "MISSION 5B: Enter GLOBAL AI CONFERENCE HALL [E] & attend the ★ AI Keynote!";
        return "MISSION 5B: Fly UNITED AIRLINES from Vancouver to SFO AIRPORT [Press T -> SFO & Silicon Valley]!";
      }
    },
    {
      chapter: 6,
      codeName: "OPERATION SEOUL, MERLION & PACIFIC",
      title: "6. SEOUL & SINGAPORE STORIES + DEFEAT 2 APAC CHIEFS!",
      giver: "DR. CHEN — AI SUMMIT INTELLIGENCE",
      ambassadorStatus: "🚨 HELD IN SECRET VAULT",
      lines: [
        "AI Summit wired CHF 2,850! Complete our East & Southeast Asia ops [T -> Seoul / SG / APAC]:",
        "1) Fly to SEOUL (Incheon ICN) & decode the ★ Cyber-Chip at MYEONGDONG K-BBQ!",
        "2) Fly to SINGAPORE & recover the ★ Merlion Microfilm at MARINA BAY HAWKER CENTRE!",
        "3) Defeat AT LEAST 2 SYNDICATE STATION CHIEFS (+CHF 1,250 each!) across",
        "   SEOUL, SINGAPORE, SHANGHAI, TOKYO, or SYDNEY!"
      ],
      hudHint: (st) => {
        if (!st.seoulDone) {
          return st.zoneIndex === 39
            ? "MISSION 6A: Enter MYEONGDONG K-BBQ [E] in Seoul to decode the ★ Namsan Cyber-Chip!"
            : "MISSION 6A: Fly from SFO to SEOUL [Press T -> Seoul / SG / APAC]!";
        }
        if (!st.singaporeDone) {
          return st.zoneIndex === 25
            ? "MISSION 6B: Enter MARINA BAY HAWKER CENTRE [E] in Singapore for the ★ Merlion Microfilm!"
            : "MISSION 6B: Fly to SINGAPORE [Press T -> Seoul / SG / APAC] for the Merlion Microfilm!";
        }
        return `MISSION 6C: Defeat Syndicate Station Chiefs in Seoul/Singapore/Shanghai/Tokyo/Sydney (${st.apacCleared.size}/2)!`;
      }
    },
    {
      chapter: 7,
      codeName: "OPERATION EDELWEISS FINALE",
      title: "7. RETURN TO ZÜRICH & RESCUE AMBASSADOR KELLER!",
      giver: "SWISS FEDERAL INTELLIGENCE",
      ambassadorStatus: "🚨 CAPTIVE ON ETH POLYTERRASSE!",
      lines: [
        "SEOUL CHIP + SINGAPORE MICROFILM COMBINED! Big Ueli is holding",
        "AMBASSADOR KELLER captive right above Zürich on ETH POLYTERRASSE!",
        "1) Fly back to ZÜRICH AIRPORT (ZRH) (+CHF 1,650 Extraction Wire received!).",
        "2) Ride Tram 10/6 or S-Bahn back to ETH POLYTERRASSE.",
        "3) Defeat high-level BIG UELI to rescue Ambassador Keller!"
      ],
      hudHint: (st) =>
        st.zoneIndex === 5
          ? "FINAL MISSION: Defeat BIG UELI on ETH Polyterrasse to rescue Ambassador Keller!"
          : "FINAL MISSION: Return to ZÜRICH -> ETH POLYTERRASSE [Press T] & rescue the Ambassador!"
    }
  ];

  const FOXTRAIL_CLUES = {
    1: "🦊 CLUE 1 SOLVED (+CHF 45)! Bronze chime plays 6 notes: 'Take VBZ TRAM 6 up to ZOO ZÜRICH!'",
    2: "🦊 CLUE 2 SOLVED (+CHF 65)! Periscope spots a mirror at 871m: 'Take SZU S10 from HB to UETLIBERG!'",
    3: "🦊 FOXTRAIL COMPLETE! Found MASTER KEYCARD! Next: Learn Swiss at HALLENBAD OERLIKON!"
  };

  function createStoryState() {
    return {
      chapter: 1, // 1..7, 8 = victory!
      foxStep: 0, // 0..3
      munichDone: false,
      parisDone: false,
      canadaDone: false,
      seoulDone: false,
      singaporeDone: false,
      apacCleared: new Set(),
      showDossier: true
    };
  }

  function getCurrentMission(story) {
    const idx = Math.min(MISSIONS.length - 1, Math.max(0, story.chapter - 1));
    return MISSIONS[idx];
  }

  function getZoneStoryNPC(zoneIndex, story) {
    if (zoneIndex === 0 && story.chapter <= 4) {
      return {
        id: "ambassador_hb",
        name: "AMBASSADOR KELLER",
        role: "MISSION BRIEFING [E]",
        x: 270,
        z: 545,
        shirt: "#1e3a8a",
        pants: "#0f172a",
        hair: "#e2e8f0",
        skin: "#f4c29f",
        style: "tie"
      };
    }

    if (zoneIndex === 4 && story.chapter <= 3) {
      return {
        id: "agent_celine",
        name: "AGENT CÉLINE",
        role: "ZRH COURIER BONUS [E]",
        x: 1360,
        z: 552,
        shirt: "#dc2626",
        pants: "#1e293b",
        hair: "#fde047",
        skin: "#f4c29f",
        style: "cap"
      };
    }

    return null;
  }

  function drawMissionDossierModal(ctx, story, player) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawSwissFlag, FONT_MONO } = window.ZCR;
    const m = getCurrentMission(story);

    ctx.fillStyle = "rgba(5, 8, 16, 0.9)";
    ctx.fillRect(0, 0, W, H);

    drawRoundedBox(ctx, 110, 56, W - 220, H - 112, 18, "#0f172a", "#facc15", 3.5);
    drawRoundedBox(ctx, 114, 60, W - 228, 76, 14, story.chapter === 1 ? "#ea580c" : "#991b1b");

    drawSwissFlag(ctx, 144, 78, 42);
    drawCrispText(ctx, `TOP SECRET DOSSIER  •  ${m.codeName}`, 204, 96, {
      size: 22,
      color: "#fde047"
    });
    drawCrispText(ctx, `AMBASSADOR STATUS: ${m.ambassadorStatus}`, 204, 122, {
      size: 14.5,
      color: "#ffffff",
      outline: null
    });

    drawCrispText(ctx, `CHAPTER ${Math.min(7, story.chapter)} / 7`, W - 144, 106, {
      size: 20,
      align: "right",
      family: FONT_MONO,
      color: "#fef08a"
    });

    drawCrispText(ctx, m.title, 152, 182, { size: 23, color: "#38bdf8" });
    drawCrispText(ctx, `FROM: ${m.giver}`, 152, 214, { size: 15.5, color: "#fca5a5", outline: null });

    drawRoundedBox(ctx, 148, 232, W - 296, 254, 12, "#162033", "#334155", 2);
    m.lines.forEach((line, idx) => {
      drawCrispText(ctx, line, 174, 274 + idx * 40, {
        size: 17.5,
        weight: "600",
        color: "#f8fafc",
        outline: null
      });
    });

    drawCrispText(
      ctx,
      `LV.${player.level}  •  SWISS-GERMAN: ${player.learnedSwiss ? "FLUENT ✓" : "NOT YET"}  •  CHF ${player.chf}  •  APAC CHIEFS: ${story.apacCleared.size}/2`,
      W / 2,
      524,
      { size: 15.5, align: "center", color: "#4ade80", family: FONT_MONO }
    );

    drawRoundedBox(ctx, 390, 566, 500, 54, 12, "#16a34a", "#ffffff", 2.5);
    drawCrispText(ctx, "ACCEPT MISSION & CONTINUE [ENTER / SPACE / B]", 640, 600, {
      size: 19,
      align: "center",
      color: "#ffffff"
    });
  }

  window.ZCR = window.ZCR || {};
  Object.assign(window.ZCR, {
    MISSIONS,
    FOXTRAIL_CLUES,
    createStoryState,
    getCurrentMission,
    getZoneStoryNPC,
    drawMissionDossierModal
  });
})();
