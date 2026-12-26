// Chiptune Synthesizer & Sound Effects for Global City Ransom HD
(function () {
  "use strict";

  class ChiptuneAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.currentTrack = null;
      this.desiredTrack = null;
      this.stepIndex = 0;
      this.timer = null;
      this.noiseBuffer = null;
      this.trackStepBookmarks = new Map();
      this.composedCache = new Map();
    }

    ensureContext() {
      if (this.muted) return false;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.noiseBuffer = this.createNoiseBuffer();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      return true;
    }

    createNoiseBuffer() {
      const bufferSize = this.ctx.sampleRate * 0.6;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }

    toggleMute() {
      this.muted = !this.muted;
      if (this.muted) {
        this.stopMusic();
        if (typeof window !== "undefined" && window.speechSynthesis) {
          try {
            window.speechSynthesis.cancel();
          } catch (_) {}
        }
      } else if (this.desiredTrack) {
        this.playMusic(this.desiredTrack);
      }
      return this.muted;
    }

    // --- MULTILINGUAL LOCAL VOICE-OVER (WEB SPEECH SYNTHESIS — AUTHENTIC 26-CANTON SWISS LANGUAGES!) ---
    getCantonVoiceRegion(zone) {
      if (!zone) return null;
      const c =
        zone.canton ||
        (typeof window !== "undefined" && window.ZCR && window.ZCR.getZoneCantonCode
          ? window.ZCR.getZoneCantonCode(zone)
          : null);
      if (!c) return null;
      // Bilingual / Trilingual Cantons resolved by exact zone/city!
      if (c === "VS") {
        // Upper Valais (Zermatt, Brig, Pfynwald) -> Walliserdeutsch; Lower Valais (Sion) -> French!
        return zone.voiceLang === "de-CH" || [68, 78, 110].includes(zone.id) ? "de_ch_vs" : "fr_ch";
      }
      if (c === "FR") {
        if (zone.id === 96) return "fr_ch_bilingual"; // Murten / Morat (bilingual FR/DE)
        return "fr_ch"; // Fribourg & Gruyères
      }
      if (["GE", "VD", "NE", "JU"].includes(c)) return "fr_ch";
      if (c === "TI") return "it_ch";
      if (c === "GR") return "rm_de_ch";
      if (["BS", "BL"].includes(c)) return "de_ch_bs";
      if (c === "BE") return "de_ch_be";
      if (["SG", "AR", "AI", "GL"].includes(c)) return "de_ch_east";
      return "de_ch";
    }

    getNativeSwissPlaceLabel(zone, voiceRegion) {
      if (!zone) return "Zürich";
      if (zone.voicePlace) return zone.voicePlace;
      const id = zone.id;
      const nativeById = {
        0: "am Zürich Hauptbahnhof",
        1: "an der Bahnhofstrasse und am Paradeplatz",
        2: "an der Europaallee in Zürich",
        3: "am Bürkliplatz am Zürichsee",
        4: "am Flughafen Zürich in Kloten",
        5: "auf der ETH Polyterrasse",
        6: "in Luzern bei der Kapellbrücke",
        7: "in Kriens bei Luzern",
        8: "auf dem Titlis",
        9: "auf dem First in Grindelwald",
        10: "in Basel am Rhein",
        11: "bei den Roche-Türmen in Basel",
        12: "am EuroAirport Basel",
        13: "à Genève Cornavin",
        14: "au CERN à Genève",
        15: "à l'Aéroport de Genève",
        16: "a Lugano",
        17: "al Parco Ciani di Lugano",
        18: "beim Prime Tower in Zürich",
        19: "im Prime Tower Zürich",
        20: "im Prime Tower Zürich",
        28: "am Bahnhof Stadelhofen",
        29: "im Zoo Zürich",
        30: "auf dem Uetliberg",
        31: "in Zürich Oerlikon",
        32: "in Zürich Altstetten",
        33: "im Hallenbad Oerlikon",
        34: "in Interlaken Ost",
        40: "beim Grossmünster an der Limmat",
        41: "beim Opernhaus Zürich",
        42: "beim Landesmuseum Zürich",
        43: "auf der ETH Hönggerberg",
        44: "auf dem Campus Irchel",
        45: "in Bern beim Bundeshaus",
        46: "in Aarau im Aargau",
        47: "in Solothurn an der Aare",
        48: "à Fribourg",
        49: "in Liestal im Baselbiet",
        50: "à Delémont dans le Jura",
        51: "à Neuchâtel",
        52: "à Lausanne",
        53: "à Sion en Valais",
        54: "in Zug am Zugersee",
        55: "in Schwyz",
        56: "in Altdorf im Kanton Uri",
        57: "in Stans in Nidwalden",
        58: "in Sarnen in Obwalden",
        59: "in Schaffhausen beim Munot",
        60: "in Frauenfeld im Thurgau",
        61: "am Bahnhof St. Gallen",
        62: "in Herisau im Appenzellerland",
        63: "in Appenzell",
        64: "in Glarus",
        65: "in Chur in Graubünden",
        66: "im Sihlwald",
        67: "dans la forêt du Jura et du Creux du Van",
        68: "im Pfynwald im Wallis",
        69: "auf dem Flugplatz Meiringen",
        70: "im Heididorf Maienfeld",
        71: "beim Kernkraftwerk Leibstadt",
        72: "im Gotthard-Bunker",
        73: "in Arth-Goldau bei der Rigi",
        74: "beim Kloster Einsiedeln",
        75: "in Brunnen am Vierwaldstättersee",
        76: "beim Bärenpark in Bern",
        77: "in Thun am Thunersee",
        78: "in Zermatt am Matterhorn",
        79: "à Montreux et au Château de Chillon",
        80: "in St. Moritz im Engadin",
        81: "a Bellinzona, città dei castelli",
        82: "am Rheinfall bei Neuhausen",
        83: "in Rapperswil am Zürichsee",
        84: "à Gruyères",
        85: "in Andermatt am Gotthard",
        86: "in Baar am Zugersee"
      };
      if (nativeById[id]) return nativeById[id];
      const cleanCity = (zone.city || zone.shortName || "Schweiz")
        .replace(/\s*\([A-Z]{2}\)\s*/g, "")
        .trim();
      if (voiceRegion === "fr_ch" || voiceRegion === "fr_ch_bilingual") return `à ${cleanCity}`;
      if (voiceRegion === "it_ch") return `a ${cleanCity}`;
      return `in ${cleanCity}`;
    }

    getCityVoiceProfile(city, zone) {
      if (zone && zone.theme === "hallenbad") {
        return {
          lang: "de-CH",
          fallback: "de-DE",
          arrivalVoice: "Grüezi wohl im Hallenbad Oerlikon! Hopp is Wasser!",
          arrivalBubble: "GRÜEZI IM HALLENBAD OERLIKON!",
          koVoice: "Gopferdeckel! Badi-Regle beachte!",
          koBubble: "GOPFERDECKEL!! SPLASH!!"
        };
      }

      // Authentic 26-Canton Swiss Linguistic Profiles (French / Italian / Romansh-German / Swiss-German dialects)!
      const swRegion = this.getCantonVoiceRegion(zone);
      if (swRegion) {
        const place = this.getNativeSwissPlaceLabel(zone, swRegion);
        const placeUpper = place.toUpperCase();
        if (swRegion === "fr_ch") {
          return {
            lang: "fr-CH",
            fallback: "fr-FR",
            arrivalVoice: `Bonjour et bienvenue ${place}!`,
            arrivalBubble: `BIENVENUE ${placeUpper}!`,
            koVoice: "Sapristi! Quelle force!",
            koBubble: "SAPRISTI!! QUELLE FORCE!!"
          };
        }
        if (swRegion === "fr_ch_bilingual") {
          return {
            lang: "fr-CH",
            fallback: "fr-FR",
            arrivalVoice: `Bonjour et Grüezi! Bienvenue ${place}!`,
            arrivalBubble: `BIENVENUE / GRÜEZI ${placeUpper}!`,
            koVoice: "Sapristi! Magnifique!",
            koBubble: "SAPRISTI!! SUPER!!"
          };
        }
        if (swRegion === "it_ch") {
          return {
            lang: "it-CH",
            fallback: "it-IT",
            arrivalVoice: `Buongiorno! Benvenuti ${place}!`,
            arrivalBubble: `BENVENUTI ${placeUpper}!`,
            koVoice: "Mamma mia! Che colpo!",
            koBubble: "MAMMA MIA!! AHI!!"
          };
        }
        if (swRegion === "rm_de_ch") {
          return {
            lang: "de-CH",
            fallback: "de-DE",
            arrivalVoice: `Allegra! Grüezi wohl ${place}!`,
            arrivalBubble: `ALLEGRA! GRÜEZI ${placeUpper}!`,
            koVoice: "Allegra! Was für en Schlag!",
            koBubble: "ALLEGRA!! BÜNDNER POWER!!"
          };
        }
        if (swRegion === "de_ch_bs") {
          return {
            lang: "de-CH",
            fallback: "de-DE",
            arrivalVoice: `Sali zämme! Willkommen ${place}!`,
            arrivalBubble: `SALI ZÄMME! WILLKOMMEN ${placeUpper}!`,
            koVoice: "Jä sowieso nit!",
            koBubble: "SALI MERCI!!"
          };
        }
        if (swRegion === "de_ch_be") {
          return {
            lang: "de-CH",
            fallback: "de-DE",
            arrivalVoice: `Grüezi wohl! Willkommen ${place}!`,
            arrivalBubble: `GRÜEZI WOHL ${placeUpper}!`,
            koVoice: "Potz Holzöpfel und Zipfelchappe!",
            koBubble: "POTZ HOLZÖPFEL!!"
          };
        }
        if (swRegion === "de_ch_vs") {
          return {
            lang: "de-CH",
            fallback: "de-DE",
            arrivalVoice: `Grüezi wohl! Willkommen ${place}!`,
            arrivalBubble: `GRÜEZI WOHL ${placeUpper}!`,
            koVoice: "Hopp Wallis! Jesses Gott!",
            koBubble: "HOPP WALLIS!!"
          };
        }
        if (swRegion === "de_ch_east") {
          return {
            lang: "de-CH",
            fallback: "de-DE",
            arrivalVoice: `Hoi zäme! Willkommen ${place}!`,
            arrivalBubble: `HOI ZÄME! WILLKOMMEN ${placeUpper}!`,
            koVoice: "Potz Blitz! Was für e Chraft!",
            koBubble: "HOI ZÄME!! POTZ BLITZ!!"
          };
        }
        return {
          lang: "de-CH",
          fallback: "de-DE",
          arrivalVoice: `Grüezi mitenand! Willkommen ${place}!`,
          arrivalBubble: `GRÜEZI! WILLKOMMEN ${placeUpper}!`,
          koVoice: "Gopferdeckel nomal!",
          koBubble: "GOPFERDECKEL NOMAL!!"
        };
      }

      const profiles = {
        "ZÜRICH": {
          lang: "de-CH",
          fallback: "de-DE",
          arrivalVoice: "Grüezi mitenand! Willkommen in Zürich!",
          arrivalBubble: "GRÜEZI IN ZÜRICH!",
          koVoice: "Gopferdeckel nomal!",
          koBubble: "GOPFERDECKEL NOMAL!!"
        },
        "MUNICH": {
          lang: "de-DE",
          fallback: "de",
          arrivalVoice: "Servus und Grüß Gott in München am Marienplatz!",
          arrivalBubble: "SERVUS IN MÜNCHEN!",
          koVoice: "Oha! Kruzifix nochamal!",
          koBubble: "O'ZAPFT IS!! AUTSCH!!"
        },
        "PARIS": {
          lang: "fr-FR",
          fallback: "fr",
          arrivalVoice: "Bonjour! Bienvenue à Paris!",
          arrivalBubble: "BIENVENUE À PARIS!",
          koVoice: "Mon Dieu! Sacré bleu!",
          koBubble: "SACRÉ BLEU!!"
        },
        "LONDON": {
          lang: "en-GB",
          fallback: "en",
          arrivalVoice: "Mind the gap! Welcome to London, Governor!",
          arrivalBubble: "MIND THE GAP! WELCOME TO LONDON!",
          koVoice: "Blimey! Right in the kisser!",
          koBubble: "BLIMEY!! CRIKEY GOV!!"
        },
        "CANADA": {
          lang: "en-CA",
          fallback: "en-US",
          arrivalVoice: `Welcome to ${zone && zone.shortName.includes("TORONTO") ? "Toronto" : "Vancouver"}, Canada, eh!`,
          arrivalBubble: `WELCOME TO ${zone ? zone.shortName : "CANADA"}, EH!`,
          koVoice: "Sorry about that, buddy, eh!",
          koBubble: "SORRY BUDDY, EH!!"
        },
        "USA": {
          lang: "en-US",
          fallback: "en",
          arrivalVoice:
            zone && zone.id === 133
              ? "Welcome to Cerebral Valley Frontier AI Labs in San Francisco!"
              : zone && zone.id === 135
              ? "Welcome to Sand Hill Road and a16z Venture Row in Menlo Park!"
              : zone && zone.id === 134
              ? "Welcome to SoMa Startup Incubator and Demo Day!"
              : zone && zone.id === 138
              ? "Welcome to Santa Clara Exascale GPU Forge!"
              : `Welcome to ${zone ? zone.shortName : "Silicon Valley, California"}!`,
          arrivalBubble: `WELCOME TO ${zone ? zone.shortName : "SILICON VALLEY"}!`,
          koVoice: "Whoa dude, disrupted!",
          koBubble: "WHOA DUDE!! 10X DISRUPTED!!"
        },
        "NEW YORK": {
          lang: "en-US",
          fallback: "en",
          arrivalVoice: "Ey! Welcome to New York City, Manhattan!",
          arrivalBubble: "WELCOME TO NEW YORK CITY!",
          koVoice: "Fuhgeddaboudit! What a punch!",
          koBubble: "FUHGEDDABOUDIT!!"
        },
        "ROME": {
          lang: "it-IT",
          fallback: "it",
          arrivalVoice: "Buongiorno! Benvenuti a Roma al Colosseo!",
          arrivalBubble: "BENVENUTI A ROMA!",
          koVoice: "Mamma mia! Che botta!",
          koBubble: "MAMMA MIA!! CHE BOTTA!!"
        },
        "MILAN": {
          lang: "it-IT",
          fallback: "it",
          arrivalVoice: "Ciao! Benvenuti a Milano al Duomo!",
          arrivalBubble: "BENVENUTI A MILANO!",
          koVoice: "Madonna! Che colpo!",
          koBubble: "CHE COLPO!! MILANO!!"
        },
        "BERLIN": {
          lang: "de-DE",
          fallback: "de",
          arrivalVoice: "Tach! Willkommen in Berlin am Brandenburger Tor!",
          arrivalBubble: "WILLKOMMEN IN BERLIN!",
          koVoice: "Ick glaub et hackt! Autsch!",
          koBubble: "DIT IS BERLIN!! AUTSCH!!"
        },
        "FRANKFURT": {
          lang: "de-DE",
          fallback: "de",
          arrivalVoice: "Gude! Willkommen in Frankfurt am Main!",
          arrivalBubble: "GUDE! WILLKOMMEN IN FRANKFURT!",
          koVoice: "Oha! Mainhattan-Schlag!",
          koBubble: "GUDE!! MAINHATTAN KNOCKOUT!!"
        },
        "OSAKA": {
          lang: "ja-JP",
          fallback: "ja",
          arrivalVoice: "まいど！おおきに！大阪道頓堀へようこそ！",
          arrivalBubble: "まいど！おおきに！WELCOME TO OSAKA!",
          koVoice: "なんでやねん！強すぎるわ！",
          koBubble: "なんでやねん!! OSAKA K.O.!!"
        },
        "KYOTO": {
          lang: "ja-JP",
          fallback: "ja",
          arrivalVoice: "おいでやす！古都・京都へようこそ！",
          arrivalBubble: "おいでやす！WELCOME TO KYOTO!",
          koVoice: "おおきに、見事な一撃どす！",
          koBubble: "見事どす!! KYOTO SAMURAI K.O.!!"
        },
        "BUSAN": {
          lang: "ko-KR",
          fallback: "ko",
          arrivalVoice: "어서 오이소! 해운대 부산에 오신 걸 환영합니다!",
          arrivalBubble: "어서 오이소! WELCOME TO BUSAN!",
          koVoice: "아이고! 부산 사나이 강하네!",
          koBubble: "아이고!! BUSAN WAVE K.O.!!"
        },
        "HAWAII": {
          lang: "en-US",
          fallback: "en",
          arrivalVoice: "Aloha! E komo mai to Honolulu and Waikiki Beach, Hawaii!",
          arrivalBubble: "ALOHA! WELCOME TO HAWAIʻI!",
          koVoice: "Whoa! Wipeout! That's pure Aloha power!",
          koBubble: "WIPEOUT!! ALOHA KNOCKOUT!!"
        },
        "MADRID": {
          lang: "es-ES",
          fallback: "es",
          arrivalVoice: "¡Hola! ¡Bienvenidos a Madrid!",
          arrivalBubble: "¡BIENVENIDOS A MADRID!",
          koVoice: "¡Madre mía! ¡Qué golpe!",
          koBubble: "¡MADRE MÍA!! ¡QUÉ GOLPE!!"
        },
        "BARCELONA": {
          lang: "es-ES",
          fallback: "ca-ES",
          arrivalVoice: "¡Hola y Benvinguts a Barcelona!",
          arrivalBubble: "BENVINGUTS A BARCELONA!",
          koVoice: "¡Ostres! ¡Quin cop!",
          koBubble: "¡OSTRES!! BARCELONA!!"
        },
        "LISBON": {
          lang: "pt-PT",
          fallback: "pt",
          arrivalVoice: "Olá! Bem-vindos a Lisboa!",
          arrivalBubble: "BEM-VINDOS A LISBOA!",
          koVoice: "Ai meu Deus! Que murro!",
          koBubble: "AI MEU DEUS!! LISBOA!!"
        },
        "OSLO": {
          lang: "nb-NO",
          fallback: "no",
          arrivalVoice: "Hei! Velkommen til Oslo og Oslofjorden!",
          arrivalBubble: "VELKOMMEN TIL OSLO!",
          koVoice: "Uff da! For et slag!",
          koBubble: "UFF DA!! VIKING PUNCH!!"
        },
        "STOCKHOLM": {
          lang: "sv-SE",
          fallback: "sv",
          arrivalVoice: "Hej! Välkommen till Stockholm!",
          arrivalBubble: "VÄLKOMMEN TILL STOCKHOLM!",
          koVoice: "Oj då! Vilken smäll!",
          koBubble: "OJ DÅ!! STOCKHOLM!!"
        },
        "COPENHAGEN": {
          lang: "da-DK",
          fallback: "da",
          arrivalVoice: "Hej! Velkommen til København og Nyhavn!",
          arrivalBubble: "VELKOMMEN TIL KØBENHAVN!",
          koVoice: "Av for pokker! Hvilket slag!",
          koBubble: "AV FOR POKKER!!"
        },
        "REYKJAVÍK": {
          lang: "is-IS",
          fallback: "en-GB",
          arrivalVoice: "Halló! Velkomin til Reykjavíkur á Íslandi!",
          arrivalBubble: "VELKOMIN TIL REYKJAVÍKUR!",
          koVoice: "Vá! Þvílíkt högg!",
          koBubble: "VÁ!! AURORA KNOCKOUT!!"
        },
        "DUBLIN": {
          lang: "en-IE",
          fallback: "en-GB",
          arrivalVoice: "Céad míle fáilte! Top of the morning, welcome to Dublin!",
          arrivalBubble: "CÉAD MÍLE FÁILTE! WELCOME TO DUBLIN!",
          koVoice: "Jaysus! What a wallop!",
          koBubble: "WHAT A WALLOP!! DUBLIN!!"
        },
        "HELSINKI": {
          lang: "fi-FI",
          fallback: "fi",
          arrivalVoice: "Moi! Tervetuloa Helsinkiin!",
          arrivalBubble: "TERVETULOA HELSINKIIN!",
          koVoice: "Perhana! Mikä isku!",
          koBubble: "SISU!! MIKÄ ISKU!!"
        },
        "VIENNA": {
          lang: "de-AT",
          fallback: "de-DE",
          arrivalVoice: "Servus und Grüß Gott! Willkommen in Wien!",
          arrivalBubble: "SERVUS! WILLKOMMEN IN WIEN!",
          koVoice: "Oida! Wos für a Watschn!",
          koBubble: "OIDA!! WIENER WATSCHEN!!"
        },
        "BEIJING": {
          lang: "zh-CN",
          fallback: "zh",
          arrivalVoice: "您好！欢迎来到北京！",
          arrivalBubble: "欢迎来到北京! WELCOME TO BEIJING!",
          koVoice: "哎哟！好功夫！",
          koBubble: "好功夫!! GREAT KUNG FU!!"
        },
        "HONG KONG": {
          lang: "zh-HK",
          fallback: "zh-TW",
          arrivalVoice: "你好！歡迎嚟到香港維多利亞港！",
          arrivalBubble: "歡迎來到香港! WELCOME TO HONG KONG!",
          koVoice: "嘩！好勁嘅功夫！",
          koBubble: "嘩!! WING CHUN POWER!!"
        },
        "AUCKLAND": {
          lang: "en-NZ",
          fallback: "en-AU",
          arrivalVoice: "Kia ora! Welcome to Auckland, Aotearoa New Zealand!",
          arrivalBubble: "KIA ORA! WELCOME TO AUCKLAND!",
          koVoice: "Sweet as! Choice knockout, bro!",
          koBubble: "KIA ORA!! CHOICE HIT!!"
        },
        "AMSTERDAM": {
          lang: "nl-NL",
          fallback: "nl",
          arrivalVoice: "Hoi! Welkom in Amsterdam aan de grachten!",
          arrivalBubble: "WELKOM IN AMSTERDAM!",
          koVoice: "Auw! Wat een klap!",
          koBubble: "WAT EEN KLAP!! AMSTERDAM!!"
        },
        "LUXEMBOURG": {
          lang: "fr-LU",
          fallback: "fr-FR",
          arrivalVoice: "Moien! Bienvenue à Luxembourg-Ville!",
          arrivalBubble: "MOIEN! BIENVENUE À LUXEMBOURG!",
          koVoice: "Oh là là! Moien Power!",
          koBubble: "MOIEN!! OH LÀ LÀ!!"
        },
        "BRUSSELS": {
          lang: "fr-BE",
          fallback: "nl-BE",
          arrivalVoice: "Bonjour! Welkom in Brussel! Bienvenue à Bruxelles!",
          arrivalBubble: "BIENVENUE À BRUXELLES / BRUSSEL!",
          koVoice: "Saperlipopette! Quelle frappe!",
          koBubble: "BRUXELLES!! QUELLE FRAPPE!!"
        },
        "DUBAI": {
          lang: "ar-AE",
          fallback: "en-GB",
          arrivalVoice: "Marhaba! Ahlan wa Sahlan! Welcome to Dubai!",
          arrivalBubble: "MARHABA! WELCOME TO DUBAI!",
          koVoice: "Yalla! What a legendary strike!",
          koBubble: "YALLA!! DUBAI KNOCKOUT!!"
        },
        "SHANGHAI": {
          lang: "zh-CN",
          fallback: "zh",
          arrivalVoice: "欢迎来到上海外滩！",
          arrivalBubble: "欢迎来到上海! WELCOME TO SHANGHAI!",
          koVoice: "哎哟！好厉害的功夫！",
          koBubble: "哎哟! AIYO!! GREAT KUNG FU!!"
        },
        "SEOUL": {
          lang: "ko-KR",
          fallback: "ko",
          arrivalVoice: "안녕하세요! 서울에 오신 것을 환영합니다!",
          arrivalBubble: "안녕하세요! WELCOME TO SEOUL!",
          koVoice: "아이고! 태권도 고수다!",
          koBubble: "아이고! AIGO!! SO STRONG!!"
        },
        "SINGAPORE": {
          lang: "en-SG",
          fallback: "en-GB",
          arrivalVoice: "Welcome to Singapore lah! Steady pom pi pi!",
          arrivalBubble: "WELCOME TO SINGAPORE LAH!",
          koVoice: "Aiyah! Siao liao lah!",
          koBubble: "AIYAH!! SHIOK PUNCH LAH!!"
        },
        "TOKYO": {
          lang: "ja-JP",
          fallback: "ja",
          arrivalVoice: "ようこそ東京・渋谷へ！",
          arrivalBubble: "ようこそ東京へ! WELCOME TO TOKYO!",
          koVoice: "うわーっ！まいった！",
          koBubble: "まいった!! MAITTA!!"
        },
        "SYDNEY": {
          lang: "en-AU",
          fallback: "en-GB",
          arrivalVoice: "G'day mate! Welcome to Sydney Harbour!",
          arrivalBubble: "G'DAY MATE! WELCOME TO SYDNEY!",
          koVoice: "Crikey! Fair dinkum knockout!",
          koBubble: "CRIKEY MATE!! STREWTH!!"
        }
      };
      return profiles[city] || profiles["ZÜRICH"];
    }

    speakText(text, langCode = "de-CH", fallbackLang = "de", rate = 1.02, pitch = 1.0) {
      if (this.muted || !text) return;
      if (typeof window === "undefined" || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
      try {
        const synth = window.speechSynthesis;
        synth.cancel();
        const utter = new window.SpeechSynthesisUtterance(text);
        const voices = synth.getVoices ? synth.getVoices() : [];
        const norm = (s) => String(s || "").toLowerCase().replace("_", "-");
        const target = norm(langCode);
        const fb = norm(fallbackLang);
        const base = target.split("-")[0];

        const chosen =
          voices.find((v) => norm(v.lang) === target) ||
          voices.find((v) => norm(v.lang) === fb) ||
          voices.find((v) => norm(v.lang).startsWith(base + "-")) ||
          voices.find((v) => norm(v.lang) === base);

        if (chosen) utter.voice = chosen;
        utter.lang = chosen ? chosen.lang : langCode;
        utter.volume = 0.92;
        utter.rate = rate;
        utter.pitch = pitch;
        synth.speak(utter);
      } catch (_) {}
    }

    speakZoneArrival(_zone) {
      // Silenced: continuous Open-World exploration stays crisp without repetitive "Grüezi..." TTS voice spam!
      try {
        if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
      } catch (_) {}
    }

    speakShopWelcome(_shop, _zone) {
      // Silenced: avoid repetitive browser TTS "Grüezi..." chatter on shop entry; crisp SFX & on-screen dialogue remain active!
    }

    speakEnemyKO(_zone) {
      // Silenced: keep combat audio crisp without TTS voice spam!
    }

    playTone(freq, duration, type = "square", gainVal = 0.08, slideTo = null, delay = 0) {
      if (!this.ensureContext()) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
      }
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    }

    playNoise(duration, gainVal = 0.09, filterFreq = 1200, delay = 0) {
      if (!this.ensureContext() || !this.noiseBuffer) return;
      const now = this.ctx.currentTime + delay;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(filterFreq, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
      src.stop(now + duration + 0.01);
    }

    // --- COMBAT, RPG & SPORT SFX ---
    sfxPunch() {
      this.playNoise(0.06, 0.14, 900);
      this.playTone(170, 0.07, "square", 0.09, 65);
    }

    sfxHeavyHit() {
      this.playNoise(0.11, 0.2, 600);
      this.playTone(140, 0.13, "sawtooth", 0.12, 42);
    }

    sfxComboFinisher() {
      this.playNoise(0.14, 0.22, 520);
      this.playTone(120, 0.16, "sawtooth", 0.13, 38);
      this.playTone(330, 0.12, "square", 0.09, 660, 0.03);
    }

    sfxGroundSlam() {
      this.playNoise(0.22, 0.24, 340);
      this.playTone(95, 0.24, "sawtooth", 0.15, 28);
      this.playTone(180, 0.14, "triangle", 0.1, 52, 0.04);
    }

    sfxSlideDoor(opening = true) {
      if (opening) {
        this.playTone(659.25, 0.08, "triangle", 0.08, 880);
        this.playTone(880, 0.1, "triangle", 0.07, null, 0.07);
        this.playNoise(0.14, 0.08, 1750);
      } else {
        this.playTone(783.99, 0.07, "triangle", 0.07, 587.33);
        this.playNoise(0.1, 0.07, 1300);
      }
    }

    sfxCrateBreak() {
      this.playNoise(0.12, 0.18, 1350);
      this.playTone(210, 0.08, "square", 0.09, 85);
      this.playTone(155, 0.09, "triangle", 0.08, 65, 0.04);
    }

    sfxChestOpen() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => {
        this.playTone(n, 0.11, "triangle", 0.1, null, i * 0.055);
      });
    }

    sfxMysteryGood() {
      const notes = [587.33, 739.99, 880, 1174.66, 1479.98];
      notes.forEach((n, i) => {
        this.playTone(n, 0.1, "square", 0.09, null, i * 0.05);
      });
    }

    sfxMysteryAlly() {
      this.playTone(523.25, 0.09, "triangle", 0.1, 783.99);
      this.playTone(783.99, 0.12, "triangle", 0.1, 1046.5, 0.08);
      this.playTone(220, 0.14, "sawtooth", 0.09, 320, 0.16);
    }

    sfxNightfall() {
      // Eerie nocturnal twilight bell + low howl!
      this.playTone(329.63, 0.22, "triangle", 0.09, 246.94);
      this.playTone(220, 0.34, "sawtooth", 0.08, 146.83, 0.12);
    }

    sfxDaybreak() {
      // Warm sunrise triad!
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((n, i) => {
        this.playTone(n, 0.12, "triangle", 0.08, null, i * 0.07);
      });
    }

    sfxJetAfterburner() {
      this.playNoise(0.26, 0.19, 640);
      this.playTone(135, 0.24, "sawtooth", 0.11, 420);
      this.playTone(260, 0.18, "triangle", 0.08, 680, 0.05);
    }

    sfxJetCannon() {
      this.playNoise(0.05, 0.14, 1650);
      this.playTone(340, 0.055, "square", 0.09, 130);
    }

    sfxJetMissile() {
      this.playNoise(0.18, 0.2, 920);
      this.playTone(540, 0.18, "sawtooth", 0.11, 165);
      this.playTone(290, 0.14, "square", 0.08, 880, 0.04);
    }

    sfxTankCannon() {
      // Heavy 120mm Leopard 2 / Panzer 87 smoothbore boom + breech clank!
      this.playNoise(0.32, 0.28, 220);
      this.playTone(118, 0.26, "sawtooth", 0.16, 36);
      this.playTone(68, 0.34, "triangle", 0.15, 28, 0.02);
    }

    sfxTankMg() {
      // Crisp rapid coaxial 7.62mm machine gun burst!
      this.playNoise(0.04, 0.13, 1800);
      this.playTone(390, 0.045, "square", 0.08, 155);
    }

    sfxTankBoard() {
      // Armored hatch slam + diesel V12 turbine spool-up!
      this.playNoise(0.14, 0.17, 420);
      this.playTone(92, 0.28, "sawtooth", 0.11, 148);
      this.playTone(210, 0.12, "square", 0.07, 160, 0.08);
    }

    sfxTankExplode() {
      // Massive tank hull explosion!
      this.playNoise(0.48, 0.3, 160);
      this.playTone(95, 0.42, "sawtooth", 0.16, 24);
      this.playTone(165, 0.24, "square", 0.1, 44, 0.06);
    }

    sfxBlastDoor() {
      // Heavy Swiss bunker hydraulic blast gate sliding open!
      this.playNoise(0.45, 0.2, 340);
      this.playTone(140, 0.38, "sawtooth", 0.1, 82);
      this.playTone(280, 0.16, "triangle", 0.08, 420, 0.24);
    }

    sfxConsoleHack() {
      // Electronic Swiss safe-grid override chime!
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
        this.playTone(n, 0.11, "triangle", 0.095, null, i * 0.055);
      });
    }

    sfxTurretFire() {
      this.playNoise(0.05, 0.12, 2200);
      this.playTone(760, 0.07, "sawtooth", 0.09, 260);
    }

    sfxHolidayBells() {
      // Sparkling Swiss Christmas sleigh bells & festive major triad!
      const notes = [659.25, 659.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.playTone(n, 0.12, "triangle", 0.09, null, i * 0.07);
      });
      this.playNoise(0.06, 0.055, 5200);
    }

    sfxFireworkPop() {
      // Festive New Year firework rocket whistle + sparkling burst!
      this.playTone(420, 0.14, "sine", 0.06, 1320);
      this.playNoise(0.18, 0.14, 1400);
      this.playTone(1046.5, 0.12, "triangle", 0.06, 1567.98, 0.12);
    }

    sfxGhostWisp() {
      this.playTone(698.46, 0.16, "sine", 0.09, 466.16);
      this.playTone(932.33, 0.2, "triangle", 0.07, 523.25, 0.05);
    }

    sfxResurrectStart() {
      // Solemn low altar gong + shimmering celestial harp start!
      this.playTone(130.81, 0.45, "triangle", 0.13, 98.0);
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
        this.playTone(n, 0.16, "triangle", 0.08, null, 0.18 + i * 0.08);
      });
    }

    sfxResurrectPulse(step = 0) {
      // Ascending celestial harp chord every ~1.5s during the 10-second resurrection!
      const base = 392 * Math.pow(1.06, Math.min(8, Math.max(0, step)));
      this.playTone(base, 0.16, "triangle", 0.075, base * 1.25);
      this.playTone(base * 1.5, 0.18, "sine", 0.065, null, 0.06);
    }

    sfxResurrectComplete() {
      // Triumphant radiant rebirth fanfare!
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
      notes.forEach((n, i) => {
        this.playTone(n, 0.16, "triangle", 0.11, null, i * 0.055);
      });
      this.playTone(261.63, 0.35, "sawtooth", 0.08, 523.25, 0.05);
    }

    sfxRobotBoard() {
      // Heavy hydraulic servo lock + Zürich Exo-Mech turbine power-up!
      this.playNoise(0.12, 0.16, 750);
      this.playTone(110, 0.22, "sawtooth", 0.12, 220);
      [261.63, 329.63, 392.0, 523.25].forEach((n, i) => {
        this.playTone(n, 0.12, "square", 0.09, null, 0.1 + i * 0.055);
      });
    }

    sfxRobotHit() {
      // Metallic titanium armor clang!
      this.playNoise(0.07, 0.16, 1800);
      this.playTone(290, 0.08, "square", 0.1, 145);
    }

    sfxRobotBreak() {
      // Dramatic robotic overload + hydraulic ejection burst!
      this.playNoise(0.32, 0.24, 520);
      this.playTone(240, 0.28, "sawtooth", 0.14, 55);
      this.playTone(180, 0.26, "square", 0.11, 42, 0.08);
    }

    sfxRobotExit() {
      // Crisp pneumatic cockpit canopy release!
      this.playNoise(0.09, 0.12, 1400);
      this.playTone(392, 0.09, "triangle", 0.08, 261.63);
    }

    sfxDroneShot(tier = "weak") {
      if (tier === "strong") {
        this.playTone(740, 0.07, "sawtooth", 0.07, 220);
        this.playNoise(0.06, 0.09, 1600, 0.02);
      } else if (tier === "medium") {
        this.playTone(880, 0.055, "square", 0.055, 360);
      } else {
        this.playTone(1046.5, 0.04, "triangle", 0.045, 520);
      }
    }

    sfxHydroJet() {
      // Pressurized water-jet whoosh + turbine surge!
      this.playNoise(0.18, 0.14, 1550);
      this.playTone(195, 0.16, "triangle", 0.08, 420);
    }

    sfxMysteryBad(kind = "dizzy") {
      if (kind === "poison") {
        this.playNoise(0.22, 0.14, 620);
        this.playTone(240, 0.16, "sawtooth", 0.09, 115);
        this.playTone(175, 0.18, "sawtooth", 0.08, 88, 0.11);
      } else {
        // Comical wobbly dizzy stars arpeggio!
        const notes = [622.25, 587.33, 554.37, 523.25, 392];
        notes.forEach((n, i) => {
          this.playTone(n, 0.09, "triangle", 0.09, n * 0.92, i * 0.065);
        });
      }
    }

    sfxLadderStep() {
      this.playTone(260, 0.03, "triangle", 0.045, 190);
    }

    sfxBeastWarn(kind = "dog") {
      if (kind === "bat") {
        this.playTone(1350, 0.08, "sawtooth", 0.07, 780);
        this.playTone(1520, 0.08, "sawtooth", 0.06, 860, 0.06);
      } else if (kind === "bear") {
        this.playTone(92, 0.22, "sawtooth", 0.12, 52);
        this.playNoise(0.18, 0.12, 380);
      } else if (kind === "robodog") {
        this.playTone(620, 0.05, "square", 0.07, 940);
        this.playTone(940, 0.06, "square", 0.07, 480, 0.06);
      } else {
        this.playTone(145, 0.12, "sawtooth", 0.09, 90);
      }
    }

    sfxSwing() {
      this.playTone(320, 0.06, "triangle", 0.07, 130);
    }

    sfxThrow() {
      this.playTone(460, 0.08, "triangle", 0.06, 210);
      this.playNoise(0.05, 0.04, 1800, 0.02);
    }

    sfxChainLightning() {
      this.playTone(1180, 0.08, "sawtooth", 0.07, 420, 0);
      this.playTone(1480, 0.09, "square", 0.06, 520, 0.045);
      this.playNoise(0.07, 0.05, 3200, 0.02);
    }

    sfxJump() {
      this.playTone(190, 0.12, "square", 0.07, 460);
    }

    sfxSplash() {
      this.playNoise(0.28, 0.16, 750);
      this.playTone(280, 0.18, "sine", 0.08, 110);
    }

    sfxSkiCarve() {
      this.playNoise(0.09, 0.07, 3200);
    }

    sfxScubaBreath() {
      // Muffled deep scuba regulator inhale + rising underwater bubbles!
      this.playNoise(0.24, 0.06, 480);
      for (let i = 0; i < 4; i++) {
        this.playTone(220 + i * 95, 0.065, "sine", 0.055, 420 + i * 110, 0.12 + i * 0.055);
      }
    }

    sfxScubaTreasure() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => this.playTone(n, 0.18, "sine", 0.08, n * 1.02, i * 0.075));
    }

    sfxRaftPaddle() {
      this.playNoise(0.16, 0.10, 920);
      this.playTone(170, 0.11, "sine", 0.06, 95, 0.02);
    }

    sfxBasketballBounce() {
      this.playTone(138, 0.07, "sine", 0.10, 68);
      this.playNoise(0.03, 0.04, 800);
    }

    sfxBasketballSwish() {
      this.playNoise(0.14, 0.11, 2800);
      this.playTone(660, 0.12, "triangle", 0.08, 880, 0.08);
      this.playTone(880, 0.22, "triangle", 0.09, 1175, 0.16);
    }

    sfxBasketballRim() {
      this.playTone(420, 0.08, "square", 0.08, 240);
      this.playTone(280, 0.10, "triangle", 0.06, 150, 0.04);
    }

    sfxFootballKick() {
      this.playTone(125, 0.09, "sine", 0.13, 48);
      this.playNoise(0.06, 0.09, 900);
    }

    sfxGoalRoar() {
      // Referee whistle + triumphant stadium crowd roar + chord!
      this.playTone(2480, 0.18, "sine", 0.09, 2560, 0);
      this.playNoise(0.85, 0.14, 1100, 0.06);
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
        this.playTone(n, 0.36, "triangle", 0.08, null, 0.10 + i * 0.06);
      });
    }

    sfxRestaurantServe() {
      this.playTone(1318.5, 0.10, "sine", 0.07);
      this.playTone(1567.98, 0.18, "sine", 0.08, null, 0.08);
    }

    sfxBoutiqueChange() {
      this.playNoise(0.12, 0.05, 3600);
      this.playTone(587.33, 0.11, "triangle", 0.07, 880, 0.04);
      this.playTone(880, 0.18, "sine", 0.08, 1174.66, 0.11);
    }

    sfxParaglideWind() {
      this.playNoise(0.32, 0.09, 1450);
      this.playTone(320, 0.22, "sine", 0.06, 540);
    }

    sfxLevelUp() {
      // Epic RPG Skill Level Up fanfare with radiant golden final chord shimmer!
      const notes = [440, 554.37, 659.25, 880, 1108.73, 1318.5];
      notes.forEach((n, i) => {
        this.playTone(n, i === notes.length - 1 ? 0.34 : 0.13, "square", 0.09, null, i * 0.072);
      });
      // Triumphant harmonic chord on peak note
      this.playTone(880, 0.36, "triangle", 0.07, null, 0.36);
      this.playTone(1108.73, 0.36, "triangle", 0.06, null, 0.36);
      this.playTone(1760, 0.32, "sine", 0.055, null, 0.38);
    }

    sfxBountyArrest() {
      // Airport Criminal Caught siren + fanfare!
      this.playTone(784, 0.14, "square", 0.09, 988, 0);
      this.playTone(784, 0.14, "square", 0.09, 988, 0.15);
      this.playTone(1046.5, 0.28, "square", 0.1, null, 0.31);
    }

    sfxCoin() {
      this.playTone(987.77, 0.06, "square", 0.08);
      this.playTone(1318.5, 0.16, "square", 0.08, null, 0.055);
    }

    sfxKO() {
      this.playTone(260, 0.09, "sawtooth", 0.09, 180);
      this.playTone(180, 0.16, "sawtooth", 0.09, 85, 0.08);
    }

    sfxDoor() {
      this.playTone(440, 0.07, "triangle", 0.09);
      this.playTone(659.25, 0.1, "triangle", 0.09, null, 0.07);
    }

    sfxCursor() {
      this.playTone(660, 0.035, "square", 0.05);
    }

    sfxError() {
      this.playTone(160, 0.09, "sawtooth", 0.08);
      this.playTone(120, 0.12, "sawtooth", 0.08, null, 0.09);
    }

    sfxEasyRide() {
      this.playTone(587.33, 0.08, "sine", 0.09);
      this.playTone(880, 0.15, "sine", 0.09, null, 0.08);
    }

    sfxBuyEat() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.playTone(n, 0.09, "square", 0.08, null, idx * 0.07);
      });
    }

    // --- TRANSIT & DRIVING SFX ---
    sfxTramBell() {
      this.playTone(1568, 0.16, "triangle", 0.08);
      this.playTone(3136, 0.12, "sine", 0.045);
      this.playTone(1568, 0.22, "triangle", 0.08, null, 0.16);
      this.playTone(3136, 0.15, "sine", 0.045, null, 0.16);
    }

    sfxBusDoor() {
      this.playTone(784, 0.12, "sine", 0.08);
      this.playTone(659.25, 0.16, "sine", 0.08, null, 0.13);
      this.playNoise(0.24, 0.07, 2600, 0.2);
    }

    sfxTrainWhistle() {
      this.playTone(523.25, 0.18, "triangle", 0.09, null, 0);
      this.playTone(698.46, 0.18, "triangle", 0.09, null, 0.18);
      this.playTone(880.0, 0.34, "triangle", 0.09, null, 0.36);
    }

    sfxShipHorn() {
      this.playTone(110, 0.55, "sawtooth", 0.09);
      this.playTone(164.81, 0.55, "triangle", 0.08);
      this.playTone(110, 0.45, "sawtooth", 0.08, null, 0.65);
    }

    sfxGondola() {
      this.playTone(1046.5, 0.22, "sine", 0.08);
      this.playTone(783.99, 0.28, "triangle", 0.07, null, 0.22);
    }

    sfxCarEngine() {
      // Mobility Car / Taxi engine start + horn beep-beep!
      this.playTone(85, 0.25, "sawtooth", 0.09, 155, 0);
      this.playTone(440, 0.08, "square", 0.06, null, 0.24);
      this.playTone(554.37, 0.12, "square", 0.06, null, 0.34);
    }

    sfxBikeBell() {
      // Crisp Swiss brass PubliBike "ding-ding!" bell!
      this.playTone(1760, 0.12, "sine", 0.09);
      this.playTone(3520, 0.09, "triangle", 0.045);
      this.playTone(2093, 0.16, "sine", 0.09, null, 0.11);
      this.playTone(4186, 0.11, "triangle", 0.045, null, 0.11);
    }

    sfxScooterZip() {
      // Electric Swiss E-Scooter unlock chime + brushless motor whirr!
      this.playTone(783.99, 0.07, "sine", 0.08);
      this.playTone(1174.66, 0.11, "sine", 0.08, null, 0.07);
      this.playTone(220, 0.18, "triangle", 0.06, 480, 0.12);
    }

    sfxWatchTick() {
      // Precision Swiss Tourbillon mechanical escapement tick-tock + golden crown chime!
      this.playTone(2637, 0.025, "square", 0.055, null, 0);
      this.playTone(3136, 0.025, "square", 0.055, null, 0.07);
      this.playTone(2637, 0.025, "square", 0.055, null, 0.14);
      this.playTone(1567.98, 0.18, "sine", 0.085, 2093, 0.18);
    }

    sfxTennisAce() {
      // Championship racquet string pop + blistering ace whoosh!
      this.playNoise(0.05, 0.1, 2400, 0);
      this.playTone(520, 0.08, "triangle", 0.09, 190, 0);
      this.playTone(987.77, 0.11, "sine", 0.07, 1318.5, 0.06);
    }

    sfxMotoRoar() {
      // Outlaw V-Twin Chopper Motorcycle throttle roar + exhaust crackle!
      this.playTone(68, 0.24, "sawtooth", 0.11, 148, 0);
      this.playTone(92, 0.22, "sawtooth", 0.09, 196, 0.12);
      this.playNoise(0.18, 0.085, 620, 0.08);
    }

    sfxElevatorDing() {
      // Classic skyscraper glass elevator arrival chime!
      this.playTone(987.77, 0.22, "sine", 0.1);
      this.playTone(783.99, 0.32, "sine", 0.09, null, 0.18);
    }

    sfxPlaneTakeoff() {
      // 1. Classic warm airline cabin departure chime ("Ding-Dong!")
      this.playTone(783.99, 0.22, "sine", 0.085, null, 0);
      this.playTone(1567.98, 0.14, "sine", 0.025, null, 0);
      this.playTone(622.25, 0.30, "sine", 0.085, null, 0.22);
      if (!this.ensureContext() || !this.noiseBuffer) return;
      const now = this.ctx.currentTime + 0.14;

      // 2. Twin high-bypass turbofan TOGA spool-up whine (98Hz -> 590Hz -> climb 440Hz)
      const fanOsc = this.ctx.createOscillator();
      const fanFilter = this.ctx.createBiquadFilter();
      const fanGain = this.ctx.createGain();
      fanOsc.type = "sawtooth";
      fanOsc.frequency.setValueAtTime(98, now);
      fanOsc.frequency.exponentialRampToValueAtTime(240, now + 0.42);
      fanOsc.frequency.exponentialRampToValueAtTime(590, now + 1.85);
      fanOsc.frequency.exponentialRampToValueAtTime(440, now + 2.85);
      fanFilter.type = "lowpass";
      fanFilter.frequency.setValueAtTime(360, now);
      fanFilter.frequency.exponentialRampToValueAtTime(2050, now + 1.75);
      fanGain.gain.setValueAtTime(0.004, now);
      fanGain.gain.linearRampToValueAtTime(0.072, now + 1.05);
      fanGain.gain.exponentialRampToValueAtTime(0.001, now + 2.90);
      fanOsc.connect(fanFilter);
      fanFilter.connect(fanGain);
      fanGain.connect(this.ctx.destination);
      fanOsc.start(now);
      fanOsc.stop(now + 2.94);

      // 3. Harmonic turbine compressor buzz (220Hz -> 1140Hz)
      this.playTone(220, 2.05, "triangle", 0.032, 1140, 0.22);

      // 4. Sweeping jet exhaust thrust roar (looped noise buffer with swelling Vr takeoff envelope)
      const roarSrc = this.ctx.createBufferSource();
      roarSrc.buffer = this.noiseBuffer;
      roarSrc.loop = true;
      const roarFilter = this.ctx.createBiquadFilter();
      roarFilter.type = "bandpass";
      roarFilter.Q.value = 0.72;
      roarFilter.frequency.setValueAtTime(250, now);
      roarFilter.frequency.exponentialRampToValueAtTime(1550, now + 1.65);
      roarFilter.frequency.exponentialRampToValueAtTime(620, now + 2.85);
      const roarGain = this.ctx.createGain();
      roarGain.gain.setValueAtTime(0.006, now);
      roarGain.gain.linearRampToValueAtTime(0.165, now + 1.25);
      roarGain.gain.exponentialRampToValueAtTime(0.001, now + 2.90);
      roarSrc.connect(roarFilter);
      roarFilter.connect(roarGain);
      roarGain.connect(this.ctx.destination);
      roarSrc.start(now);
      roarSrc.stop(now + 2.94);
    }

    sfxPlaneLanding() {
      // Final approach turbine glide-down + flaps/gear airflow whoosh bridging smoothly into flare!
      if (!this.ensureContext() || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;

      const appOsc = this.ctx.createOscillator();
      const appFilter = this.ctx.createBiquadFilter();
      const appGain = this.ctx.createGain();
      appOsc.type = "triangle";
      appOsc.frequency.setValueAtTime(440, now);
      appOsc.frequency.exponentialRampToValueAtTime(140, now + 1.72);
      appFilter.type = "lowpass";
      appFilter.frequency.setValueAtTime(1180, now);
      appFilter.frequency.exponentialRampToValueAtTime(340, now + 1.72);
      appGain.gain.setValueAtTime(0.01, now);
      appGain.gain.linearRampToValueAtTime(0.058, now + 0.42);
      appGain.gain.exponentialRampToValueAtTime(0.001, now + 1.78);
      appOsc.connect(appFilter);
      appFilter.connect(appGain);
      appGain.connect(this.ctx.destination);
      appOsc.start(now);
      appOsc.stop(now + 1.82);

      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = this.noiseBuffer;
      windSrc.loop = true;
      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.Q.value = 0.85;
      windFilter.frequency.setValueAtTime(960, now);
      windFilter.frequency.exponentialRampToValueAtTime(300, now + 1.72);
      const windGain = this.ctx.createGain();
      windGain.gain.setValueAtTime(0.014, now);
      windGain.gain.linearRampToValueAtTime(0.098, now + 0.52);
      windGain.gain.exponentialRampToValueAtTime(0.001, now + 1.78);
      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(this.ctx.destination);
      windSrc.start(now);
      windSrc.stop(now + 1.82);
    }

    sfxPlaneTouchdown() {
      // Crisp twin main-gear rubber tire chirp + oleo strut compression thump + wing spoiler/reverse-thrust roar + warm arrival chime!
      this.playTone(2550, 0.075, "sine", 0.062, 1520, 0);
      this.playTone(2180, 0.065, "sine", 0.042, 1340, 0.045);
      this.playTone(88, 0.18, "triangle", 0.145, 34, 0.01);
      this.playNoise(0.12, 0.135, 2400, 0);
      if (this.ensureContext() && this.noiseBuffer) {
        const now = this.ctx.currentTime + 0.08;
        const revSrc = this.ctx.createBufferSource();
        revSrc.buffer = this.noiseBuffer;
        revSrc.loop = true;
        const revFilter = this.ctx.createBiquadFilter();
        revFilter.type = "bandpass";
        revFilter.Q.value = 0.62;
        revFilter.frequency.setValueAtTime(740, now);
        revFilter.frequency.exponentialRampToValueAtTime(185, now + 1.48);
        const revGain = this.ctx.createGain();
        revGain.gain.setValueAtTime(0.018, now);
        revGain.gain.linearRampToValueAtTime(0.155, now + 0.24);
        revGain.gain.exponentialRampToValueAtTime(0.001, now + 1.56);
        revSrc.connect(revFilter);
        revFilter.connect(revGain);
        revGain.connect(this.ctx.destination);
        revSrc.start(now);
        revSrc.stop(now + 1.60);
      }
      // Warm arrival cabin chime ("Welcome to your destination!")
      this.playTone(659.25, 0.18, "sine", 0.075, null, 1.12);
      this.playTone(880.0, 0.28, "sine", 0.085, null, 1.32);
    }

    sfxJetTakeoff() {
      this.sfxPlaneTakeoff();
    }

    sfxCrossBorderTrainDepart(mode = "euro_rail") {
      // 1. Authentic European / Swiss Railway Station Departure Chime (SNCF TGV 4-note vs SBB 3-tone!)
      if (mode === "tgv") {
        this.playTone(523.25, 0.14, "sine", 0.08, null, 0);
        this.playTone(783.99, 0.14, "sine", 0.08, null, 0.14);
        this.playTone(830.61, 0.14, "sine", 0.08, null, 0.28);
        this.playTone(622.25, 0.26, "sine", 0.085, null, 0.42);
      } else {
        this.playTone(698.46, 0.15, "triangle", 0.08, null, 0);
        this.playTone(880.0, 0.15, "triangle", 0.08, null, 0.16);
        this.playTone(1046.5, 0.24, "triangle", 0.085, null, 0.32);
      }
      // 2. Pneumatic train door-close hiss + brass two-tone train horn
      this.playNoise(0.22, 0.075, 2100, 0.36);
      this.playTone(293.66, 0.36, "sawtooth", 0.055, null, 0.56);
      this.playTone(369.99, 0.36, "sawtooth", 0.05, null, 0.56);
      // 3. Electric high-speed traction inverter ramp (145Hz -> 480Hz) + rhythmic rail clickety-clack!
      if (this.ensureContext() && this.noiseBuffer) {
        const now = this.ctx.currentTime + 0.58;
        const tracOsc = this.ctx.createOscillator();
        const tracFilter = this.ctx.createBiquadFilter();
        const tracGain = this.ctx.createGain();
        tracOsc.type = "triangle";
        tracOsc.frequency.setValueAtTime(145, now);
        tracOsc.frequency.exponentialRampToValueAtTime(480, now + 1.35);
        tracFilter.type = "lowpass";
        tracFilter.frequency.setValueAtTime(950, now);
        tracGain.gain.setValueAtTime(0.005, now);
        tracGain.gain.linearRampToValueAtTime(0.065, now + 0.65);
        tracGain.gain.exponentialRampToValueAtTime(0.001, now + 1.48);
        tracOsc.connect(tracFilter);
        tracFilter.connect(tracGain);
        tracGain.connect(this.ctx.destination);
        tracOsc.start(now);
        tracOsc.stop(now + 1.52);
      }
      for (let k = 0; k < 4; k++) {
        this.playNoise(0.04, 0.055, 850 + k * 110, 0.72 + k * 0.19);
      }
    }

    sfxCrossBorderTrainArrive() {
      // Regenerative braking electric inverter glide-down + pneumatic air-brake release hiss + warm arrival bell!
      if (this.ensureContext() && this.noiseBuffer) {
        const now = this.ctx.currentTime;
        const brkOsc = this.ctx.createOscillator();
        const brkGain = this.ctx.createGain();
        brkOsc.type = "triangle";
        brkOsc.frequency.setValueAtTime(440, now);
        brkOsc.frequency.exponentialRampToValueAtTime(120, now + 1.05);
        brkGain.gain.setValueAtTime(0.045, now);
        brkGain.gain.exponentialRampToValueAtTime(0.001, now + 1.12);
        brkOsc.connect(brkGain);
        brkGain.connect(this.ctx.destination);
        brkOsc.start(now);
        brkOsc.stop(now + 1.15);
      }
      this.playNoise(0.32, 0.095, 2400, 0.85);
      this.playTone(783.99, 0.16, "sine", 0.075, null, 1.15);
      this.playTone(1046.5, 0.26, "sine", 0.085, null, 1.32);
    }

    sfxMissionComplete() {
      // Mission-Impossible spy sting!
      const notes = [392, 392, 466.16, 523.25, 392, 392, 349.23, 369.99, 783.99];
      notes.forEach((n, i) => {
        this.playTone(n, i === 8 ? 0.28 : 0.09, "square", 0.09, null, i * 0.085);
      });
    }

    sfxTransitDepart(mode) {
      if (mode === "tram") this.sfxTramBell();
      else if (mode === "publibike") this.sfxBikeBell();
      else if (mode === "escooter") this.sfxScooterZip();
      else if (mode === "bus") this.sfxBusDoor();
      else if (mode === "sbb" || mode === "tgv" || mode === "via_rail" || mode === "bart" || mode === "caltrain" || mode === "euro_rail") this.sfxTrainWhistle();
      else if (mode === "ship") this.sfxShipHorn();
      else if (mode === "gondola") this.sfxGondola();
      else if (mode === "rega") this.sfxRegaRotor();
      else if (mode === "mobility" || mode === "taxi") this.sfxCarEngine();
      else if (mode === "flight" || mode === "united") this.sfxJetTakeoff();
    }

    sfxRegaRotor() {
      // Swiss Rega H145 Helicopter turbine spin-up + rotor chop!
      for (let i = 0; i < 6; i++) {
        this.playNoise(0.055, 0.08, 420 + i * 35, i * 0.075);
      }
      this.playTone(190, 0.42, "sawtooth", 0.06, 380, 0);
    }

    // --- MYTHIC HERO SPELL SFX ---
    sfxManaBurn() {
      // Fel mana-drain zap + siphon!
      this.playTone(920, 0.14, "sawtooth", 0.1, 210, 0);
      this.playTone(620, 0.18, "square", 0.08, 1280, 0.06);
      this.playNoise(0.16, 0.1, 2400, 0);
    }

    sfxEvasion() {
      // Quick silver shadow-step whoosh!
      this.playTone(420, 0.09, "sine", 0.07, 980, 0);
      this.playNoise(0.09, 0.06, 3600, 0);
    }

    sfxDodgeDash() {
      // Snappy AAA directional evasive dash-step whoosh!
      this.playTone(320, 0.09, "triangle", 0.08, 860, 0);
      this.playNoise(0.095, 0.075, 4200, 0);
    }

    sfxPerfectDodge() {
      // Crystalline Bullet-Time / Witch-Time parry chime + deep bass thump!
      this.playTone(118, 0.22, "sine", 0.14, 52, 0);
      [880, 1174.66, 1567.98, 2093.0].forEach((freq, i) => {
        this.playTone(freq, 0.22, "triangle", 0.085, null, i * 0.032);
      });
      this.playNoise(0.12, 0.06, 6200, 0.02);
    }

    sfxStyleRankUp(tierIdx = 1) {
      // Kinetic arcade Style Rank escalation fanfare chord (D -> SSS)!
      const base = 392 * Math.pow(1.09, Math.max(0, Math.min(6, tierIdx)));
      [base, base * 1.25, base * 1.5, base * 2.0].forEach((freq, i) => {
        this.playTone(freq, 0.16, i === 3 ? "square" : "triangle", i === 3 ? 0.055 : 0.075, null, i * 0.042);
      });
    }

    sfxVaultSmash() {
      // Heavy metallic syndicate vault shatter + golden coin cascade!
      this.playNoise(0.24, 0.14, 980, 0);
      this.playTone(185, 0.2, "sawtooth", 0.11, 68, 0);
      [987.77, 1318.51, 1567.98, 2093.0].forEach((freq, i) => {
        this.playTone(freq, 0.16, "triangle", 0.08, null, 0.08 + i * 0.055);
      });
    }

    sfxEntangle() {
      // Keeper of the Grove thorny roots erupting from earth!
      this.playNoise(0.22, 0.11, 680, 0);
      this.playTone(196, 0.16, "triangle", 0.09, 392, 0.03);
      this.playTone(293.66, 0.22, "triangle", 0.08, 587.33, 0.1);
    }

    sfxMetamorphosis() {
      // Deep demonic roar + dark fel ascension chord!
      this.playNoise(0.45, 0.15, 420, 0);
      this.playTone(110, 0.48, "sawtooth", 0.12, 55, 0);
      [220, 277.18, 329.63, 440, 659.25].forEach((n, i) => {
        this.playTone(n, 0.28, "sawtooth", 0.08, null, 0.08 + i * 0.055);
      });
    }

    sfxChaosFireball() {
      this.playNoise(0.14, 0.12, 1100, 0);
      this.playTone(280, 0.14, "sawtooth", 0.09, 95, 0);
    }

    sfxVictory() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const times = [0, 0.11, 0.22, 0.33, 0.5, 0.64];
      const durs = [0.1, 0.1, 0.1, 0.15, 0.11, 0.35];
      notes.forEach((n, i) => {
        this.playTone(n, durs[i], "square", 0.09, null, times[i]);
      });
    }

    stopMusic() {
      if (this.currentTrack) {
        this.trackStepBookmarks.set(this.currentTrack, this.stepIndex);
      }
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this.currentTrack = null;
    }

    // Play a rich, warm, genre-appropriate synthesized voice note (Mandopop e-piano/Guzheng, Paris accordion, Flamenco guitar, Arabian oud, Vienna strings, etc.)
    playInstrumentNote(freq, dur, style = "epiano", vol = 0.04) {
      if (!freq || freq <= 0 || this.muted || !this.ensureContext()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      let filter = null;

      if (style === "epiano" || style === "guzheng") {
        osc.type = style === "guzheng" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur * (style === "guzheng" ? 1.15 : 1.35));
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur * 1.4 + 0.02);
        // Subtle bell-like octave / shimmer harmonic (gives authentic DX7 Mandopop / Rhodes City Pop / Guzheng pluck!)
        const ov = this.ctx.createOscillator();
        const og = this.ctx.createGain();
        ov.type = "triangle";
        ov.frequency.setValueAtTime(freq * 2, now);
        og.gain.setValueAtTime(0.0008, now);
        og.gain.linearRampToValueAtTime(vol * (style === "guzheng" ? 0.42 : 0.24), now + 0.008);
        og.gain.exponentialRampToValueAtTime(0.0004, now + dur * 0.55);
        ov.connect(og);
        og.connect(this.ctx.destination);
        ov.start(now);
        ov.stop(now + dur * 0.6 + 0.02);
        return;
      }

      if (style === "accordion") {
        // Warm musette / alpine accordion reed (gentle detuned pair through warm lowpass filter)
        filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1450, now);
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        const osc2 = this.ctx.createOscillator();
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(freq * 1.0045, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(vol * 0.72, now + 0.022);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.05);
        osc.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc2.start(now);
        osc.stop(now + dur * 1.08 + 0.02);
        osc2.stop(now + dur * 1.08 + 0.02);
        return;
      }

      if (style === "guitar" || style === "oud" || style === "mandolin") {
        filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        const cutStart = style === "mandolin" ? 2800 : style === "oud" ? 1750 : 2300;
        filter.frequency.setValueAtTime(cutStart, now);
        filter.frequency.exponentialRampToValueAtTime(520, now + dur * 0.9);
        osc.type = style === "oud" ? "triangle" : "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(vol * (style === "oud" ? 1.05 : 0.78), now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.1);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur * 1.15 + 0.02);
        return;
      }

      if (style === "strings" || style === "flute" || style === "pad" || style === "marimba") {
        if (style === "marimba") {
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(vol * 1.05, now + 0.005);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 0.78);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + dur * 0.82 + 0.02);
          return;
        }
        if (style === "pad") {
          filter = this.ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(1100, now);
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);
          const osc2 = this.ctx.createOscillator();
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(freq * 1.003, now);
          gain.gain.setValueAtTime(0.0008, now);
          gain.gain.linearRampToValueAtTime(vol * 0.72, now + 0.09);
          gain.gain.exponentialRampToValueAtTime(0.0006, now + dur * 1.65);
          osc.connect(filter);
          osc2.connect(filter);
          filter.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc2.start(now);
          osc.stop(now + dur * 1.7 + 0.03);
          osc2.stop(now + dur * 1.7 + 0.03);
          return;
        }
        osc.type = style === "flute" ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(vol, now + (style === "strings" ? 0.045 : 0.018));
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur * 1.3 + 0.02);
        return;
      }

      if (style === "synth" || style === "jazz_brass") {
        filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(style === "jazz_brass" ? 1350 : 2100, now);
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(vol * 0.7, now + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.02);
        return;
      }

      // Default warm chiptune tone
      this.playTone(freq, dur, style === "square" ? "square" : "triangle", vol);
    }

    // Resolve the authentic local regional music genre for EVERY city & Swiss linguistic region!
    getMusicTrackForZone(zone) {
      if (!zone) return "ch_swiss_folk";
      // Dedicated combat / action / boss arenas keep intense boss or alpine music!
      if (zone.hasBoss || zone.isFighterJetZone || zone.isTankBattleZone || zone.isNuclearPlantZone || zone.isGotthardBunkerZone) {
        return "boss";
      }
      if (zone.isSkiZone || zone.isParaglidingZone) {
        return "alps";
      }
      const id = zone.id;
      const city = String(zone.city || "").toUpperCase();
      const country = String(zone.country || "").toUpperCase();

      // Asia-Pacific & Middle East Local Music!
      if (id === 24 || city === "SHANGHAI" || id === 124 || city === "BEIJING") return "cn_mandopop";
      if (id === 125 || city === "HONG KONG" || country === "HK") return "hk_cantopop";
      if (id === 156 || city === "KYOTO") return "jp_kyoto_zen";
      if (id === 155 || city === "OSAKA") return "jp_osaka_funk";
      if (id === 26 || city === "TOKYO" || country === "JP") return "jp_citypop";
      if (id === 157 || city === "BUSAN") return "kr_busan_wave";
      if (id === 39 || city === "SEOUL" || country === "KR") return "kr_kpop";
      if (id === 25 || city === "SINGAPORE" || country === "SG") return "sg_nanyang";
      if (id === 27 || id === 126 || city === "SYDNEY" || city === "AUCKLAND" || country === "AU" || country === "NZ") return "au_surfrock";
      if (id === 130 || city === "DUBAI" || country === "AE") return "ae_khaleeji";

      // Americas & Pacific Local Music!
      if (id === 158 || city === "HAWAII") return "us_hawaii_aloha";
      if (id === 131 || city === "NEW YORK") return "us_nyc_jazz";
      if (city === "USA" || country === "US" || (id >= 132 && id <= 139) || id === 22) return "us_westcoast";
      if (city === "CANADA" || country === "CA" || id === 37 || id === 38) return "ca_indiefolk";

      // Europe Local Music!
      if (id === 21 || city === "PARIS" || country === "FR") return "fr_chanson";
      if (id === 36 || city === "LONDON" || country === "GB") return "uk_britpop";
      if (id === 121 || city === "DUBLIN" || country === "IE") return "ie_celtic";
      if (id === 111 || id === 112 || city === "ROME" || city === "MILAN" || country === "IT") return "it_canzone";
      if (id === 114 || id === 115 || city === "MADRID" || city === "BARCELONA" || country === "ES") return "es_flamenco";
      if (id === 116 || city === "LISBON" || country === "PT") return "pt_fado";
      if (id === 35 || city === "MUNICH") return "de_bavarian";
      if (id === 154 || city === "FRANKFURT") return "de_frankfurt_synth";
      if (id === 113 || city === "BERLIN" || country === "DE") return "de_berlin_electro";
      if (id === 123 || city === "VIENNA" || country === "AT") return "at_waltz";
      if (id === 127 || id === 128 || id === 129 || city === "AMSTERDAM" || city === "BRUSSELS" || city === "LUXEMBOURG" || ["NL", "BE", "LU"].includes(country)) {
        return "eu_electrohouse";
      }
      if (id === 117 || id === 118 || id === 119 || id === 120 || id === 122 || ["NO", "SE", "DK", "IS", "FI"].includes(country)) {
        return "nordic_synth";
      }

      // Switzerland 3-Language Local Regional Music (Alpine Peaks / Romandie FR / Ticino IT / Swiss-German Ländler!)
      if (zone.music === "alps") return "alps";
      const swReg = this.getCantonVoiceRegion(zone);
      if (swReg === "fr_ch" || swReg === "fr_ch_bilingual") return "ch_romandie";
      if (swReg === "it_ch") return "ch_ticino";
      return "ch_swiss_folk";
    }

    getTrackDisplayLabel(trackName) {
      const labels = {
        cn_mandopop: "♪ MANDOPOP • 华语流行",
        hk_cantopop: "♪ CANTOPOP • 港乐霓虹",
        jp_citypop: "♪ TOKYO CITY POP",
        jp_osaka_funk: "♪ OSAKA KANSAI FUNK",
        jp_kyoto_zen: "♪ KYOTO KOTO ZEN",
        kr_kpop: "♪ SEOUL K-POP",
        kr_busan_wave: "♪ BUSAN COASTAL ROCK",
        sg_nanyang: "♪ NANYANG POP",
        au_surfrock: "♪ HARBOUR SURF INDIE",
        ae_khaleeji: "♪ DUBAI KHALEEJI OUD",
        us_westcoast: "♪ CALIFORNIA SYNTHWAVE",
        us_nyc_jazz: "♪ MANHATTAN JAZZ",
        us_hawaii_aloha: "♪ HAWAIʻI ALOHA UKULELE",
        ca_indiefolk: "♪ CANADIAN INDIE FOLK",
        fr_chanson: "♪ PARISIAN MUSETTE",
        uk_britpop: "♪ LONDON BRITPOP",
        ie_celtic: "♪ DUBLIN CELTIC REEL",
        it_canzone: "♪ ITALIAN MANDOLIN",
        es_flamenco: "♪ SPANISH FLAMENCO",
        pt_fado: "♪ LISBON FADO",
        de_bavarian: "♪ BAVARIAN BRASS",
        de_berlin_electro: "♪ BERLIN ELECTRO",
        de_frankfurt_synth: "♪ FRANKFURT TRANCE SYNTH",
        at_waltz: "♪ VIENNESE WALTZ",
        eu_electrohouse: "♪ BENELUX EURO-HOUSE",
        nordic_synth: "♪ NORDIC SYNTH-POP",
        ch_swiss_folk: "♪ SWISS LÄNDLER",
        ch_romandie: "♪ ROMANDIE CHANSON",
        ch_ticino: "♪ TICINO MANDOLIN",
        alps: "♪ ALPINE HORNS",
        boss: "♪ BOSS BATTLE",
        shop: "♪ LOUNGE",
        transit: "♪ IN TRANSIT",
        holiday_street: "♪ SWISS HOLIDAY",
        street: "♪ SWISS LÄNDLER"
      };
      return labels[trackName] || "♪ LOCAL BGM";
    }

    playMusic(trackName, forceRestart = false) {
      this.desiredTrack = trackName;
      if (this.muted) return;
      const isHol = Boolean(window.ZCR && window.ZCR.isHolidayMode && window.ZCR.isHolidayMode());
      const resolvedTrack =
        isHol && trackName === "street"
          ? "holiday_street"
          : isHol && trackName === "shop"
          ? "holiday_shop"
          : trackName;
      if (!forceRestart && this.currentTrack === resolvedTrack && this.timer) return;

      this.stopMusic();
      if (!this.ensureContext()) return;

      this.currentTrack = resolvedTrack;
      // Seamlessly resume right where you left off when returning from a shop or transit ride!
      this.stepIndex = forceRestart ? 0 : (this.trackStepBookmarks.get(resolvedTrack) || 0);

      const tracks = {
        // === 1. SHANGHAI & BEIJING: LUSH MANDOPOP / C-POP (华语流行 — Pentatonic C-Pop Ballad-Groove: I–V–vi–iii–IV–I–ii–V!) ===
        cn_mandopop: {
          tempoMs: 162,
          leadStyle: "guzheng",
          arpStyle: "epiano",
          groove: "pop",
          lead: [
            659, 0, 587, 523, 0, 587, 659, 784,
            784, 0, 659, 587, 0, 0, 440, 523,
            587, 0, 659, 523, 0, 440, 392, 440,
            523, 0, 587, 659, 0, 0, 784, 880,
            880, 0, 784, 659, 0, 587, 659, 523,
            587, 0, 523, 440, 0, 392, 440, 523,
            659, 784, 880, 0, 784, 659, 587, 523,
            587, 0, 659, 587, 523, 0, 0, 0
          ],
          arp: [
            523, 659, 784, 659, 494, 587, 784, 587,
            440, 523, 659, 523, 392, 494, 659, 494,
            349, 440, 523, 440, 392, 523, 659, 523,
            294, 440, 587, 440, 392, 494, 587, 784,
            349, 440, 523, 659, 392, 494, 587, 784,
            330, 494, 659, 494, 440, 523, 659, 523,
            349, 440, 523, 440, 392, 494, 587, 494,
            523, 659, 784, 523, 523, 0, 392, 0
          ],
          bass: [
            131, 0, 131, 196, 123, 0, 123, 196,
            110, 0, 110, 165, 82, 0, 82, 165,
            87, 0, 87, 131, 131, 0, 131, 196,
            147, 0, 147, 220, 98, 0, 98, 196,
            87, 0, 87, 175, 98, 0, 98, 196,
            165, 0, 165, 247, 110, 0, 110, 220,
            87, 0, 147, 0, 98, 0, 196, 0,
            131, 0, 196, 0, 131, 0, 98, 0
          ]
        },
        // === 2. HONG KONG: 90s NEON CANTOPOP (港乐经典 — Lush Victoria Harbour Synth-Ballad!) ===
        hk_cantopop: {
          tempoMs: 158,
          leadStyle: "epiano",
          arpStyle: "guzheng",
          groove: "pop",
          lead: [
            784, 0, 740, 659, 0, 587, 659, 784,
            880, 0, 784, 659, 0, 587, 494, 0,
            587, 659, 784, 0, 659, 587, 494, 440,
            494, 0, 587, 659, 587, 0, 0, 0,
            988, 0, 880, 784, 0, 659, 784, 880,
            784, 0, 659, 587, 0, 587, 659, 784,
            659, 587, 494, 0, 440, 494, 587, 659,
            587, 0, 494, 392, 392, 0, 0, 0
          ],
          arp: [
            392, 494, 587, 784, 370, 494, 587, 740,
            330, 494, 659, 784, 294, 494, 587, 740,
            262, 392, 523, 659, 294, 440, 587, 740,
            392, 494, 587, 784, 294, 440, 587, 0,
            392, 494, 587, 784, 330, 494, 659, 784,
            262, 392, 523, 659, 294, 440, 587, 740,
            330, 494, 659, 494, 262, 392, 523, 392,
            294, 440, 587, 440, 392, 0, 0, 0
          ],
          bass: [
            98, 0, 196, 0, 92, 0, 185, 0,
            82, 0, 165, 0, 147, 0, 196, 0,
            131, 0, 196, 0, 147, 0, 220, 0,
            98, 0, 147, 0, 147, 0, 196, 0,
            98, 0, 196, 0, 82, 0, 165, 0,
            131, 0, 196, 0, 147, 0, 220, 0,
            82, 0, 165, 0, 131, 0, 196, 0,
            147, 0, 220, 0, 98, 0, 0, 0
          ]
        },
        // === 3. TOKYO: 80s TOKYO CITY POP / SHIBUYA-KEI (Funky Rhodes Maj7 + Octave Slap Bass!) ===
        jp_citypop: {
          tempoMs: 130,
          leadStyle: "epiano",
          arpStyle: "synth",
          groove: "citypop",
          lead: [
            698, 0, 659, 523, 0, 587, 659, 0,
            784, 880, 784, 659, 0, 587, 523, 0,
            659, 0, 587, 523, 440, 0, 523, 587,
            659, 0, 784, 659, 587, 0, 0, 0,
            880, 0, 784, 698, 0, 659, 587, 659,
            784, 0, 659, 523, 0, 494, 523, 587,
            659, 698, 784, 0, 880, 784, 659, 587,
            523, 0, 659, 0, 523, 0, 0, 0
          ],
          arp: [
            349, 440, 523, 659, 349, 0, 523, 659,
            330, 392, 494, 587, 330, 0, 494, 587,
            294, 349, 440, 523, 392, 494, 587, 698,
            262, 330, 392, 494, 262, 0, 392, 494,
            349, 440, 523, 659, 330, 392, 494, 587,
            294, 349, 440, 523, 392, 494, 587, 698,
            262, 330, 392, 494, 440, 523, 659, 784,
            294, 392, 494, 587, 262, 0, 392, 0
          ],
          bass: [
            87, 175, 0, 87, 175, 0, 87, 131,
            82, 165, 0, 82, 165, 0, 82, 123,
            147, 294, 0, 147, 98, 196, 0, 98,
            131, 262, 0, 131, 131, 165, 196, 220,
            87, 175, 0, 87, 82, 165, 0, 82,
            147, 294, 0, 147, 98, 196, 0, 98,
            131, 262, 0, 131, 110, 220, 0, 110,
            147, 0, 98, 0, 131, 0, 196, 0
          ]
        },
        // === 4. SEOUL: ENERGETIC MODERN K-POP SYNTH-DANCE (128 BPM Hook & 4-on-the-floor!) ===
        kr_kpop: {
          tempoMs: 118,
          leadStyle: "synth",
          arpStyle: "epiano",
          groove: "kpop",
          lead: [
            659, 659, 0, 523, 587, 0, 659, 784,
            880, 0, 784, 659, 587, 0, 523, 0,
            440, 523, 659, 0, 784, 0, 659, 587,
            523, 587, 659, 0, 587, 0, 0, 0,
            880, 880, 0, 784, 659, 0, 784, 880,
            1047, 0, 880, 784, 659, 0, 587, 0,
            659, 784, 880, 0, 784, 659, 587, 523,
            440, 0, 523, 587, 440, 0, 0, 0
          ],
          arp: [
            440, 0, 523, 0, 659, 0, 523, 0,
            349, 0, 440, 0, 523, 0, 440, 0,
            523, 0, 659, 0, 784, 0, 659, 0,
            392, 0, 494, 0, 587, 0, 494, 0,
            440, 0, 659, 0, 880, 0, 659, 0,
            349, 0, 523, 0, 698, 0, 523, 0,
            523, 0, 659, 0, 392, 0, 587, 0,
            440, 0, 523, 0, 440, 0, 0, 0
          ],
          bass: [
            110, 0, 110, 220, 110, 0, 110, 165,
            87, 0, 87, 175, 87, 0, 87, 131,
            131, 0, 131, 262, 131, 0, 131, 196,
            98, 0, 98, 196, 98, 123, 147, 196,
            110, 0, 110, 220, 110, 0, 110, 165,
            87, 0, 87, 175, 87, 0, 87, 131,
            131, 0, 131, 0, 98, 0, 98, 0,
            110, 0, 165, 0, 110, 0, 0, 0
          ]
        },
        // === 5. SINGAPORE: TROPICAL NANYANG / MARINA BAY POP ===
        sg_nanyang: {
          tempoMs: 145,
          leadStyle: "guzheng",
          arpStyle: "epiano",
          groove: "pop",
          lead: [
            587, 0, 659, 740, 0, 880, 740, 659,
            587, 0, 494, 440, 0, 494, 587, 0,
            740, 0, 880, 988, 0, 880, 740, 659,
            587, 659, 740, 0, 659, 0, 0, 0
          ],
          arp: [
            294, 370, 440, 587, 370, 440, 587, 440,
            247, 370, 494, 587, 370, 494, 587, 494,
            392, 494, 587, 740, 440, 554, 659, 880,
            294, 370, 440, 587, 294, 0, 440, 0
          ],
          bass: [
            147, 0, 220, 0, 147, 0, 185, 0,
            123, 0, 185, 0, 123, 0, 147, 0,
            98, 0, 196, 0, 110, 0, 220, 0,
            147, 0, 220, 0, 147, 0, 110, 0
          ]
        },
        // === 6. SYDNEY & AUCKLAND: COASTAL HARBOUR SURF-INDIE ROCK ===
        au_surfrock: {
          tempoMs: 126,
          leadStyle: "guitar",
          arpStyle: "epiano",
          groove: "rock",
          lead: [
            659, 659, 784, 880, 0, 784, 659, 587,
            523, 587, 659, 0, 587, 523, 440, 0,
            392, 494, 587, 659, 0, 784, 659, 587,
            659, 0, 523, 0, 523, 0, 0, 0
          ],
          arp: [
            523, 659, 784, 659, 523, 659, 784, 659,
            440, 523, 659, 523, 349, 440, 523, 440,
            392, 494, 587, 494, 392, 494, 587, 494,
            523, 659, 784, 659, 523, 0, 0, 0
          ],
          bass: [
            131, 131, 196, 131, 131, 131, 196, 165,
            110, 110, 165, 110, 87, 87, 131, 87,
            98, 98, 147, 98, 98, 123, 147, 196,
            131, 131, 196, 131, 131, 0, 0, 0
          ]
        },
        // === 7. DUBAI: MODERN ARABIAN / KHALEEJI ELECTRO-OUD (D Hijaz Scale: D–Eb–F#–G–A–Bb–C#!) ===
        ae_khaleeji: {
          tempoMs: 140,
          leadStyle: "oud",
          arpStyle: "synth",
          groove: "house",
          lead: [
            587, 0, 622, 740, 784, 740, 622, 587,
            466, 0, 554, 587, 0, 622, 587, 0,
            740, 784, 880, 0, 932, 880, 784, 740,
            622, 587, 466, 554, 587, 0, 0, 0
          ],
          arp: [
            294, 370, 440, 587, 294, 370, 440, 587,
            311, 392, 466, 622, 294, 370, 440, 587,
            392, 466, 587, 784, 370, 440, 587, 740,
            311, 370, 466, 554, 294, 0, 440, 0
          ],
          bass: [
            147, 0, 147, 220, 147, 0, 147, 220,
            156, 0, 156, 233, 147, 0, 147, 220,
            196, 0, 196, 294, 147, 0, 147, 220,
            156, 0, 110, 0, 147, 0, 147, 0
          ]
        },
        // === 8. SF BAY AREA & SILICON VALLEY: CALIFORNIA SYNTHWAVE / WEST-COAST GROOVE ===
        us_westcoast: {
          tempoMs: 136,
          leadStyle: "synth",
          arpStyle: "epiano",
          groove: "citypop",
          lead: [
            523, 0, 659, 784, 0, 659, 587, 523,
            440, 0, 523, 659, 0, 587, 523, 440,
            349, 0, 440, 523, 659, 0, 587, 523,
            587, 0, 659, 784, 659, 0, 0, 0
          ],
          arp: [
            262, 330, 392, 523, 262, 330, 392, 523,
            220, 262, 330, 440, 220, 262, 330, 440,
            175, 220, 262, 349, 196, 247, 294, 392,
            262, 330, 392, 523, 196, 247, 294, 392
          ],
          bass: [
            131, 0, 131, 196, 131, 0, 196, 165,
            110, 0, 110, 165, 110, 0, 165, 147,
            87, 0, 87, 131, 98, 0, 98, 147,
            131, 0, 196, 0, 98, 0, 147, 0
          ]
        },
        // === 9. NEW YORK CITY: MANHATTAN COOL JAZZ & WALKING BASS ===
        us_nyc_jazz: {
          tempoMs: 152,
          leadStyle: "jazz_brass",
          arpStyle: "epiano",
          groove: "jazz",
          lead: [
            466, 0, 587, 698, 0, 659, 587, 523,
            466, 523, 554, 587, 0, 466, 392, 0,
            523, 0, 622, 698, 0, 784, 698, 622,
            587, 0, 523, 466, 466, 0, 0, 0
          ],
          arp: [
            466, 0, 0, 587, 0, 0, 523, 0,
            392, 0, 0, 466, 0, 0, 440, 0,
            523, 0, 0, 622, 0, 0, 587, 0,
            466, 0, 0, 523, 466, 0, 0, 0
          ],
          bass: [
            117, 131, 147, 156, 175, 165, 156, 147,
            131, 147, 156, 175, 196, 175, 156, 131,
            117, 147, 175, 196, 175, 156, 147, 131,
            117, 131, 147, 175, 117, 0, 175, 0
          ]
        },
        // === 10. TORONTO & VANCOUVER: CANADIAN INDIE FOLK-POP ===
        ca_indiefolk: {
          tempoMs: 142,
          leadStyle: "guitar",
          arpStyle: "epiano",
          groove: "rock",
          lead: [
            587, 0, 659, 740, 0, 659, 587, 494,
            440, 0, 494, 587, 0, 659, 587, 0,
            740, 0, 880, 740, 659, 0, 587, 494,
            587, 0, 494, 440, 587, 0, 0, 0
          ],
          arp: [
            294, 370, 440, 587, 294, 370, 440, 587,
            220, 277, 330, 440, 247, 370, 494, 587,
            196, 247, 294, 392, 220, 277, 330, 440,
            294, 370, 440, 587, 294, 0, 0, 0
          ],
          bass: [
            147, 0, 147, 220, 147, 0, 147, 185,
            110, 0, 110, 165, 123, 0, 123, 185,
            98, 0, 98, 147, 110, 0, 110, 165,
            147, 0, 220, 0, 147, 0, 0, 0
          ]
        },
        // === 11. PARIS: CLASSIC PARISIAN MUSETTE / FRENCH CHANSON (3/4 Accordion Waltz!) ===
        fr_chanson: {
          tempoMs: 168,
          leadStyle: "accordion",
          arpStyle: "epiano",
          groove: "waltz",
          lead: [
            659, 0, 587, 523, 494, 523,
            659, 0, 784, 880, 0, 659,
            587, 0, 523, 494, 440, 494,
            523, 0, 0, 440, 0, 0,
            659, 0, 784, 880, 784, 659,
            587, 0, 659, 784, 659, 587,
            523, 587, 659, 494, 523, 587,
            440, 0, 0, 0, 0, 0
          ],
          arp: [
            0, 440, 523, 0, 440, 523,
            0, 440, 523, 0, 440, 523,
            0, 392, 494, 0, 415, 494,
            0, 440, 523, 0, 440, 523,
            0, 349, 440, 0, 349, 440,
            0, 392, 494, 0, 392, 494,
            0, 440, 523, 0, 415, 494,
            0, 440, 523, 0, 0, 0
          ],
          bass: [
            110, 0, 0, 165, 0, 0,
            110, 0, 0, 165, 0, 0,
            147, 0, 0, 165, 0, 0,
            110, 0, 0, 165, 0, 0,
            175, 0, 0, 131, 0, 0,
            196, 0, 0, 147, 0, 0,
            131, 0, 0, 165, 0, 0,
            110, 0, 0, 110, 0, 0
          ]
        },
        // === 12. LONDON: DRIVING BRITPOP / ABBEY ROAD INDIE ROCK ===
        uk_britpop: {
          tempoMs: 132,
          leadStyle: "guitar",
          arpStyle: "epiano",
          groove: "rock",
          lead: [
            587, 0, 587, 659, 740, 0, 587, 494,
            587, 0, 659, 784, 0, 740, 659, 587,
            494, 0, 587, 659, 740, 0, 659, 587,
            494, 440, 392, 0, 494, 0, 0, 0
          ],
          arp: [
            392, 494, 587, 494, 392, 494, 587, 494,
            294, 370, 440, 370, 294, 370, 440, 370,
            330, 392, 494, 392, 262, 330, 392, 330,
            392, 494, 587, 494, 392, 0, 0, 0
          ],
          bass: [
            98, 98, 196, 98, 98, 98, 147, 98,
            147, 147, 220, 147, 147, 147, 185, 147,
            82, 82, 165, 82, 131, 131, 196, 131,
            98, 98, 147, 196, 98, 0, 0, 0
          ]
        },
        // === 13. DUBLIN: SPIRITED IRISH CELTIC REEL / TIN-WHISTLE JIG (6/8!) ===
        ie_celtic: {
          tempoMs: 122,
          leadStyle: "flute",
          arpStyle: "guitar",
          groove: "jig",
          lead: [
            587, 659, 740, 880, 740, 659,
            587, 494, 440, 494, 587, 659,
            740, 880, 988, 880, 740, 659,
            587, 659, 587, 494, 440, 0,
            880, 740, 659, 587, 659, 740,
            494, 587, 659, 440, 494, 587,
            740, 659, 587, 494, 440, 494,
            587, 0, 0, 587, 0, 0
          ],
          arp: [
            294, 0, 440, 294, 0, 440,
            247, 0, 370, 220, 0, 330,
            294, 0, 440, 392, 0, 494,
            294, 0, 440, 220, 0, 0,
            294, 0, 440, 370, 0, 440,
            196, 0, 294, 220, 0, 330,
            294, 0, 440, 220, 0, 330,
            294, 0, 440, 294, 0, 0
          ],
          bass: [
            147, 0, 0, 220, 0, 0,
            123, 0, 0, 110, 0, 0,
            147, 0, 0, 196, 0, 0,
            147, 0, 0, 110, 0, 0,
            147, 0, 0, 185, 0, 0,
            98, 0, 0, 110, 0, 0,
            147, 0, 0, 110, 0, 0,
            147, 0, 0, 147, 0, 0
          ]
        },
        // === 14. ROME & MILAN: SUNNY ITALIAN MANDOLIN CANZONE / TARANTELLA ===
        it_canzone: {
          tempoMs: 132,
          leadStyle: "mandolin",
          arpStyle: "guitar",
          groove: "jig",
          lead: [
            659, 659, 784, 659, 587, 523,
            587, 587, 659, 587, 523, 494,
            523, 587, 659, 784, 880, 784,
            659, 0, 587, 523, 0, 0,
            784, 784, 880, 784, 659, 587,
            659, 659, 784, 659, 587, 523,
            587, 659, 784, 659, 587, 494,
            523, 0, 0, 523, 0, 0
          ],
          arp: [
            0, 523, 659, 0, 523, 659,
            0, 494, 587, 0, 494, 587,
            0, 523, 659, 0, 440, 523,
            0, 494, 587, 0, 523, 659,
            0, 523, 659, 0, 440, 523,
            0, 523, 659, 0, 440, 523,
            0, 494, 587, 0, 494, 587,
            0, 523, 659, 0, 0, 0
          ],
          bass: [
            131, 0, 0, 196, 0, 0,
            196, 0, 0, 147, 0, 0,
            131, 0, 0, 175, 0, 0,
            196, 0, 0, 131, 0, 0,
            131, 0, 0, 110, 0, 0,
            175, 0, 0, 131, 0, 0,
            147, 0, 0, 196, 0, 0,
            131, 0, 0, 131, 0, 0
          ]
        },
        // === 15. MADRID & BARCELONA: FIERY SPANISH FLAMENCO (Andalusian Cadence Am–G–F–E + Palmas!) ===
        es_flamenco: {
          tempoMs: 134,
          leadStyle: "guitar",
          arpStyle: "mandolin",
          groove: "flamenco",
          lead: [
            659, 659, 698, 659, 587, 523, 494, 523,
            587, 0, 659, 587, 523, 494, 440, 0,
            523, 587, 659, 587, 523, 494, 440, 415,
            494, 523, 587, 659, 659, 0, 0, 0
          ],
          arp: [
            220, 330, 440, 523, 220, 330, 440, 523,
            196, 294, 392, 494, 196, 294, 392, 494,
            175, 262, 349, 440, 175, 262, 349, 440,
            165, 247, 330, 415, 165, 247, 330, 415
          ],
          bass: [
            110, 0, 165, 110, 110, 0, 165, 110,
            98, 0, 147, 98, 98, 0, 147, 98,
            87, 0, 131, 87, 87, 0, 131, 87,
            82, 0, 123, 82, 82, 123, 165, 0
          ]
        },
        // === 16. LISBON: SOULFUL PORTUGUESE FADO GUITARRA ===
        pt_fado: {
          tempoMs: 164,
          leadStyle: "guitar",
          arpStyle: "mandolin",
          groove: "waltz",
          lead: [
            587, 0, 659, 698, 659, 587,
            554, 0, 587, 659, 0, 440,
            466, 0, 523, 587, 523, 466,
            440, 0, 0, 0, 0, 0
          ],
          arp: [
            294, 349, 440, 587, 440, 349,
            220, 277, 330, 440, 330, 277,
            233, 294, 349, 466, 349, 294,
            220, 277, 330, 440, 0, 0
          ],
          bass: [
            147, 0, 0, 220, 0, 0,
            110, 0, 0, 165, 0, 0,
            117, 0, 0, 175, 0, 0,
            110, 0, 0, 147, 0, 0
          ]
        },
        // === 17. MUNICH: CHEERFUL BAVARIAN BRASS POLKA ===
        de_bavarian: {
          tempoMs: 136,
          leadStyle: "accordion",
          arpStyle: "jazz_brass",
          groove: "polka",
          lead: [
            523, 659, 784, 0, 659, 784, 880, 0,
            784, 698, 659, 587, 659, 0, 523, 0,
            587, 698, 784, 0, 698, 659, 587, 0,
            659, 587, 523, 494, 523, 0, 0, 0
          ],
          arp: [
            0, 523, 0, 659, 0, 523, 0, 659,
            0, 587, 0, 698, 0, 523, 0, 659,
            0, 494, 0, 587, 0, 494, 0, 587,
            0, 523, 0, 659, 523, 0, 0, 0
          ],
          bass: [
            131, 0, 196, 0, 131, 0, 196, 0,
            147, 0, 196, 0, 131, 0, 196, 0,
            196, 0, 147, 0, 196, 0, 147, 0,
            131, 0, 196, 0, 131, 0, 0, 0
          ]
        },
        // === 18. BERLIN: SLEEK BERLIN ELECTRO / MINIMAL SYNTH-TECHNO ===
        de_berlin_electro: {
          tempoMs: 118,
          leadStyle: "synth",
          arpStyle: "synth",
          groove: "techno",
          lead: [
            440, 0, 0, 523, 0, 440, 0, 392,
            440, 0, 659, 0, 587, 0, 523, 0,
            349, 0, 0, 440, 0, 392, 0, 330,
            392, 0, 494, 0, 440, 0, 0, 0
          ],
          arp: [
            220, 262, 330, 440, 220, 262, 330, 440,
            220, 262, 330, 440, 196, 247, 294, 392,
            175, 220, 262, 349, 175, 220, 262, 349,
            196, 247, 294, 392, 220, 0, 330, 0
          ],
          bass: [
            110, 110, 0, 110, 110, 0, 110, 165,
            110, 110, 0, 110, 98, 98, 0, 98,
            87, 87, 0, 87, 87, 0, 87, 131,
            98, 98, 0, 98, 110, 0, 110, 0
          ]
        },
        // === 18b. FRANKFURT: CLASSIC FRANKFURT TRANCE / MAINHATTAN EURO-SYNTH ===
        de_frankfurt_synth: {
          tempoMs: 122,
          leadStyle: "synth",
          arpStyle: "epiano",
          groove: "house",
          lead: [
            523, 0, 659, 0, 784, 0, 659, 587,
            523, 0, 392, 0, 440, 0, 523, 0,
            587, 0, 698, 0, 880, 0, 784, 698,
            659, 0, 587, 0, 523, 0, 0, 0
          ],
          arp: [
            262, 330, 392, 523, 262, 330, 392, 523,
            220, 262, 330, 440, 220, 262, 330, 440,
            294, 349, 440, 587, 294, 349, 440, 587,
            196, 247, 294, 392, 262, 330, 392, 523
          ],
          bass: [
            131, 0, 131, 131, 131, 0, 196, 0,
            110, 0, 110, 110, 110, 0, 165, 0,
            147, 0, 147, 147, 147, 0, 220, 0,
            98, 0, 98, 98, 131, 0, 131, 0
          ]
        },
        // === 18c. OSAKA: UPBEAT KANSAI FUNK / DOTONBORI NEON GROOVE ===
        jp_osaka_funk: {
          tempoMs: 126,
          leadStyle: "epiano",
          arpStyle: "synth",
          groove: "citypop",
          lead: [
            659, 784, 0, 880, 784, 0, 659, 587,
            523, 0, 659, 784, 0, 1047, 880, 784,
            698, 880, 0, 1047, 880, 0, 784, 659,
            587, 659, 784, 0, 659, 0, 523, 0
          ],
          arp: [
            330, 392, 494, 659, 294, 349, 440, 587,
            262, 330, 392, 523, 330, 392, 494, 659,
            349, 440, 523, 698, 330, 392, 494, 659,
            294, 349, 440, 587, 262, 330, 392, 523
          ],
          bass: [
            131, 0, 196, 131, 147, 0, 220, 147,
            131, 165, 196, 0, 165, 0, 196, 165,
            175, 0, 220, 175, 165, 0, 196, 165,
            147, 0, 196, 147, 131, 0, 131, 0
          ]
        },
        // === 18d. KYOTO: SERENE JAPANESE KOTO PENTATONIC ZEN ===
        jp_kyoto_zen: {
          tempoMs: 162,
          leadStyle: "pluck",
          arpStyle: "epiano",
          groove: "pop",
          lead: [
            587, 0, 659, 880, 0, 988, 880, 0,
            659, 587, 440, 0, 587, 0, 659, 0,
            880, 0, 988, 1175, 0, 988, 880, 659,
            587, 0, 440, 0, 587, 0, 0, 0
          ],
          arp: [
            294, 440, 587, 0, 330, 494, 659, 0,
            220, 330, 440, 0, 294, 440, 587, 0,
            440, 587, 880, 0, 330, 494, 659, 0,
            294, 440, 587, 0, 294, 0, 440, 0
          ],
          bass: [
            147, 0, 0, 220, 165, 0, 0, 247,
            110, 0, 0, 165, 147, 0, 0, 220,
            220, 0, 0, 294, 165, 0, 0, 247,
            147, 0, 220, 0, 147, 0, 0, 0
          ]
        },
        // === 18e. BUSAN: BRIGHT COASTAL K-ROCK / HAEUNDAE WAVE ===
        kr_busan_wave: {
          tempoMs: 120,
          leadStyle: "synth",
          arpStyle: "epiano",
          groove: "kpop",
          lead: [
            587, 0, 740, 880, 0, 740, 659, 587,
            494, 0, 587, 740, 0, 880, 988, 0,
            1175, 0, 988, 880, 0, 740, 659, 587,
            659, 740, 880, 0, 587, 0, 0, 0
          ],
          arp: [
            294, 370, 440, 587, 294, 370, 440, 587,
            247, 294, 370, 494, 247, 294, 370, 494,
            196, 247, 294, 392, 220, 277, 330, 440,
            220, 277, 330, 440, 294, 370, 440, 587
          ],
          bass: [
            147, 147, 0, 147, 147, 0, 220, 0,
            123, 123, 0, 123, 123, 0, 185, 0,
            98, 98, 0, 98, 110, 110, 0, 110,
            110, 0, 165, 0, 147, 0, 147, 0
          ]
        },
        // === 18f. HAWAIʻI: SUNLIT ALOHA UKULELE / SLACK-KEY SURF ===
        us_hawaii_aloha: {
          tempoMs: 145,
          leadStyle: "pluck",
          arpStyle: "pluck",
          groove: "pop",
          lead: [
            523, 659, 784, 0, 880, 784, 659, 523,
            587, 659, 784, 0, 659, 523, 392, 0,
            698, 880, 1047, 0, 880, 784, 659, 523,
            587, 784, 659, 587, 523, 0, 0, 0
          ],
          arp: [
            262, 330, 392, 523, 262, 330, 392, 523,
            196, 247, 294, 392, 196, 247, 294, 392,
            349, 440, 523, 698, 262, 330, 392, 523,
            196, 247, 294, 392, 262, 330, 392, 523
          ],
          bass: [
            131, 0, 196, 0, 131, 0, 196, 0,
            98, 0, 147, 0, 98, 0, 147, 0,
            175, 0, 220, 0, 131, 0, 196, 0,
            98, 0, 147, 0, 131, 0, 131, 0
          ]
        },
        // === 19. VIENNA: ELEGANT VIENNESE CLASSICAL WALTZ (3/4 Strings & Harp!) ===
        at_waltz: {
          tempoMs: 165,
          leadStyle: "strings",
          arpStyle: "epiano",
          groove: "waltz",
          lead: [
            523, 0, 659, 784, 0, 784,
            1047, 0, 0, 784, 0, 0,
            523, 0, 659, 784, 0, 784,
            880, 0, 0, 698, 0, 0,
            587, 0, 698, 880, 0, 880,
            988, 0, 0, 784, 0, 0,
            659, 587, 523, 587, 659, 784,
            523, 0, 0, 0, 0, 0
          ],
          arp: [
            0, 523, 659, 0, 523, 659,
            0, 523, 659, 0, 523, 659,
            0, 523, 659, 0, 523, 659,
            0, 587, 698, 0, 587, 698,
            0, 587, 698, 0, 587, 698,
            0, 494, 587, 0, 494, 587,
            0, 523, 659, 0, 494, 587,
            0, 523, 659, 0, 0, 0
          ],
          bass: [
            131, 0, 0, 196, 0, 0,
            131, 0, 0, 196, 0, 0,
            131, 0, 0, 196, 0, 0,
            147, 0, 0, 196, 0, 0,
            147, 0, 0, 196, 0, 0,
            196, 0, 0, 147, 0, 0,
            131, 0, 0, 196, 0, 0,
            131, 0, 0, 131, 0, 0
          ]
        },
        // === 20. AMSTERDAM, BRUSSELS & LUXEMBOURG: UPLIFTING BENELUX EURO-HOUSE ===
        eu_electrohouse: {
          tempoMs: 124,
          leadStyle: "synth",
          arpStyle: "epiano",
          groove: "house",
          lead: [
            659, 0, 784, 880, 0, 784, 659, 587,
            659, 0, 523, 587, 0, 659, 0, 0,
            784, 0, 880, 1047, 0, 880, 784, 659,
            587, 0, 659, 523, 523, 0, 0, 0
          ],
          arp: [
            523, 0, 659, 784, 494, 0, 587, 784,
            440, 0, 523, 659, 349, 0, 440, 523,
            523, 0, 659, 784, 392, 0, 494, 587,
            349, 0, 440, 523, 523, 0, 0, 0
          ],
          bass: [
            131, 0, 131, 262, 123, 0, 123, 247,
            110, 0, 110, 220, 87, 0, 87, 175,
            131, 0, 131, 262, 98, 0, 98, 196,
            87, 0, 98, 0, 131, 0, 0, 0
          ]
        },
        // === 21. OSLO, STOCKHOLM, COPENHAGEN, HELSINKI & REYKJAVÍK: CRYSTALLINE NORDIC SYNTH-POP ===
        nordic_synth: {
          tempoMs: 132,
          leadStyle: "epiano",
          arpStyle: "flute",
          groove: "pop",
          lead: [
            659, 0, 587, 659, 784, 0, 880, 784,
            659, 0, 523, 587, 0, 494, 440, 0,
            523, 0, 587, 659, 784, 0, 659, 587,
            523, 0, 494, 440, 440, 0, 0, 0
          ],
          arp: [
            440, 523, 659, 880, 392, 494, 587, 784,
            349, 440, 523, 698, 330, 440, 523, 659,
            262, 330, 392, 523, 294, 392, 494, 587,
            349, 440, 523, 659, 440, 0, 0, 0
          ],
          bass: [
            110, 0, 220, 110, 98, 0, 196, 98,
            87, 0, 175, 87, 82, 0, 165, 82,
            131, 0, 262, 131, 147, 0, 196, 147,
            87, 0, 98, 0, 110, 0, 0, 0
          ]
        },
        // === 22. SWITZERLAND (GERMAN CANTONS): CHEERFUL SWISS LÄNDLER / ALPINE FOLK-POP ===
        ch_swiss_folk: {
          tempoMs: 138,
          leadStyle: "accordion",
          arpStyle: "flute",
          groove: "polka",
          lead: [
            523, 0, 659, 784, 880, 784, 659, 523,
            587, 0, 698, 784, 698, 587, 494, 0,
            523, 659, 784, 1047, 880, 784, 659, 587,
            659, 587, 523, 0, 523, 0, 0, 0
          ],
          arp: [
            0, 523, 659, 0, 523, 659, 784, 0,
            0, 494, 587, 0, 494, 587, 698, 0,
            0, 523, 659, 0, 440, 523, 659, 0,
            0, 494, 587, 0, 523, 0, 0, 0
          ],
          bass: [
            131, 0, 196, 0, 131, 0, 196, 0,
            196, 0, 147, 0, 196, 0, 147, 0,
            131, 0, 196, 0, 175, 0, 131, 0,
            196, 0, 147, 0, 131, 0, 196, 0
          ]
        },
        // === 23. SWITZERLAND (ROMANDIE: GENÈVE, LAUSANNE, NEUCHÂTEL, FRIBOURG, MONTREUX): ACOUSTIC CHANSON ===
        ch_romandie: {
          tempoMs: 158,
          leadStyle: "accordion",
          arpStyle: "guitar",
          groove: "waltz",
          lead: [
            587, 0, 659, 740, 659, 587,
            494, 0, 587, 659, 0, 494,
            523, 0, 587, 659, 587, 523,
            494, 0, 440, 392, 0, 0
          ],
          arp: [
            0, 392, 494, 0, 392, 494,
            0, 330, 494, 0, 330, 494,
            0, 330, 523, 0, 370, 440,
            0, 392, 494, 0, 392, 0
          ],
          bass: [
            98, 0, 0, 147, 0, 0,
            165, 0, 0, 123, 0, 0,
            131, 0, 0, 147, 0, 0,
            98, 0, 0, 147, 0, 0
          ]
        },
        // === 24. SWITZERLAND (TICINO: LUGANO, BELLINZONA): SUNNY TICINESE MANDOLIN FOLK ===
        ch_ticino: {
          tempoMs: 138,
          leadStyle: "mandolin",
          arpStyle: "guitar",
          groove: "jig",
          lead: [
            659, 740, 784, 880, 784, 740,
            659, 587, 494, 587, 659, 0,
            784, 880, 988, 880, 784, 659,
            587, 659, 587, 494, 392, 0
          ],
          arp: [
            0, 392, 494, 0, 392, 494,
            0, 440, 587, 0, 392, 494,
            0, 523, 659, 0, 440, 587,
            0, 392, 494, 0, 392, 0
          ],
          bass: [
            98, 0, 0, 147, 0, 0,
            147, 0, 0, 98, 0, 0,
            131, 0, 0, 147, 0, 0,
            98, 0, 0, 98, 0, 0
          ]
        },
        street: {
          tempoMs: 138,
          leadStyle: "accordion",
          arpStyle: "flute",
          groove: "polka",
          lead: [
            523, 0, 659, 784, 880, 784, 659, 523,
            587, 0, 698, 784, 698, 587, 494, 0,
            523, 659, 784, 1047, 880, 784, 659, 587,
            659, 587, 523, 0, 523, 0, 0, 0
          ],
          bass: [
            131, 0, 196, 0, 131, 0, 196, 0,
            196, 0, 147, 0, 196, 0, 147, 0,
            131, 0, 196, 0, 175, 0, 131, 0,
            196, 0, 147, 0, 131, 0, 196, 0
          ],
          drums: true
        },
        alps: {
          tempoMs: 126,
          leadStyle: "flute",
          arpStyle: "accordion",
          groove: "polka",
          lead: [
            523, 659, 784, 0, 880, 784, 659, 523,
            587, 740, 880, 0, 988, 880, 740, 587
          ],
          bass: [
            131, 196, 131, 196, 131, 196, 131, 196,
            147, 220, 147, 220, 147, 220, 147, 196
          ],
          drums: true
        },
        shop: {
          tempoMs: 185,
          leadStyle: "epiano",
          lead: [
            523, 0, 659, 0, 784, 659, 523, 0,
            587, 0, 698, 0, 784, 698, 587, 0,
            659, 784, 880, 0, 784, 659, 523, 0,
            587, 659, 523, 0, 392, 0, 523, 0
          ],
          bass: [
            131, 0, 196, 0, 131, 0, 196, 0,
            147, 0, 196, 0, 147, 0, 196, 0,
            165, 0, 220, 0, 131, 0, 196, 0,
            147, 0, 196, 0, 131, 0, 131, 0
          ],
          drums: false
        },
        transit: {
          tempoMs: 150,
          leadStyle: "epiano",
          lead: [
            392, 494, 587, 0, 659, 587, 494, 0,
            440, 523, 659, 0, 784, 659, 523, 0
          ],
          bass: [
            196, 0, 147, 0, 196, 0, 147, 0,
            165, 0, 131, 0, 165, 0, 196, 0
          ],
          drums: false
        },
        boss: {
          tempoMs: 115,
          leadStyle: "square",
          groove: "rock",
          lead: [
            440, 440, 0, 466, 440, 0, 392, 0,
            440, 440, 0, 523, 494, 466, 440, 0,
            349, 349, 0, 392, 349, 0, 330, 0,
            294, 330, 349, 392, 440, 0, 523, 0
          ],
          bass: [
            110, 110, 110, 116, 110, 110, 98, 110,
            110, 110, 110, 131, 123, 116, 110, 98,
            87, 87, 87, 98, 87, 87, 82, 87,
            73, 82, 87, 98, 110, 110, 110, 0
          ],
          drums: true
        },
        holiday_street: {
          // Upbeat Swiss Christmas & New Year Chiptune Medley (Jingle Bells + We Wish You a Merry Christmas!)
          tempoMs: 155,
          leadStyle: "epiano",
          groove: "polka",
          lead: [
            659, 659, 659, 0, 659, 659, 659, 0,
            659, 784, 523, 587, 659, 0, 0, 0,
            698, 698, 698, 698, 698, 659, 659, 659,
            659, 587, 587, 659, 587, 0, 784, 0,
            392, 523, 523, 587, 523, 494, 440, 440,
            440, 587, 587, 659, 587, 523, 494, 392,
            392, 659, 659, 698, 659, 587, 523, 440,
            392, 392, 440, 587, 494, 523, 0, 0
          ],
          bass: [
            131, 0, 196, 0, 131, 0, 196, 0,
            131, 0, 196, 0, 131, 147, 165, 196,
            175, 0, 131, 0, 131, 0, 196, 0,
            147, 0, 196, 0, 196, 175, 147, 196,
            131, 0, 196, 0, 131, 0, 175, 0,
            147, 0, 196, 0, 196, 0, 147, 0,
            165, 0, 220, 0, 175, 0, 147, 0,
            196, 0, 147, 0, 196, 131, 0, 0
          ],
          drums: true,
          sleighBells: true
        },
        holiday_shop: {
          // Warm Festive Christmas Music-Box & New Year Chime (Auld Lang Syne motif!)
          tempoMs: 210,
          leadStyle: "epiano",
          lead: [
            392, 523, 0, 494, 523, 659, 587, 0,
            523, 587, 659, 523, 523, 659, 784, 880,
            880, 784, 659, 0, 659, 523, 587, 0,
            523, 587, 659, 523, 440, 440, 392, 523
          ],
          bass: [
            131, 0, 196, 0, 131, 0, 196, 0,
            147, 0, 196, 0, 131, 0, 196, 0,
            175, 0, 131, 0, 131, 0, 147, 0,
            196, 0, 147, 0, 175, 0, 196, 131
          ],
          drums: false,
          sleighBells: true
        }
      };

      const song = tracks[resolvedTrack] || tracks.ch_swiss_folk;
      if (!song) return;

      // === TRUE 3-TO-4 MINUTE MULTI-MOVEMENT SOUNDTRACK COMPOSER (12 DISTINCT MOVEMENTS, ~180-245 SECONDS BEFORE REPEATING!) ===
      // Composes genuinely fresh melodies, new chord progressions, walking basslines, rhythmic dances,
      // calm drumless scenic interludes, key-shifted bridges, and instrumental solos — all 100% locked
      // to each city track's exact cultural scale and tonic!
      let arr = this.composedCache.get(resolvedTrack);
      if (!arr) {
        const baseLeadStyle =
          song.leadStyle ||
          (resolvedTrack === "shop" || resolvedTrack === "holiday_shop" || resolvedTrack === "transit"
            ? "epiano"
            : "square");
        const baseArpStyle = song.arpStyle || "epiano";
        const baseLen = Math.max(16, song.lead.length);
        const barLen =
          song.groove === "waltz" || song.groove === "jig" || (baseLen % 6 === 0 && baseLen % 8 !== 0)
            ? 6
            : 8;

        // 1. Extract the track's authentic tonic root (from bass mode) & 1-octave pitch-class scale
        const bassFreqs = (song.bass || []).filter((f) => f > 55 && f < 320);
        const bassHist = new Map();
        for (const bf of bassFreqs) {
          const bk = Math.round(bf / 4) * 4;
          bassHist.set(bk, (bassHist.get(bk) || 0) + 1);
        }
        let tonicBass = bassFreqs[0] || 131;
        let bestCnt = -1;
        for (const [bk, cnt] of bassHist) {
          if (cnt > bestCnt) {
            bestCnt = cnt;
            tonicBass = bk;
          }
        }
        while (tonicBass < 82) tonicBass *= 2;
        while (tonicBass > 196) tonicBass *= 0.5;
        const tonicMid = tonicBass * 2; // ~164..392Hz base melody octave

        // Collect all unique pitch classes folded into [tonicMid, tonicMid * 2)
        const folded = [tonicMid];
        for (const list of [song.lead, song.arp, song.bass]) {
          if (!Array.isArray(list)) continue;
          for (let k = 0; k < list.length; k++) {
            let f = list[k];
            if (!f || f <= 50) continue;
            while (f < tonicMid * 0.985) f *= 2;
            while (f >= tonicMid * 1.97) f *= 0.5;
            folded.push(f);
          }
        }
        folded.sort((a, b) => a - b);
        const pitchClasses = [];
        for (let k = 0; k < folded.length; k++) {
          if (!pitchClasses.length || folded[k] / pitchClasses[pitchClasses.length - 1] > 1.045) {
            pitchClasses.push(folded[k]);
          }
        }
        // Guarantee at least a lush 5-note cultural scale if a minimalist track had very few notes
        if (pitchClasses.length < 5) {
          for (const ratio of [1.1225, 1.2599, 1.4983, 1.6818]) {
            const nf = tonicMid * ratio;
            if (!pitchClasses.some((p) => Math.abs(p / nf - 1) < 0.045)) pitchClasses.push(nf);
          }
          pitchClasses.sort((a, b) => a - b);
        }
        const scaleSize = pitchClasses.length;
        // Build continuous 3-octave scale ladder (degree 0 = tonicMid)
        const noteAtDeg = (deg) => {
          const oct = Math.floor(deg / scaleSize);
          const idx = ((deg % scaleSize) + scaleSize) % scaleSize;
          let f = pitchClasses[idx] * Math.pow(2, oct);
          while (f < 210) f *= 2;
          while (f > 1120) f *= 0.5;
          return Math.round(f);
        };
        const bassAtDeg = (deg) => {
          const oct = Math.floor(deg / scaleSize);
          const idx = ((deg % scaleSize) + scaleSize) % scaleSize;
          let f = pitchClasses[idx] * Math.pow(2, oct - 1);
          while (f < 78) f *= 2;
          while (f > 215) f *= 0.5;
          return Math.round(f);
        };
        // Scale-degree chord mapping (works cleanly for 5-note pentatonic, 6-note hexatonic, and 7-note heptatonic scales!)
        const chordRootDeg = (roman) => {
          if (scaleSize <= 5) {
            const pMap = { 0: 0, 1: 1, 2: 2, 3: 2, 4: 3, 5: 4, 6: 4 };
            return pMap[roman] ?? 0;
          }
          if (scaleSize === 6) {
            const hMap = { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 5 };
            return hMap[roman] ?? 0;
          }
          return roman % scaleSize;
        };
        const thirdOff = scaleSize <= 5 ? 1 : 2;
        const fifthOff = scaleSize <= 5 ? 3 : 4;

        // Deterministic PRNG seeded by track name so every city gets its own unique, memorable 3-minute symphony!
        let seed = 2166136261;
        for (let k = 0; k < resolvedTrack.length; k++) {
          seed = Math.imul(seed ^ resolvedTrack.charCodeAt(k), 16777619) >>> 0;
        }
        const rand = () => {
          seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
          return seed / 4294967296;
        };

        // Complementary cultural solo/counter-voice palette per track
        const soloPalette = {
          guzheng: ["flute", "epiano", "strings", "marimba"],
          epiano: ["flute", "guitar", "strings", "marimba"],
          accordion: ["flute", "mandolin", "strings", "guitar"],
          guitar: ["flute", "mandolin", "epiano", "strings"],
          oud: ["flute", "strings", "guzheng", "marimba"],
          mandolin: ["accordion", "flute", "guitar", "strings"],
          strings: ["flute", "epiano", "guitar", "marimba"],
          flute: ["epiano", "strings", "guitar", "marimba"],
          synth: ["epiano", "flute", "strings", "marimba"],
          jazz_brass: ["epiano", "flute", "guitar", "strings"],
          square: ["epiano", "flute", "strings", "marimba"]
        };
        const altVoices = soloPalette[baseLeadStyle] || ["flute", "epiano", "strings", "marimba"];

        // Compositional arrays (12 distinct movements × 16 bars = 192 bars = 1,152..1,536 steps = ~3.0-4.1 MINUTES!)
        const leadArr = [];
        const harmArr = [];
        const arpArr = [];
        const bassArr = [];
        const lStyleArr = [];
        const aStyleArr = [];
        const drumArr = [];
        const durMultArr = [];
        const fillArr = [];

        // Helper: Append an Original-Theme Movement (bars of original motif + optional harmony / intro / cadence)
        const appendThemeMovement = (mode) => {
          const bars = 16;
          const totalS = bars * barLen;
          for (let s = 0; s < totalS; s++) {
            const bar = Math.floor(s / barLen);
            const bStep = s % barLen;
            const origI = s % baseLen;
            let lNote = song.lead[origI] || 0;
            let aNote = song.arp ? (song.arp[origI % song.arp.length] || 0) : 0;
            let bNote = song.bass ? (song.bass[origI % song.bass.length] || 0) : 0;
            let hNote = 0;
            let lSty = baseLeadStyle;
            let aSty = baseArpStyle;
            let dScale = 1.0;
            let dMult = 0.94;
            let isFill = bar === bars - 1 && bStep >= barLen - 4;

            if (mode === "opening") {
              // Bars 0-3: Warm atmospheric intro preview (soft arpeggio + bass, gentle flute echo of theme!)
              // Bars 4-11: Full authentic recognizable city theme!
              // Bars 12-15: Graceful harmonic answer preparing for Brand-New Verse B!
              if (bar < 4) {
                lSty = altVoices[0];
                if (bStep % 2 === 1) lNote = 0;
                dScale = bar < 2 ? 0.0 : 0.45;
                dMult = 1.25;
                if (!aNote && bNote > 0) aNote = bNote * 2;
              } else if (bar >= 12) {
                if (lNote > 0 && bStep % 4 === 0) hNote = Math.round(lNote * 0.75);
                dScale = 0.88;
              }
            } else if (mode === "harmonized") {
              // Rich string counter-harmony + sparkling octave lift on second half
              if (lNote > 0 && bStep % 2 === 0) {
                hNote = noteAtDeg(scaleSize + thirdOff);
                // Lock harmony cleanly a 3rd/5th below or above lead note
                const approxDeg = Math.round(Math.log2(Math.max(1, lNote / tonicMid)) * scaleSize);
                hNote = noteAtDeg(approxDeg + (bar >= 8 ? fifthOff : thirdOff));
              }
              if (bar >= 8 && bar < 12) lSty = altVoices[1];
              dScale = 1.02;
            } else if (mode === "climax") {
              // Full dual-voice chorus energy
              if (lNote > 0 && (bStep === 0 || bStep === Math.floor(barLen * 0.5))) {
                const approxDeg = Math.round(Math.log2(Math.max(1, lNote / tonicMid)) * scaleSize);
                hNote = noteAtDeg(approxDeg + fifthOff);
              }
              if (!aNote && lNote > 0 && bStep % 2 === 1) aNote = Math.round(lNote * 0.5);
              dScale = 1.12;
            } else {
              // Finale & warm cadence turnaround back to Movement 0
              if (bar >= 12) {
                if (bar === 15 && bStep >= barLen - 2) {
                  lNote = bStep === barLen - 2 ? noteAtDeg(scaleSize) : 0;
                  bNote = bStep === barLen - 2 ? bassAtDeg(0) : 0;
                }
                dScale = bar >= 14 ? 0.55 : 0.92;
              }
            }
            leadArr.push(lNote);
            harmArr.push(hNote);
            arpArr.push(aNote);
            bassArr.push(bNote);
            lStyleArr.push(lSty);
            aStyleArr.push(aSty);
            drumArr.push(dScale);
            durMultArr.push(dMult);
            fillArr.push(isFill ? 1 : 0);
          }
        };

        // Helper: Compose a 100% BRAND-NEW 16-bar Movement with fresh chord progression, voice-led singing melody,
        // custom rhythmic contour, walking/half-time bass, and bespoke arpeggios!
        const appendComposedMovement = (cfg) => {
          const bars = 16;
          const prog = cfg.chords; // 8-bar progression repeated with a fresh B-ending on bars 8-15!
          // Generate a sticky, repeatable 4-bar rhythmic motif + varied answering 4-bar motif (A-A'-B-C phrase structure!)
          const rPatA = [];
          const rPatB = [];
          for (let k = 0; k < barLen; k++) {
            if (cfg.styleKind === "lyrical") {
              rPatA.push(k === 0 || k === 2 || k === 3 || k === 5 ? 1 : (k === barLen - 1 && rand() < 0.45 ? 1 : 0));
              rPatB.push(k === 0 || k === 1 || k === 4 || k === 6 ? 1 : 0);
            } else if (cfg.styleKind === "dance") {
              rPatA.push(k === 0 || k === 2 || k === 3 || k === 4 || k === 6 ? 1 : (rand() < 0.35 ? 1 : 0));
              rPatB.push(k === 0 || k === 1 || k === 3 || k === 5 || k === 6 ? 1 : 0);
            } else if (cfg.styleKind === "calm") {
              rPatA.push(k === 0 || k === Math.floor(barLen * 0.5) ? 1 : (k === barLen - 2 && rand() < 0.4 ? 1 : 0));
              rPatB.push(k === 0 || k === 3 ? 1 : 0);
            } else if (cfg.styleKind === "solo") {
              rPatA.push(k !== barLen - 1 ? (rand() < 0.78 ? 1 : 0) : 0);
              rPatB.push(k === 0 || k === 2 || k === 4 || k === 5 ? 1 : 0);
            } else {
              // lounge / bridge
              rPatA.push(k === 0 || k === 3 || k === 5 ? 1 : (k === 6 && rand() < 0.5 ? 1 : 0));
              rPatB.push(k === 0 || k === 2 || k === 4 ? 1 : 0);
            }
          }

          // Smooth voice-leading melodic state (moves predominantly stepwise by 1-2 degrees, lands on chord tones on downbeats!)
          const baseReg = cfg.registerShift || 0;
          let curDeg = chordRootDeg(prog[0]) + scaleSize + baseReg;
          // Remember bars 0-3 melodic contour so bars 8-11 echo it like a real catchy chorus/verse!
          const hookDegrees = [];

          for (let bar = 0; bar < bars; bar++) {
            const roman = prog[bar % prog.length];
            const rootD = chordRootDeg(roman);
            const chordTones = [rootD, rootD + thirdOff, rootD + fifthOff, rootD + scaleSize];
            const isPhraseEnd = bar % 4 === 3;
            const isSecondHalf = bar >= 8;
            const rPat = (bar % 4 === 2) ? rPatB : rPatA;

            for (let bStep = 0; bStep < barLen; bStep++) {
              const globalStepInHalf = (bar % 8) * barLen + bStep;
              let lNote = 0;
              let hNote = 0;
              let aNote = 0;
              let bNote = 0;

              // 1. Melody Line with authentic A-B-A'-C songwriting memory + smooth voice leading!
              const leaveBreath = isPhraseEnd && bStep >= barLen - 2;
              if (!leaveBreath && rPat[bStep]) {
                if (bar >= 8 && bar < 12 && hookDegrees[globalStepInHalf] !== undefined) {
                  // Echo first 4 bars' catchy phrase in bars 8-11 with subtle upper lift!
                  curDeg = hookDegrees[globalStepInHalf] + (cfg.echoLift || 0);
                } else {
                  if (bStep === 0 || bStep === Math.floor(barLen * 0.5)) {
                    // Land smoothly on the nearest chord tone!
                    let bestT = curDeg;
                    let bestDist = 99;
                    for (const ct of chordTones) {
                      for (const oct of [0, scaleSize, scaleSize * 2]) {
                        const cand = ct + oct + baseReg;
                        const d = Math.abs(cand - curDeg);
                        if (d < bestDist && cand >= 2 && cand <= scaleSize * 2 + 3) {
                          bestDist = d;
                          bestT = cand;
                        }
                      }
                    }
                    // Gentle directional arch (rise in bars 0-5, resolve down in bars 6-7)
                    const archPush = (bar % 8 < 5) ? 1 : -1;
                    curDeg = bestT + (bestDist === 0 && rand() < 0.5 ? archPush * thirdOff : 0);
                  } else {
                    // Graceful stepwise motion (-2..+2 degrees)
                    const stepChoices = (bar % 8 < 5) ? [-1, 1, 1, 2, -1] : [-2, -1, -1, 1, 0];
                    curDeg += stepChoices[Math.floor(rand() * stepChoices.length)];
                  }
                  curDeg = Math.max(1, Math.min(scaleSize * 2 + 2, curDeg));
                  if (bar < 4) hookDegrees[globalStepInHalf] = curDeg;
                }
                lNote = noteAtDeg(curDeg);

                // Lush harmony pad / counter-voice on downbeats
                if (cfg.hasHarmony && bStep === 0) {
                  hNote = noteAtDeg(rootD + thirdOff + scaleSize);
                } else if (cfg.styleKind === "bridge" && bStep === 0) {
                  hNote = noteAtDeg(rootD + fifthOff + scaleSize);
                }
              } else if (cfg.styleKind === "calm" && bStep === 0) {
                // Soft warm pad chord root on bar start even during rests
                hNote = noteAtDeg(rootD + scaleSize);
              }

              // 2. Arpeggio / Chording Accompaniment (tailored per movement!)
              if (cfg.styleKind === "calm") {
                const arpSeq = [0, thirdOff, fifthOff, scaleSize, fifthOff, thirdOff, scaleSize + thirdOff, fifthOff];
                if (bStep % 2 === 0 || bar >= 8) {
                  aNote = noteAtDeg(rootD + arpSeq[bStep % arpSeq.length]);
                }
              } else if (cfg.styleKind === "dance" || cfg.styleKind === "solo") {
                const arpSeq = [0, fifthOff, thirdOff, scaleSize, 0, thirdOff, fifthOff, thirdOff];
                if (bStep % 2 === 1 || bStep === 0) {
                  aNote = noteAtDeg(rootD + arpSeq[bStep % arpSeq.length]);
                }
              } else {
                const arpSeq = [0, thirdOff, fifthOff, thirdOff, scaleSize, fifthOff, thirdOff, 0];
                if (bStep % 2 === 0) {
                  aNote = noteAtDeg(rootD + arpSeq[bStep % arpSeq.length]);
                }
              }

              // 3. Bassline Pattern (Walking Bass vs Half-Time Sustained Root vs Bouncy Polka/Pop Bass!)
              if (cfg.bassStyle === "halftime") {
                if (bStep === 0) bNote = bassAtDeg(rootD);
                else if (bStep === Math.floor(barLen * 0.5) && isSecondHalf) bNote = bassAtDeg(rootD + fifthOff);
              } else if (cfg.bassStyle === "walking") {
                if (bStep === 0) bNote = bassAtDeg(rootD);
                else if (bStep === 2) bNote = bassAtDeg(rootD + thirdOff);
                else if (bStep === 4) bNote = bassAtDeg(rootD + fifthOff);
                else if (bStep === barLen - 2) bNote = bassAtDeg(rootD + fifthOff - 1);
              } else {
                if (bStep === 0) bNote = bassAtDeg(rootD);
                else if (bStep === Math.floor(barLen * 0.5)) bNote = bassAtDeg(rootD + fifthOff);
                else if (barLen === 8 && bStep === 6) bNote = bassAtDeg(rootD + thirdOff);
              }

              // 4. Dynamic Percussion Shaping (true drumless breathers + crescendo builds!)
              let dScale = cfg.drumScale;
              if (cfg.styleKind === "calm") {
                dScale = bar < 10 ? 0.0 : (bar < 14 ? 0.35 : 0.65);
              } else if (cfg.styleKind === "bridge") {
                dScale = bar < 4 ? 0.48 : (bar < 12 ? 0.85 : 1.08);
              }
              const isFill = (bar === 7 || bar === 15) && bStep >= barLen - 4 && dScale > 0.2;

              leadArr.push(lNote);
              harmArr.push(hNote);
              arpArr.push(aNote);
              bassArr.push(bNote);
              lStyleArr.push(isSecondHalf && cfg.leadStyle2 ? cfg.leadStyle2 : cfg.leadStyle);
              aStyleArr.push(cfg.arpStyle || baseArpStyle);
              drumArr.push(dScale);
              durMultArr.push(cfg.durMult || 1.0);
              fillArr.push(isFill ? 1 : 0);
            }
          }
        };

        // === ASSEMBLE THE 12-MOVEMENT (~3.0-4.1 MINUTE) FULL SYMPHONIC SONG FORM! ===
        // M0: Opening Intro + Original City Theme (16 bars)
        appendThemeMovement("opening");
        // M1: Brand-New Lyrical Verse B1 (I-V-vi-iii-IV-I-ii-V) (16 bars)
        appendComposedMovement({
          styleKind: "lyrical",
          chords: [0, 4, 5, 2, 3, 0, 1, 4],
          leadStyle: altVoices[0],
          leadStyle2: baseLeadStyle,
          arpStyle: baseArpStyle,
          bassStyle: "groove",
          drumScale: 0.84,
          hasHarmony: true,
          durMult: 1.12,
          echoLift: 1
        });
        // M2: Upbeat Syncopated Dance / Counter-Theme C1 (IV-V-iii-vi-ii-V-I-V) (16 bars)
        appendComposedMovement({
          styleKind: "dance",
          chords: [3, 4, 2, 5, 1, 4, 0, 4],
          leadStyle: baseLeadStyle,
          leadStyle2: altVoices[1],
          arpStyle: "marimba",
          bassStyle: "walking",
          drumScale: 1.02,
          hasHarmony: false,
          durMult: 0.86,
          echoLift: 0
        });
        // M3: Harmonized Signature Theme Return A' (16 bars)
        appendThemeMovement("harmonized");
        // M4: Calm Atmospheric Drumless Scenic Interlude D1 (vi-IV-I-V) (16 bars)
        appendComposedMovement({
          styleKind: "calm",
          chords: [5, 3, 0, 4, 5, 3, 1, 4],
          leadStyle: "flute",
          leadStyle2: "epiano",
          arpStyle: "epiano",
          bassStyle: "halftime",
          drumScale: 0.0,
          hasHarmony: true,
          durMult: 1.48,
          echoLift: 0
        });
        // M5: Dramatic Relative-Key Bridge & Build-Up E1 (vi-ii-V-I-IV-ii-V-V) (16 bars)
        appendComposedMovement({
          styleKind: "bridge",
          chords: [5, 1, 4, 0, 3, 1, 4, 4],
          leadStyle: "strings",
          leadStyle2: altVoices[1],
          arpStyle: baseArpStyle,
          bassStyle: "walking",
          drumScale: 0.92,
          hasHarmony: true,
          durMult: 1.15,
          registerShift: 1,
          echoLift: 1
        });
        // M6: Virtuoso Cultural Instrumental Solo Showcase F1 (I-IV-V-I-vi-iii-IV-V) (16 bars)
        appendComposedMovement({
          styleKind: "solo",
          chords: [0, 3, 4, 0, 5, 2, 3, 4],
          leadStyle: baseLeadStyle,
          leadStyle2: altVoices[0],
          arpStyle: baseArpStyle,
          bassStyle: "walking",
          drumScale: 0.96,
          hasHarmony: false,
          durMult: 0.85,
          registerShift: 1,
          echoLift: 0
        });
        // M7: Smooth Night-Boulevard Urban Lounge Groove G1 (ii-V-I-vi-ii-V-iii-vi) (16 bars)
        appendComposedMovement({
          styleKind: "lounge",
          chords: [1, 4, 0, 5, 1, 4, 2, 5],
          leadStyle: "epiano",
          leadStyle2: "marimba",
          arpStyle: "epiano",
          bassStyle: "halftime",
          drumScale: 0.62,
          hasHarmony: true,
          durMult: 1.28,
          registerShift: -1,
          echoLift: 0
        });
        // M8: Grand Chorus Climax Return A2 (16 bars)
        appendThemeMovement("climax");
        // M9: High-Register Soaring Lyrical Reprise B2 (I-iii-IV-V-vi-IV-ii-V) (16 bars)
        appendComposedMovement({
          styleKind: "lyrical",
          chords: [0, 2, 3, 4, 5, 3, 1, 4],
          leadStyle: altVoices[2],
          leadStyle2: altVoices[0],
          arpStyle: baseArpStyle,
          bassStyle: "groove",
          drumScale: 0.90,
          hasHarmony: true,
          durMult: 1.18,
          registerShift: 2,
          echoLift: 1
        });
        // M10: Sunset Acoustic Reflection D2 (IV-I-vi-V-IV-ii-V-I) (16 bars)
        appendComposedMovement({
          styleKind: "calm",
          chords: [3, 0, 5, 4, 3, 1, 4, 0],
          leadStyle: altVoices[1],
          leadStyle2: "flute",
          arpStyle: baseArpStyle,
          bassStyle: "halftime",
          drumScale: 0.0,
          hasHarmony: true,
          durMult: 1.45,
          echoLift: 0
        });
        // M11: Warm Resolution Finale & Turnaround (16 bars)
        appendThemeMovement("finale");

        arr = {
          len: leadArr.length,
          barLen,
          lead: leadArr,
          harm: harmArr,
          arp: arpArr,
          bass: bassArr,
          lStyle: lStyleArr,
          aStyle: aStyleArr,
          drum: drumArr,
          durMult: durMultArr,
          fill: fillArr
        };
        this.composedCache.set(resolvedTrack, arr);
      }

      const gr = song.groove || (song.drums ? "rock" : "none");
      const stepSec = song.tempoMs / 1000;

      this.timer = setInterval(() => {
        if (this.muted || !this.ctx) return;
        const idx = this.stepIndex % arr.len;
        const i = idx % arr.barLen;
        const leadNote = arr.lead[idx];
        const harmNote = arr.harm[idx];
        const arpNote = arr.arp[idx];
        const bassNote = arr.bass[idx];
        const lStyle = arr.lStyle[idx];
        const aStyle = arr.aStyle[idx];
        const drumScale = arr.drum[idx];
        const dMult = arr.durMult[idx];
        const isFill = arr.fill[idx] === 1;

        if (leadNote > 0) {
          const lVol = lStyle === "square" ? 0.027 : lStyle === "accordion" ? 0.035 : 0.044;
          this.playInstrumentNote(leadNote, stepSec * dMult, lStyle, lVol);
        }
        if (harmNote > 0) {
          this.playInstrumentNote(harmNote, stepSec * (dMult * 1.45), "pad", 0.016);
        }
        if (arpNote > 0) {
          this.playInstrumentNote(arpNote, stepSec * 0.88, aStyle, drumScale < 0.1 ? 0.025 : 0.020);
        }
        if (bassNote > 0) {
          this.playTone(bassNote, stepSec * (drumScale < 0.1 ? 1.85 : 0.96), "triangle", 0.042);
        }

        // Genre-Authentic Local Percussion Grooves (with true drumless interludes & cadence fills!)
        if (drumScale > 0.05) {
          if (isFill) {
            const fStep = arr.barLen - i;
            this.playTone(138 - fStep * 11, 0.046, "triangle", 0.033 * drumScale, 52);
            if (i % 2 === 1) this.playNoise(0.032, 0.020 * drumScale, 3600);
          } else if (gr === "pop") {
            if (i === 0 || i === 6) this.playTone(88, 0.06, "sine", 0.048 * drumScale, 38);
            if (i === 4) this.playNoise(0.055, 0.025 * drumScale, 2400);
            if (i % 2 === 0) this.playNoise(0.022, 0.012 * drumScale, 6200);
          } else if (gr === "citypop") {
            if (i === 0 || i === 5) this.playTone(92, 0.055, "sine", 0.050 * drumScale, 40);
            if (i === 4) this.playNoise(0.05, 0.028 * drumScale, 2800);
            this.playNoise(0.018, (i % 2 === 1 ? 0.016 : 0.009) * drumScale, 6800);
          } else if (gr === "kpop" || gr === "house" || gr === "techno") {
            if (i % 4 === 0) this.playTone(98, 0.055, "sine", 0.052 * drumScale, 36);
            if (i === 4) this.playNoise(0.05, 0.027 * drumScale, gr === "techno" ? 3400 : 2500);
            if (i % 4 === 2) this.playNoise(0.026, 0.016 * drumScale, 6500);
          } else if (gr === "waltz") {
            if (i === 0) this.playTone(84, 0.06, "sine", 0.035 * drumScale, 42);
            else if (i === 2 || i === 4) this.playNoise(0.028, 0.013 * drumScale, 4200);
          } else if (gr === "jig") {
            if (i === 0) this.playTone(105, 0.05, "sine", 0.045 * drumScale, 48);
            else if (i === 3) this.playTone(135, 0.04, "triangle", 0.029 * drumScale, 70);
            if (i === 2 || i === 5) this.playNoise(0.024, 0.013 * drumScale, 3800);
          } else if (gr === "flamenco") {
            if (i === 0 || i === 3 || i === 6) this.playNoise(0.025, 0.030 * drumScale, 3100);
            if (i === 0) this.playTone(95, 0.05, "sine", 0.042 * drumScale, 45);
          } else if (gr === "jazz") {
            if (i % 4 === 0) this.playTone(82, 0.05, "sine", 0.033 * drumScale, 42);
            if (i % 4 === 0 || i % 4 === 2 || i % 4 === 3) this.playNoise(0.024, (i % 4 === 2 ? 0.018 : 0.010) * drumScale, 7400);
          } else if (gr === "polka" || gr === "rock") {
            if (i % 4 === 0) this.playTone(95, 0.05, "sine", 0.048 * drumScale, 40);
            else if (i % 4 === 2) this.playNoise(0.045, 0.026 * drumScale, song.sleighBells ? 4800 : 2200);
          } else if (song.sleighBells && i % 4 === 2) {
            this.playNoise(0.035, 0.018 * drumScale, 5600);
          }
        }
        this.stepIndex++;
      }, song.tempoMs);
    }

    // === GTA-CLASS 3D SPATIALIZED AUDIO: CAR DOOR, ENGINE RPM, TIRE DRIFT SCREECH, HYDRANT SPLASH & LOCAL POLICE SIRENS ===
    sfxCarDoor() {
      if (this.muted) return;
      this.playTone(135, 0.09, "triangle", 0.14, 52);
      this.playNoise(0.06, 0.09, 650);
    }

    sfxCarHorn() {
      if (this.muted) return;
      // Crisp European Dual-Tone Automotive Horn (F4 + A4 harmonic chord!)
      this.playTone(415.3, 0.22, "sawtooth", 0.058, 415.3, 0);
      this.playTone(523.25, 0.22, "sawtooth", 0.052, 523.25, 0);
    }

    sfxNitroBoost() {
      if (this.muted) return;
      // Visceral Turbo Spool-Up + Sub-Bass Afterburner Ignition Whoosh!
      this.playTone(95, 0.34, "sawtooth", 0.095, 290, 0);
      this.playTone(420, 0.30, "sine", 0.055, 1180, 0.02);
      this.playNoise(0.32, 0.09, 2400);
    }

    sfxGearShift() {
      if (this.muted) return;
      // Subtle crisp sports exhaust burble / wastegate flutter on upshift!
      this.playTone(110, 0.07, "triangle", 0.05, 62, 0);
      this.playNoise(0.055, 0.04, 1600);
    }

    sfxWaterSplash() {
      if (this.muted) return;
      this.playNoise(0.35, 0.14, 1800);
      this.playTone(420, 0.22, "sine", 0.05, 880);
    }

    sfxPoliceSiren(style = "eu") {
      if (this.muted) return;
      if (style === "us") {
        this.playTone(620, 0.34, "sawtooth", 0.055, 1180);
        setTimeout(() => this.playTone(1180, 0.34, "sawtooth", 0.05, 620), 340);
      } else if (style === "jp") {
        this.playTone(770, 0.36, "triangle", 0.06, 960);
        setTimeout(() => this.playTone(960, 0.36, "triangle", 0.055, 770), 360);
      } else {
        // Authentic European / Swiss Two-Tone Martinshorn (Hi-Lo!)
        this.playTone(660, 0.28, "triangle", 0.065, 660);
        setTimeout(() => this.playTone(494, 0.28, "triangle", 0.065, 494), 300);
      }
    }

    tickPoliceSiren(style = "eu", dist = 400) {
      if (this.muted) return;
      const now = performance.now();
      if (now - (this._lastSirenMs || 0) < 920) return;
      this._lastSirenMs = now;
      const atten = Math.max(0.18, Math.min(1.0, 1.0 - dist / 1700));
      const vol = 0.048 * atten;
      if (style === "us") {
        this.playTone(640, 0.42, "sawtooth", vol, 1120);
      } else if (style === "jp") {
        this.playTone(770, 0.40, "triangle", vol, 950);
      } else {
        const hi = Math.floor(now / 920) % 2 === 0;
        this.playTone(hi ? 660 : 494, 0.38, "triangle", vol * 1.15, hi ? 660 : 494);
      }
    }

    tickEngineAndDrift(speedFrac = 0, isDrifting = false, isBoosting = false, gearNum = 1) {
      if (this.muted) return;
      const now = performance.now();
      const sf = Math.max(0, Math.min(1.6, speedFrac || 0));
      if (sf > 0.05 && now - (this._lastEngMs || 0) >= (isBoosting ? 92 : 120)) {
        this._lastEngMs = now;
        const g = Math.max(1, Math.min(6, gearNum || 1));
        const gearBand = Math.min(1, ((sf * 1.15) - (g - 1) * 0.16) / 0.28);
        const rpmFreq = 56 + gearBand * 98 + sf * 52 + (isBoosting ? 38 : 0);
        this.playTone(rpmFreq, 0.11, "sawtooth", 0.020 + Math.min(0.032, sf * 0.022), rpmFreq * (isBoosting ? 1.12 : 1.05));
        if (isBoosting) {
          // Audible turbocharger whine + exhaust roar during Nitro Boost!
          this.playTone(620 + sf * 380, 0.10, "sine", 0.024, 720 + sf * 420);
          this.playNoise(0.09, 0.032, 2600);
        }
      }
      if (isDrifting && now - (this._lastDriftMs || 0) >= 95) {
        this._lastDriftMs = now;
        this.playNoise(0.11, 0.06, 3600);
        this.playTone(1180, 0.09, "triangle", 0.024, 880);
      }
    }

    // === CONTINUOUS AUTHENTIC RAILWAY RUNNING SOUNDSCAPE (BOGIE CLACK-CLACK, TRACTION INVERTER, RAILBED RUMBLE & BRAKE SQUEAL) ===
    tickTrainRunning(speedFrac = 0, profile = "rail", opts = {}) {
      if (this.muted) return;
      const sf = Math.max(0, Math.min(1.4, speedFrac || 0));
      if (sf < 0.04) return;
      const now = performance.now();
      const prof = String(profile || "rail");
      const isMaglev = prof === "maglev";
      const isHsr = prof === "hsr";
      const isTram = prof === "tram";
      const isUnderground = Boolean(opts.isUnderground);
      const isAccel = Boolean(opts.isAccelerating);
      const isBraking = Boolean(opts.isBraking);
      const masterScale = opts.quietCruise ? 0.62 : 1.0;

      // 1. Continuous steel-wheel-on-railbed rolling rumble + electric traction inverter hum (~115ms overlapping bed)
      if (now - (this._lastTrainBedMs || 0) >= 115) {
        this._lastTrainBedMs = now;
        const rumbleCutoff = isMaglev
          ? 340 + sf * 520
          : isUnderground
          ? 240 + sf * 380
          : isHsr
          ? 420 + sf * 740
          : isTram
          ? 360 + sf * 440
          : 280 + sf * 500;
        const rumbleVol = (isMaglev ? 0.022 : isUnderground ? 0.056 : isHsr ? 0.038 : isTram ? 0.028 : 0.044) * Math.min(1.15, 0.32 + sf * 0.75) * masterScale;
        this.playNoise(0.155, rumbleVol, rumbleCutoff, 0);

        // Iconic electric IGBT traction motor hum (Swiss SBB / Shinkansen / ICE / Metro / Maglev harmonic pitch!)
        const baseMotorHz = isMaglev
          ? 148 + sf * 260
          : isHsr
          ? 135 + sf * 245
          : isTram
          ? 175 + sf * 190
          : 108 + sf * 195;
        const motorVol = (isAccel ? 0.026 : isBraking ? 0.022 : 0.015) * Math.min(1.1, 0.35 + sf * 0.65) * masterScale;
        const pitchEnd = isAccel ? baseMotorHz * 1.04 : isBraking ? baseMotorHz * 0.94 : baseMotorHz;
        this.playTone(baseMotorHz, 0.145, isMaglev ? "sine" : "triangle", motorVol, pitchEnd, 0);
        if (isMaglev || isHsr || isAccel) {
          this.playTone(baseMotorHz * 1.5, 0.135, "sine", motorVol * 0.45, pitchEnd * 1.5, 0);
        }
      }

      // 2. Rhythmic rail-joint bogie "clack-clack ... clack-clack" (front axle + rear axle of the bogie!)
      // Skipped for Maglev (contactless levitation!), softer & longer-welded on HSR, punchy & unmistakable on SBB/Rail/Metro/Tram!
      if (!isMaglev) {
        const clackIntervalMs = isHsr
          ? Math.max(255, 620 - sf * 310)
          : isTram
          ? Math.max(300, 740 - sf * 370)
          : Math.max(235, 720 - sf * 410);
        if (now - (this._lastTrainClackMs || 0) >= clackIntervalMs) {
          this._lastTrainClackMs = now;
          const axleDelaySec = Math.max(0.068, Math.min(0.135, 0.128 - sf * 0.048));
          const clackVol = (isHsr ? 0.036 : isTram ? 0.044 : 0.064) * Math.min(1.15, 0.38 + sf * 0.68) * masterScale;
          const clickCut = isTram ? 1350 : isHsr ? 1150 : 940;
          const thudHz = isTram ? 128 : isUnderground ? 76 : 92;
          // First axle impact ("ba-")
          this.playNoise(0.032, clackVol, clickCut, 0);
          this.playTone(thudHz, 0.048, "triangle", clackVol * 0.85, thudHz * 0.52, 0);
          // Second bogie axle impact ("-dum!")
          this.playNoise(0.036, clackVol * 0.92, clickCut * 1.12, axleDelaySec);
          this.playTone(thudHz * 1.08, 0.052, "triangle", clackVol * 0.78, thudHz * 0.56, axleDelaySec);
        }
      }

      // 3. Soft metallic station braking flange whisper + regenerative brake hiss when slowing down!
      if (isBraking && sf > 0.08 && now - (this._lastTrainBrakeMs || 0) >= 165) {
        this._lastTrainBrakeMs = now;
        const brkVol = Math.min(0.032, 0.012 + sf * 0.020) * masterScale;
        this.playTone(1720 + sf * 420, 0.15, "sine", brkVol * 0.48, 1380 + sf * 280, 0);
        this.playNoise(0.14, brkVol * 0.95, 2900, 0);
      }
    }

    // === COUNTER-STRIKE TACTICAL FIREARM & BALLISTICS WEB-AUDIO SUITE ===
    sfxGunshot(weaponId = "ak47") {
      if (this.muted) return;
      const w = String(weaponId || "ak47");
      if (w === "awp") {
        // Thunderous iconic AWP Magnum Boom + supersonic crack + crisp bolt-action cycle!
        this.playNoise(0.24, 0.24, 1650, 0);
        this.playTone(115, 0.22, "sawtooth", 0.20, 32, 0);
        this.playTone(62, 0.30, "triangle", 0.22, 24, 0.01);
        this.playNoise(0.18, 0.11, 4200, 0.02);
        // Bolt rack clack-clack after shot
        this.playTone(980, 0.045, "square", 0.045, 720, 0.42);
        this.playTone(1240, 0.055, "square", 0.05, 860, 0.56);
      } else if (w === "deagle") {
        // Heavy .50 AE Desert Eagle hand-cannon punch + bright metallic ring
        this.playNoise(0.16, 0.21, 2100, 0);
        this.playTone(145, 0.16, "sawtooth", 0.18, 42, 0);
        this.playTone(540, 0.09, "triangle", 0.08, 180, 0.01);
      } else if (w === "ak47") {
        // Unmistakable deep AK-47 Kalashnikov bark + crisp bolt slam!
        this.playNoise(0.11, 0.17, 1950, 0);
        this.playTone(165, 0.10, "sawtooth", 0.14, 52, 0);
        this.playTone(420, 0.05, "square", 0.06, 130, 0.005);
      } else if (w === "m4a1s" || w === "mp5") {
        // Crisp suppressed tactical *thwip-crack* (CS M4A1-S / MP5-SD signature!)
        this.playNoise(0.065, 0.095, 3400, 0);
        this.playTone(320, 0.055, "triangle", 0.085, 110, 0);
        this.playTone(1480, 0.035, "sine", 0.04, 620, 0);
      } else {
        // Glock-18 snappy 9mm tactical pop
        this.playNoise(0.08, 0.13, 2700, 0);
        this.playTone(220, 0.075, "triangle", 0.11, 78, 0);
      }
    }

    sfxGunReload(phase = "start") {
      if (this.muted) return;
      if (phase === "start") {
        this.playTone(620, 0.05, "square", 0.055, 380, 0);
        this.playNoise(0.04, 0.04, 2400, 0.02);
      } else {
        // Crisp mag lock + bolt/slide rack!
        this.playTone(480, 0.045, "square", 0.06, 860, 0);
        this.playTone(1120, 0.055, "triangle", 0.065, 1480, 0.11);
        this.playNoise(0.05, 0.05, 3200, 0.10);
      }
    }

    sfxEmptyClick() {
      if (this.muted) return;
      this.playTone(1450, 0.025, "square", 0.05, 920, 0);
    }

    sfxHeadshotDink() {
      if (this.muted) return;
      // Iconic metallic Counter-Strike helmet DINK!
      this.playTone(2480, 0.075, "sine", 0.11, 1860, 0);
      this.playTone(3720, 0.06, "triangle", 0.085, 2940, 0.008);
      this.playNoise(0.05, 0.08, 4800, 0);
    }

    sfxScopeZoom() {
      if (this.muted) return;
      this.playTone(1280, 0.03, "sine", 0.055, 1680, 0);
    }

    sfxGrenadeExplode() {
      if (this.muted) return;
      this.playTone(84, 0.42, "sawtooth", 0.24, 22, 0);
      this.playNoise(0.45, 0.24, 900, 0);
      this.playNoise(0.28, 0.14, 3400, 0.04);
    }

    sfxConfirm() {
      if (this.muted) return;
      this.playTone(660, 0.06, "triangle", 0.09, 880, 0);
      this.playTone(990, 0.08, "triangle", 0.09, 1320, 0.045);
    }

    sfxHelicopter() {
      if (this.muted) return;
      for (let i = 0; i < 4; i++) {
        this.playNoise(0.055, 0.075, 420, i * 0.08);
      }
    }

    sfxWind() {
      if (this.muted) return;
      this.playNoise(0.26, 0.07, 1100, 0);
    }
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.audio = new ChiptuneAudio();
  window.ZCR.getMusicTrackForZone = (z) => window.ZCR.audio.getMusicTrackForZone(z);
})();
