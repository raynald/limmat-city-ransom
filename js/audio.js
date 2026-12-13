// Chiptune Synthesizer & Sound Effects for Swiss City Ransom HD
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
        4: "am Flughafen Zürich",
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

    speakZoneArrival(zone) {
      if (!zone) return;
      const prof = this.getCityVoiceProfile(zone.city, zone);
      this.speakText(prof.arrivalVoice, prof.lang, prof.fallback, 1.02, 1.0);
    }

    speakShopWelcome(shop, zone) {
      if (!shop) return;
      const prof = this.getCityVoiceProfile(zone ? zone.city : "ZÜRICH", zone);
      const swRegion = this.getCantonVoiceRegion(zone);
      // Shared Swiss shops (Canton Guildhall, Watch Boutique, Forest Lodge) adapt to the canton's authentic language!
      if (swRegion && (shop.id === "canton_hall" || shop.id === "swiss_forest_lodge" || shop.id === "swiss_watch_boutique")) {
        let localizedLine = shop.voiceGreeting || prof.arrivalVoice;
        if (swRegion === "fr_ch" || swRegion === "fr_ch_bilingual") {
          localizedLine =
            shop.id === "swiss_watch_boutique"
              ? "Bonjour et bienvenue dans notre manufacture horlogère suisse!"
              : shop.id === "swiss_forest_lodge"
              ? "Bonjour! Bienvenue à la cabane forestière du Jura!"
              : "Bonjour et bienvenue à l'Hôtel de Ville cantonal!";
        } else if (swRegion === "it_ch") {
          localizedLine =
            shop.id === "swiss_watch_boutique"
              ? "Buongiorno! Benvenuti nella nostra manifattura di orologi svizzeri!"
              : "Buongiorno e benvenuti al Municipio cantonale del Ticino!";
        } else if (swRegion === "rm_de_ch") {
          localizedLine = "Allegra und Grüezi! Willkommen im Bündner Rathaus!";
        } else if (swRegion === "de_ch_bs") {
          localizedLine = "Sali zämme! Willkommen im Basler Zunfthaus!";
        } else if (swRegion === "de_ch_east") {
          localizedLine = "Hoi zäme! Willkommen im Kantons-Rathaus!";
        }
        this.speakText(localizedLine, prof.lang, prof.fallback, 1.02, 1.03);
        return;
      }
      if (shop.id === "world_metro_bistro") {
        this.speakText(prof.arrivalVoice, prof.lang, prof.fallback, 1.02, 1.03);
        return;
      }
      const line = shop.voiceGreeting || prof.arrivalVoice;
      const lang = shop.voiceLang || prof.lang;
      this.speakText(line, lang, prof.fallback, 1.02, 1.03);
    }

    speakEnemyKO(zone) {
      if (!zone) return;
      const now = Date.now();
      if (this._lastKOVoiceAt && now - this._lastKOVoiceAt < 5500) return;
      this._lastKOVoiceAt = now;
      const prof = this.getCityVoiceProfile(zone.city, zone);
      this.speakText(prof.koVoice, prof.lang, prof.fallback, 1.08, 0.92);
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

    sfxJetTakeoff() {
      // Commercial jet turbine roar + cabin chime!
      this.playTone(659.25, 0.18, "sine", 0.08);
      this.playTone(523.25, 0.24, "sine", 0.08, null, 0.18);
      this.playNoise(0.45, 0.12, 950, 0.1);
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
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this.currentTrack = null;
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
      this.stepIndex = 0;

      const tracks = {
        street: {
          tempoMs: 135,
          lead: [
            330, 0, 392, 440, 0, 440, 392, 330,
            294, 0, 330, 392, 0, 330, 294, 247,
            330, 0, 392, 440, 523, 0, 494, 440,
            392, 0, 330, 294, 330, 0, 0, 0
          ],
          bass: [
            110, 110, 165, 110, 110, 110, 165, 147,
            98, 98, 147, 98, 98, 123, 147, 123,
            110, 110, 165, 110, 131, 131, 196, 131,
            98, 98, 147, 98, 110, 0, 110, 0
          ],
          drums: true
        },
        alps: {
          tempoMs: 120,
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

      const song = tracks[resolvedTrack];
      if (!song) return;

      this.timer = setInterval(() => {
        if (this.muted || !this.ctx) return;
        const i = this.stepIndex % song.lead.length;
        const leadNote = song.lead[i];
        const bassNote = song.bass[i];

        if (leadNote > 0) {
          const isSoft = resolvedTrack === "shop" || resolvedTrack === "holiday_shop" || resolvedTrack === "transit";
          this.playTone(
            leadNote,
            (song.tempoMs / 1000) * 0.85,
            isSoft || resolvedTrack === "holiday_street" ? "triangle" : "square",
            isSoft ? 0.048 : resolvedTrack === "holiday_street" ? 0.044 : 0.03
          );
        }
        if (bassNote > 0) {
          this.playTone(bassNote, (song.tempoMs / 1000) * 0.9, "triangle", 0.045);
        }
        if (song.drums) {
          if (i % 4 === 0) this.playTone(95, 0.05, "sine", 0.055, 40);
          else if (i % 4 === 2) this.playNoise(0.045, 0.032, song.sleighBells ? 4800 : 2200);
        } else if (song.sleighBells && i % 4 === 2) {
          this.playNoise(0.035, 0.02, 5600);
        }
        this.stepIndex++;
      }, song.tempoMs);
    }
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.audio = new ChiptuneAudio();
})();
