// Trilingual (English / 中文 / Deutsch) Campaign: Zürich Foxtrail + Hallenbad Oerlikon + Interlaken + Munich / London / Canada / Silicon Valley / Seoul / Singapore
(function () {
  "use strict";

  function L(obj) {
    return window.ZCR && window.ZCR.locText ? window.ZCR.locText(obj) : (obj && obj.en ? obj.en : String(obj || ""));
  }

  const MISSIONS = [
    {
      chapter: 1,
      codeName: {
        en: "🦊 FOXTRAIL: TRAIL ZÜRI-FUCHS",
        zh: "🦊 苏黎世狐狸踪迹 (FOXTRAIL)",
        de: "🦊 FOXTRAIL: SPUR ZÜRI-FUCHS"
      },
      title: {
        en: "1. ZÜRICH FOXTRAIL: STADELHOFEN -> ZOO -> UETLIBERG",
        zh: "1. 苏黎世寻踪：施塔德尔霍芬 -> 动物园 -> 玉特利山",
        de: "1. ZÜRICH FOXTRAIL: STADELHOFEN -> ZOO -> UETLIBERG"
      },
      giver: {
        en: "AMBASSADOR KELLER (AT BAHNHOFSTRASSE)",
        zh: "凯勒大使（苏黎世班霍夫大街）",
        de: "BOTSCHAFTER KELLER (BAHNHOFSTRASSE)"
      },
      ambassadorStatus: {
        en: "BRIEFING ON BAHNHOFSTRASSE",
        zh: "苏黎世班霍夫大街发布任务",
        de: "BRIEFING AN DER BAHNHOFSTRASSE"
      },
      lines: {
        en: [
          "Welcome to BAHNHOFSTRASSE! Explore Grossmünster, Opernhaus, Landesmuseum,",
          "ETH Hönggerberg & USZ Irchel, and solve our 3-stop ZÜRICH FOXTRAIL (+CHF 360!):",
          "• POST 1: Walk right past GROSSMÜNSTER or ride Tram 11 to STADELHOFEN [E]!",
          "• POST 2: Ride VBZ TRAM 6 up Zürichberg to ZOO ZÜRICH & check the 🦊 Periscope!",
          "• POST 3: From Zürich HB (next to LANDESMUSEUM), ride SZU S10 to UETLIBERG!"
        ],
        zh: [
          "欢迎来到苏黎世【班霍夫大街】！畅游大教堂(Grossmünster)、歌剧院、国家博物馆、",
          "ETH 洪格山与 USZ 伊尔歇尔校区，完成三站 🦊 狐狸踪迹解谜（共奖 CHF 360！）：",
          "• 第1站：向右途经【苏黎世大教堂】步行或乘电车前往【施塔德尔霍芬站】[E]！",
          "• 第2站：乘 6路电车上山前往【苏黎世动物园】查看企鹅潜望镜 [E]！",
          "• 第3站：从瑞士国家博物馆旁的 HB 乘 SZU S10 登顶【玉特利山 871m】！"
        ],
        de: [
          "Willkommen an der BAHNHOFSTRASSE! Entdecke Grossmünster, Opernhaus,",
          "Landesmuseum, ETH Hönggerberg & USZ Irchel + den ZÜRICH FOXTRAIL (+CHF 360!):",
          "• POSTEN 1: Rechts via GROSSMÜNSTER gehen oder Tram 11 nach STADELHOFEN [E]!",
          "• POSTEN 2: Mit VBZ TRAM 6 hoch zum ZOO ZÜRICH & das 🦊 Periskop prüfen!",
          "• POSTEN 3: Ab Zürich HB (beim LANDESMUSEUM) mit SZU S10 auf den UETLIBERG!"
        ]
      },
      hudHint: (st) => {
        if (st.foxStep === 0) {
          return L(
            st.zoneIndex === 28
              ? {
                  en: "🦊 FOXTRAIL 1/3: Walk right to the orange 🦊 FOXTRAIL POST at Stadelhofen & press [E]!",
                  zh: "🦊 寻踪 1/3：向右走到施塔德尔霍芬站的橙色狐狸线索桩按 [E]！",
                  de: "🦊 FOXTRAIL 1/3: Rechts zum orangen 🦊 Posten in Stadelhofen gehen & [E] drücken!"
                }
              : {
                  en: "🦊 FOXTRAIL 1/3: Enter Paradeplatz / HB Station [E] & ride Tram 11 or S16 to STADELHOFEN!",
                  zh: "🦊 寻踪 1/3：走到车站按 [E] 进站，乘 S16 或 11路电车前往【施塔德尔霍芬 STADELHOFEN】！",
                  de: "🦊 FOXTRAIL 1/3: Haltestelle betreten [E] & mit S16 oder Tram 11 nach STADELHOFEN fahren!"
                }
          );
        }
        if (st.foxStep === 1) {
          return L(
            st.zoneIndex === 29
              ? {
                  en: "🦊 FOXTRAIL 2/3: Walk right to the 🦊 PENGUIN PERISCOPE at Zoo Zürich & press [E]!",
                  zh: "🦊 寻踪 2/3：向右走到苏黎世动物园的狐狸企鹅潜望镜按 [E]！",
                  de: "🦊 FOXTRAIL 2/3: Rechts zum 🦊 Pinguin-Periskop im Zoo Zürich gehen & [E] drücken!"
                }
              : {
                  en: "🦊 FOXTRAIL 2/3: Enter a Tram Stop [E] & ride VBZ TRAM 6 up to ZOO ZÜRICH!",
                  zh: "🦊 寻踪 2/3：走到电车站按 [E] 进站，乘 VBZ 6路电车前往【苏黎世动物园 ZOO ZÜRICH】！",
                  de: "🦊 FOXTRAIL 2/3: Tramhaltestelle betreten [E] & mit VBZ TRAM 6 zum ZOO ZÜRICH fahren!"
                }
          );
        }
        return L(
          st.zoneIndex === 30
            ? {
                en: "🦊 FOXTRAIL 3/3: Inspect the 🦊 SUMMIT TELESCOPE on Uetliberg [E] for the Keycard (or fly 🚁 Rega down)!",
                zh: "🦊 寻踪 3/3：调查玉特利山顶的狐狸望远镜 [E] 获取门禁卡（下山可乘 S10 或 🚁 Rega 直升机）！",
                de: "🦊 FOXTRAIL 3/3: Am Uetliberg das 🦊 Gipfel-Teleskop prüfen [E] (Rückflug auch per 🚁 Rega)!"
              }
            : {
                en: "🦊 FOXTRAIL 3/3: Enter ZÜRICH HB Station [E] & ride SZU S10 to UETLIBERG (871m)!",
                zh: "🦊 寻踪 3/3：前往苏黎世 HB 进站 [E]，乘 SZU S10 登顶【玉特利山 UETLIBERG】！",
                de: "🦊 FOXTRAIL 3/3: ZÜRICH HB betreten [E] & mit SZU S10 auf den UETLIBERG (871m) fahren!"
              }
        );
      }
    },
    {
      chapter: 2,
      codeName: {
        en: "OPERATION SCHWIIZERDÜTSCH, HEIDI & JUNGFRAU",
        zh: "瑞士德语、海蒂阿尔卑斯牧场与少女峰行动",
        de: "OPERATION SCHWIIZERDÜTSCH, HEIDI & JUNGFRAU"
      },
      title: {
        en: "2. HALLENBAD OERLIKON -> HEIDI IN MAIENFELD -> INTERLAKEN!",
        zh: "2. 奥尔利孔泳池（学瑞士德语）-> 迈恩费尔德找海蒂 -> 因特拉肯！",
        de: "2. HALLENBAD OERLIKON -> HEIDI IN MAIENFELD -> INTERLAKEN!"
      },
      giver: {
        en: "AMBASSADOR KELLER & HEIDI (MAIENFELD)",
        zh: "凯勒大使 & 阿尔卑斯少女海蒂",
        de: "BOTSCHAFTER KELLER & HEIDI (MAIENFELD)"
      },
      ambassadorStatus: {
        en: "ACTIVE AT ZÜRICH HB & HEIDIDORF",
        zh: "坐镇苏黎世 HB · 联动海蒂牧场",
        de: "AKTIV AM ZÜRICH HB & HEIDIDORF"
      },
      lines: {
        en: [
          "To unlock our Alpine informant network across Graubünden & Interlaken:",
          "1) Enter a Station / Helipad [E] -> HALLENBAD OERLIKON & take Bademeister",
          "   Beat's ★ LEARN SWISS ('Schwiizerdütsch') & 50m Olympic Swim Course!",
          "2) Ride SBB IC3 [E] (via Chur / Maienfeld) to HEIDIDORF MAIENFELD & meet",
          "   ★ HEIDI [E] at Alm-Öhi's Alpine Hut (+CHF 480 + Edelweiss Pass Map) -> INTERLAKEN!"
        ],
        zh: [
          "要打通格劳宾登与伯尔尼高地的阿尔卑斯情报网：",
          "1) 走到车站或 🚁 Rega 停机坪按 [E] 前往【奥尔利孔泳池 HALLENBAD OERLIKON】，",
          "   进馆学习救生员 Beat 的 ★ 瑞士德语与50米奥运泳池课程！",
          "2) 在火车站按 [E] 乘 SBB IC3 前往【海蒂村 HEIDIDORF MAIENFELD】与少女 ★ 海蒂 (HEIDI)",
          "   对话 [E] 或进爷爷木屋获取雪绒花密图 (+CHF 480)，再赴【因特拉肯】少女峰木屋！"
        ],
        de: [
          "Für unser Alpen-Netzwerk in Graubünden & im Berner Oberland:",
          "1) Station / 🚁 Rega betreten [E] -> HALLENBAD OERLIKON & absolviere",
          "   bei Bademeister Beat den ★ SCHWIIZERDÜTSCH & 50m-Schwimmkurs!",
          "2) Per SBB IC3 [E] ins HEIDIDORF MAIENFELD reisen & ★ HEIDI [E] bei",
          "   Alpöhis Hütte treffen (+CHF 480 + Edelweiss-Karte) -> weiter nach INTERLAKEN!"
        ]
      },
      hudHint: (st) => {
        if (!st.learnedSwiss) {
          return L(
            st.zoneIndex === 33
              ? {
                  en: "MISSION 2A: Enter HALLENBAD OERLIKON [E] & take ★ Learn Swiss & 50m Swim!",
                  zh: "任务 2A：按 [E] 进入奥尔利孔泳池馆，购买 ★ 学习瑞士德语与游泳课！",
                  de: "MISSION 2A: Im HALLENBAD OERLIKON [E] den ★ Schwiizerdütsch-Kurs besuchen!"
                }
              : {
                  en: "MISSION 2A: Enter a Station / 🚁 Rega Helipad [E] & travel to HALLENBAD OERLIKON!",
                  zh: "任务 2A：走到车站或 🚁 Rega 停机坪按 [E]，前往【奥尔利孔泳池 HALLENBAD OERLIKON】！",
                  de: "MISSION 2A: Station / 🚁 Rega betreten [E] & zum HALLENBAD OERLIKON reisen!"
                }
          );
        }
        if (!st.heidiDone) {
          return L(
            st.zoneIndex === 70
              ? {
                  en: "🌼 MISSION 2B: Speak to HEIDI [E] or enter ALM-ÖHI'S ALPINE HUT [E] for the Edelweiss Map!",
                  zh: "🌼 任务 2B：在海蒂村走到【海蒂 HEIDI】身旁按 [E] 或进爷爷木屋领取雪绒花密图！",
                  de: "🌼 MISSION 2B: Sprich mit HEIDI [E] oder betritt ALPÖHIS HÜTTE [E] im Heididorf!"
                }
              : {
                  en: "🌼 MISSION 2B: Enter SBB Hub [E] (FORESTS / AIR BASE / HEIDI tab) -> HEIDIDORF MAIENFELD to meet HEIDI!",
                  zh: "🌼 任务 2B：进入 SBB 火车站 [E]（森林/空军基地/海蒂分页）前往【海蒂村 MAIENFELD】寻找海蒂！",
                  de: "🌼 MISSION 2B: SBB-Bahnhof [E] -> HEIDIDORF MAIENFELD reisen & HEIDI treffen!"
                }
          );
        }
        return L(
          st.zoneIndex === 34
            ? {
                en: "MISSION 2C: Enter CHALET JUNGFRAU [E] in Interlaken & give your Swiss password!",
                zh: "任务 2C：按 [E] 进入因特拉肯少女峰木屋，用瑞士德语暗号接头！",
                de: "MISSION 2C: Im CHALET JUNGFRAU [E] in Interlaken das Codewort nennen!"
              }
            : {
                en: "MISSION 2C: Enter an SBB Hub Station [E] & ride SBB IC61 to INTERLAKEN OST!",
                zh: "任务 2C：进入 SBB 火车站 [E]，乘 SBB IC61 前往【因特拉肯东站 INTERLAKEN OST】！",
                de: "MISSION 2C: SBB-Bahnhof betreten [E] & mit SBB IC61 nach INTERLAKEN OST fahren!"
              }
        );
      }
    },
    {
      chapter: 3,
      codeName: {
        en: "🎾 OPERATION FEDERER & PRIME TOWER",
        zh: "🎾 费德勒传奇与摩天楼行动",
        de: "🎾 OPERATION FEDERER & PRIME TOWER"
      },
      title: {
        en: "3. ROGER FEDERER IN BASEL -> STORM PRIME TOWER (35TH FL.)!",
        zh: "3. 巴塞尔会见网球天王费德勒 -> 激战苏黎世第一高楼 35楼！",
        de: "3. ROGER FEDERER IN BASEL -> PRIME TOWER (35. OG) STÜRMEN!"
      },
      giver: {
        en: "ROGER FEDERER (BASEL) & AMBASSADOR KELLER",
        zh: "网球传奇罗杰·费德勒（巴塞尔）& 凯勒大使",
        de: "ROGER FEDERER (BASEL) & BOTSCHAFTER KELLER"
      },
      ambassadorStatus: {
        en: "ACTIVE IN BASEL & ZÜRICH",
        zh: "联动巴塞尔主场与苏黎世指挥部",
        de: "AKTIV IN BASEL & ZÜRICH"
      },
      lines: {
        en: [
          "1) Ride SBB IC3 [E] (BS/BL/JU/NE tab) to BASEL SBB & speak to Swiss tennis",
          "   legend ★ ROGER FEDERER [E] (+CHF 520, +1 LV & FREE ⌚ Champion Watch +20% SPD)!",
          "2) Travel [E] to PRIME TOWER (FL.1) & clear Floor 1 & Floor 18 to unlock the Lifts!",
          "3) Ride the Glass Elevator to FLOOR 35 and order the ★ SKY LUNCH at",
          "   CLOUDS TOP-FLOOR CAFÉ to uncover Big Ueli's Munich & London trail!"
        ],
        zh: [
          "1) 进入 SBB 火车站 [E]（BS/BL/JU/NE 分页）前往故乡【巴塞尔 BASEL SBB】，与瑞士网球传奇",
          "   ★ 罗杰·费德勒 (ROGER FEDERER) 对话 [E]（奖 CHF 520、+1级、免费赠 ⌚ 冠军瑞士名表 +20%移速）！",
          "2) 乘火车/直升机前往苏黎世摩天大楼【PRIME TOWER】，击败 1楼与18楼守卫解锁电梯！",
          "3) 乘观景电梯直达 35楼顶层，进入 CLOUDS 云端餐厅享用 ★ 顶层景观午餐，",
          "   获取大头目 Big Ueli 在慕尼黑与伦敦的欧洲密电！"
        ],
        de: [
          "1) Per SBB IC3 [E] (BS/BL/JU/NE) nach BASEL SBB fahren & Tennis-Legende",
          "   ★ ROGER FEDERER [E] treffen (+CHF 520, +1 LV & GRATIS ⌚ Champion-Uhr +20% Tempo)!",
          "2) Weiter zum PRIME TOWER (1. OG) & alle Wachen im 1. & 18. OG besiegen!",
          "3) Mit dem Glaslift ins 35. OG fahren und im CLOUDS CAFÉ den ★ SKY LUNCH",
          "   bestellen, um Big Uelis Spur nach München & London aufzudecken!"
        ]
      },
      hudHint: (st) => {
        if (st.zoneIndex === 18) {
          return L({
            en: "MISSION 3B: Clear Floor 1 guards, then press [E] at the ELEVATOR -> Floor 18!",
            zh: "任务 3B：击败 1楼全部守卫，在高速电梯门前按 [E] 升至 18楼！",
            de: "MISSION 3B: Wachen im 1. OG besiegen, dann am LIFT [E] -> 18. OG!"
          });
        }
        if (st.zoneIndex === 19) {
          return L({
            en: "MISSION 3B: Clear Floor 18 guards, then press [E] at the ELEVATOR -> Floor 35!",
            zh: "任务 3B：击败 18楼全部守卫，在电梯门前按 [E] 升至 35楼顶层！",
            de: "MISSION 3B: Wachen im 18. OG besiegen, dann am LIFT [E] -> 35. OG!"
          });
        }
        if (st.zoneIndex === 20) {
          return L({
            en: "MISSION 3B: Enter CLOUDS 35TH FLOOR CAFÉ [E] & order the ★ Sky Lunch!",
            zh: "任务 3B：按 [E] 进入 35楼 CLOUDS 云端餐厅，点选 ★ 顶层景观午餐！",
            de: "MISSION 3B: Im CLOUDS CAFÉ (35. OG) [E] den ★ Sky Lunch bestellen!"
          });
        }
        if (!st.federerDone) {
          return L(
            st.zoneIndex === 10
              ? {
                  en: "🎾 MISSION 3A: Speak to ROGER FEDERER [E] in Basel for his Grand Slam Blessing & ⌚ Swiss Watch!",
                  zh: "🎾 任务 3A：在巴塞尔走到【罗杰·费德勒 ROGER FEDERER】身旁按 [E] 领取祝福与冠军瑞士表！",
                  de: "🎾 MISSION 3A: Sprich mit ROGER FEDERER [E] in Basel für Champion-Segen & ⌚ Schweizer Uhr!"
                }
              : {
                  en: "🎾 MISSION 3A: Enter SBB Hub [E] (BS/BL/JU/NE tab) -> BASEL SBB to meet ROGER FEDERER!",
                  zh: "🎾 任务 3A：进入 SBB 火车站 [E]（BS/BL/JU/NE 分页）前往【巴塞尔 BASEL SBB】会见费德勒！",
                  de: "🎾 MISSION 3A: SBB-Bahnhof [E] (BS/BL/JU/NE) -> BASEL SBB reisen & ROGER FEDERER treffen!"
                }
          );
        }
        return L({
          en: "MISSION 3B: Enter a Station / 🚁 Rega Helipad [E] & travel to PRIME TOWER (FL.1)!",
          zh: "任务 3B：走到车站或 🚁 Rega 停机坪按 [E]，前往摩天楼【PRIME TOWER (FL.1)】！",
          de: "MISSION 3B: Station / 🚁 Rega betreten [E] & zum PRIME TOWER (1. OG) reisen!"
        });
      }
    },
    {
      chapter: 4,
      codeName: {
        en: "OPERATION BAVARIA & WHITEHALL",
        zh: "巴伐利亚与伦敦军情六处行动",
        de: "OPERATION BAYERN & WHITEHALL"
      },
      title: {
        en: "4. MUNICH (EUROCITY) -> PARIS / EUROSTAR -> LONDON MI6!",
        zh: "4. 慕尼黑（欧城列车）-> 巴黎/欧洲之星 -> 伦敦 MI6！",
        de: "4. MÜNCHEN (EUROCITY) -> PARIS / EUROSTAR -> LONDON MI6!"
      },
      giver: {
        en: "AMBASSADOR KELLER",
        zh: "凯勒大使",
        de: "BOTSCHAFTER KELLER"
      },
      ambassadorStatus: {
        en: "EN ROUTE BRIEFING",
        zh: "跨国专线加密简报",
        de: "UNTERWEGS-BRIEFING"
      },
      lines: {
        en: [
          "Follow the European courier across MUNICH and LONDON [Enter Station / Airport: E]:",
          "1) At Zürich HB / Airport [E], board SBB EUROCITY EC 196 or Fly to MUNICH,",
          "   and order the ★ Bavarian Cipher Brezn at MARIENPLATZ BRAUHAUS!",
          "2) Enter Station / Airport [E] via PARIS (Eurostar 9014) or Fly to LONDON,",
          "   and visit MI6 Agent Arthur inside THE CROWN & MI6 PUB!"
        ],
        zh: [
          "追踪欧洲信使前往【慕尼黑】与【伦敦】[走到车站/机场按 E 进站]：",
          "1) 在苏黎世 HB 或机场进站 [E]，乘 SBB EC 196 列车或飞往【慕尼黑】，",
          "   在玛利亚广场皇家啤酒屋点选 ★ 巴伐利亚密码碱水包！",
          "2) 在车站/机场按 [E] 经巴黎转乘【欧洲之星 Eurostar】或直飞【伦敦】，",
          "   进入泰晤士河畔 THE CROWN & MI6 酒吧与军情六处特工接头！"
        ],
        de: [
          "Verfolge den Kurier über MÜNCHEN und LONDON [Bahnhof / Flughafen betreten: E]:",
          "1) Ab Zürich HB / Flughafen [E] mit SBB EUROCITY EC 196 oder Flug nach MÜNCHEN,",
          "   und im MARIENPLATZ BRAUHAUS die ★ Bayerische Code-Brezn bestellen!",
          "2) Am Bahnhof / Flughafen [E] über PARIS (Eurostar 9014) oder per Flug",
          "   nach LONDON, und MI6-Agent Arthur im THE CROWN & MI6 PUB treffen!"
        ]
      },
      hudHint: (st) => {
        if (!st.munichDone) {
          return L(
            st.zoneIndex === 35
              ? {
                  en: "MISSION 4A: Enter MARIENPLATZ BRAUHAUS [E] in Munich for the ★ Bavarian Cipher!",
                  zh: "任务 4A：按 [E] 进入慕尼黑玛利亚广场啤酒屋获取 ★ 巴伐利亚密电！",
                  de: "MISSION 4A: Im MARIENPLATZ BRAUHAUS [E] in München die ★ Code-Brezn holen!"
                }
              : {
                  en: "MISSION 4A: Enter SBB Hub / Airport [E] & travel to MUNICH!",
                  zh: "任务 4A：进入火车站或机场 [E]，乘欧城列车 EC 196 或飞往【慕尼黑 MUNICH】！",
                  de: "MISSION 4A: Bahnhof / Flughafen betreten [E] & nach MÜNCHEN reisen!"
                }
          );
        }
        return L(
          st.zoneIndex === 36
            ? {
                en: "MISSION 4B: Enter THE CROWN & MI6 PUB [E] in London for the ★ Whitehall Flash!",
                zh: "任务 4B：按 [E] 进入伦敦军情六处酒吧获取 ★ 白厅紧急情报！",
                de: "MISSION 4B: Im THE CROWN & MI6 PUB [E] in London das ★ MI6-Dossier holen!"
              }
            : {
                en: "MISSION 4B: Enter Rail Station / Airport [E] & travel via Eurostar or Flight to LONDON!",
                zh: "任务 4B：进入车站或机场 [E]，乘欧洲之星（经巴黎）或直飞【伦敦 LONDON】！",
                de: "MISSION 4B: Bahnhof / Flughafen betreten [E] & per Eurostar oder Flug nach LONDON!"
              }
        );
      }
    },
    {
      chapter: 5,
      codeName: {
        en: "CODE CRIMSON: CANADA & SILICON VALLEY",
        zh: "紧急行动：加拿大与硅谷 AI 硅谷中心",
        de: "ALARMSTUFE ROT: KANADA & SILICON VALLEY"
      },
      title: {
        en: "5. TORONTO & VANCOUVER -> UNITED SFO -> SILICON VALLEY!",
        zh: "5. 多伦多 & 温哥华 -> 美联航飞旧金山 -> BART/Caltrain/Waymo 赴硅谷！",
        de: "5. TORONTO & VANCOUVER -> UNITED SFO -> SILICON VALLEY!"
      },
      giver: {
        en: "MI6 LONDON — AMBASSADOR KIDNAPPED!!",
        zh: "伦敦 MI6 急电 —— 大使遭绑架！！",
        de: "MI6 LONDON — BOTSCHAFTER ENTFÜHRT!!"
      },
      ambassadorStatus: {
        en: "🚨 KIDNAPPED BY BIG UELI!!",
        zh: "🚨 已被头目 BIG UELI 绑架！！",
        de: "🚨 VON BIG UELI ENTFÜHRT!!"
      },
      lines: {
        en: [
          "🚨 MI6 FLASH: Big Ueli KIDNAPPED AMBASSADOR KELLER! (+CHF 1,500 Wired!)",
          "1) Enter Heathrow / Int'l Airport [E] to fly to TORONTO or VANCOUVER,",
          "   ride VIA Rail Canada west, & decrypt the Pacific Relay at VANCOUVER GASTOWN!",
          "2) Enter YVR Airport Gate [E] to fly UNITED AIRLINES (CHF 290) to SFO,",
          "   ride BART/Caltrain/Waymo [E] -> CUPERTINO RING ★ AI KEYNOTE (plus a16z & AI Labs)!"
        ],
        zh: [
          "🚨 紧急警报：凯勒大使遭 Big Ueli 绑架！（已汇入 CHF 1,500 跨洋行动经费！）",
          "1) 走到国际机场登机口按 [E] 飞往【多伦多】或【温哥华】，可乘加拿大 VIA Rail 铁路，",
          "   在温哥华煤气镇 (GASTOWN) 破译太平洋中继信号！",
          "2) 在温哥华机场按 [E] 乘美联航飞抵【旧金山机场 SFO】，乘 BART/Caltrain/Waymo [E]",
          "   前往【库比蒂诺环形总部】参加 ★ AI 主题演讲（还可顺路解锁硅谷前沿AI与a16z剧情）！"
        ],
        de: [
          "🚨 MI6-ALARM: Big Ueli hat BOTSCHAFTER KELLER ENTFÜHRT! (+CHF 1'500 überwiesen!)",
          "1) Am Flughafen [E] nach TORONTO oder VANCOUVER fliegen, mit VIA Rail Canada",
          "   westwärts fahren & das Signal in VANCOUVER GASTOWN entschlüsseln!",
          "2) Am YVR-Gate [E] mit UNITED nach SFO fliegen, per BART/Caltrain/Waymo [E]",
          "   nach CUPERTINO RING fahren & die ★ AI KEYNOTE besuchen (plus a16z & AI Labs)!"
        ]
      },
      hudHint: (st) => {
        if (!st.canadaDone) {
          if (st.zoneIndex === 37) {
            return L({
              en: "MISSION 5A: In Toronto! Train at CN Tower Lab or enter Union Station [E] (VIA Rail) -> VANCOUVER!",
              zh: "任务 5A：已抵多伦多！可在 CN塔特训，或进联合车站 [E] 乘加拿大 VIA Rail 赴【温哥华】！",
              de: "MISSION 5A: In Toronto! Am CN Tower trainieren oder ab Union Station [E] (VIA Rail) nach VANCOUVER!"
            });
          }
          if (st.zoneIndex === 38) {
            return L({
              en: "MISSION 5A: Enter GASTOWN MAPLE & RELAY [E] in Vancouver to decrypt the Pacific signal!",
              zh: "任务 5A：按 [E] 进入温哥华煤气镇联络站破译太平洋信号！",
              de: "MISSION 5A: In GASTOWN VANCOUVER [E] das Pazifik-Signal entschlüsseln!"
            });
          }
          return L({
            en: "MISSION 5A: Walk to an Int'l Airport Gate [E] & fly to TORONTO or VANCOUVER!",
            zh: "任务 5A：走到国际机场航站口按 [E]，飞往加拿大【多伦多】或【温哥华】！",
            de: "MISSION 5A: Zum Flughafen-Gate gehen [E] & nach TORONTO oder VANCOUVER fliegen!"
          });
        }
        if (st.zoneIndex === 22) {
          return L({
            en: "MISSION 5B: At SFO! Board CALTRAIN / WAYMO [E] -> CUPERTINO RING (or BART -> SF Frontier AI Labs)!",
            zh: "MISSION 5B：已抵旧金山机场 SFO！乘 Caltrain / Waymo [E] 赴【库比蒂诺环形总部】（或 BART 去 AI 实验室）！",
            de: "MISSION 5B: Am SFO! Mit CALTRAIN / WAYMO [E] -> CUPERTINO RING (oder BART -> SF AI Labs)!"
          });
        }
        if (st.zoneIndex === 23) {
          return L({
            en: "MISSION 5B: Enter INFINITE RING • GLOBAL AI SUMMIT [E] & attend the ★ AI Keynote!",
            zh: "任务 5B：按 [E] 进入库比蒂诺环形总部全球 AI 峰会参加 ★ AI 主题演讲！",
            de: "MISSION 5B: Im INFINITE RING • GLOBAL AI SUMMIT [E] die ★ AI Keynote besuchen!"
          });
        }
        return L({
          en: "MISSION 5B: Walk to Airport Gate [E] & fly UNITED AIRLINES to SFO AIRPORT!",
          zh: "任务 5B：走到机场登机口按 [E]，乘美联航 (UNITED) 飞往【旧金山机场 SFO】！",
          de: "MISSION 5B: Zum Flughafen-Gate gehen [E] & mit UNITED nach SFO AIRPORT fliegen!"
        });
      }
    },
    {
      chapter: 6,
      codeName: {
        en: "OPERATION SEOUL, MERLION & PACIFIC",
        zh: "首尔、狮城与亚太决战行动",
        de: "OPERATION SEOUL, MERLION & PAZIFIK"
      },
      title: {
        en: "6. SEOUL & SINGAPORE STORIES + DEFEAT 2 APAC CHIEFS!",
        zh: "6. 首尔与新加坡特工剧情 + 击败 2 名亚太分部头目！",
        de: "6. SEOUL & SINGAPUR MISSIONEN + 2 APAC-CHEFS BESIEGEN!"
      },
      giver: {
        en: "DR. CHEN — AI SUMMIT INTELLIGENCE",
        zh: "陈博士 —— 硅谷 AI 峰会情报组",
        de: "DR. CHEN — AI-GIPFEL AUFKLÄRUNG"
      },
      ambassadorStatus: {
        en: "🚨 HELD IN SECRET VAULT",
        zh: "🚨 关押坐标锁定中",
        de: "🚨 IN GEHEIMVERSTECK FESTGEHALTEN"
      },
      lines: {
        en: [
          "AI Summit wired CHF 2,850! Enter Taxi / Airport Gates [E] for our Asia-Pacific ops:",
          "1) Fly to SEOUL (Incheon ICN) & decode the ★ Cyber-Chip at MYEONGDONG K-BBQ!",
          "2) Fly to SINGAPORE & recover the ★ Merlion Microfilm at MARINA BAY HAWKER CENTRE!",
          "3) Defeat AT LEAST 2 SYNDICATE STATION CHIEFS (+CHF 1,250 each!) across",
          "   SEOUL, SINGAPORE, SHANGHAI, TOKYO, or SYDNEY!"
        ],
        zh: [
          "AI 峰会已拨款 CHF 2,850！走到出租车站/机场登机口按 [E] 展开亚太区行动：",
          "1) 飞往【首尔】并在明洞韩牛烤肉店破译 ★ 南山网络芯片！",
          "2) 飞往【新加坡】（真实航司执飞！）在滨海湾熟食中心找回 ★ 鱼尾狮微缩胶片！",
          "3) 在【首尔 / 新加坡 / 上海 / 东京 / 悉尼】击败至少 2 名黑帮分部头目（各奖 CHF 1,250）！"
        ],
        de: [
          "AI-Gipfel überwies CHF 2'850! Am Taxi / Flughafen-Gate [E] den Asien-Einsatz starten:",
          "1) Fliege nach SEOUL & entschlüssle den ★ Cyber-Chip im MYEONGDONG K-BBQ!",
          "2) Fliege nach SINGAPUR & sichere den ★ Merlion-Mikrofilm im MARINA BAY HAWKER!",
          "3) Besiege MINDESTENS 2 SYNDIKATS-CHEFS (+CHF 1'250 je Sieg!) in",
          "   SEOUL, SINGAPUR, SHANGHAI, TOKIO oder SYDNEY!"
        ]
      },
      hudHint: (st) => {
        if (!st.seoulDone) {
          return L(
            st.zoneIndex === 39
              ? {
                  en: "MISSION 6A: Enter MYEONGDONG K-BBQ [E] in Seoul to decode the ★ Namsan Cyber-Chip!",
                  zh: "任务 6A：按 [E] 进入首尔明洞烤肉店破译 ★ 南山芯片！",
                  de: "MISSION 6A: Im MYEONGDONG K-BBQ [E] in Seoul den ★ Cyber-Chip decodieren!"
                }
              : {
                  en: "MISSION 6A: Enter Airport Gate [E] & fly to SEOUL (Incheon ICN)!",
                  zh: "任务 6A：走到机场航站口按 [E]，飞往【首尔 SEOUL】！",
                  de: "MISSION 6A: Flughafen-Gate betreten [E] & nach SEOUL fliegen!"
                }
          );
        }
        if (!st.singaporeDone) {
          return L(
            st.zoneIndex === 25
              ? {
                  en: "MISSION 6B: Enter MARINA BAY HAWKER CENTRE [E] in Singapore for the ★ Merlion Microfilm!",
                  zh: "任务 6B：按 [E] 进入新加坡滨海湾熟食中心取回 ★ 鱼尾狮微缩胶片！",
                  de: "MISSION 6B: Im MARINA BAY HAWKER CENTRE [E] den ★ Merlion-Mikrofilm sichern!"
                }
              : {
                  en: "MISSION 6B: Enter Airport Gate [E] & fly to SINGAPORE (Changi SIN)!",
                  zh: "任务 6B：走到机场航站口按 [E]，飞往【新加坡 SINGAPORE】！",
                  de: "MISSION 6B: Flughafen-Gate betreten [E] & nach SINGAPUR fliegen!"
                }
          );
        }
        return L({
          en: `MISSION 6C: Defeat Syndicate Station Chiefs in Seoul/Singapore/Shanghai/Tokyo/Sydney (${st.apacCleared.size}/2)!`,
          zh: `任务 6C：在首尔/新加坡/上海/东京/悉尼击败黑帮分部头目 (${st.apacCleared.size}/2)！`,
          de: `MISSION 6C: Syndikats-Chefs in Seoul/Singapur/Shanghai/Tokio/Sydney besiegen (${st.apacCleared.size}/2)!`
        });
      }
    },
    {
      chapter: 7,
      codeName: {
        en: "OPERATION EDELWEISS FINALE",
        zh: "终章：雪绒花决战行动",
        de: "FINALE: OPERATION EDELWEISS"
      },
      title: {
        en: "7. RETURN TO ZÜRICH & RESCUE AMBASSADOR KELLER!",
        zh: "7. 重返苏黎世联邦理工露台，解救凯勒大使！",
        de: "7. ZURÜCK NACH ZÜRICH & BOTSCHAFTER KELLER RETTEN!"
      },
      giver: {
        en: "SWISS FEDERAL INTELLIGENCE",
        zh: "瑞士联邦情报局",
        de: "NACHRICHTENDIENST DES BUNDES"
      },
      ambassadorStatus: {
        en: "🚨 CAPTIVE ON ETH POLYTERRASSE!",
        zh: "🚨 被囚禁于苏黎世 ETH 观景露台！",
        de: "🚨 GEFANGEN AUF DER ETH POLYTERRASSE!"
      },
      lines: {
        en: [
          "SEOUL CHIP + SINGAPORE MICROFILM COMBINED! Big Ueli is holding",
          "AMBASSADOR KELLER captive right above Zürich on ETH POLYTERRASSE!",
          "1) Complete ANY 3 Country Missions, 3 Special Ops, OR 3 Swiss Cantons ([B]/[C])!",
          "2) Fly or ride SBB back to ZÜRICH -> ETH POLYTERRASSE (Zone 5).",
          "3) Storm ETH POLYTERRASSE & defeat BIG UELI to rescue Ambassador Keller!"
        ],
        zh: [
          "首尔芯片与新加坡胶片成功合体！总头目 Big Ueli 正将凯勒大使",
          "囚禁在俯瞰苏黎世全城的【ETH 联邦理工观景露台 (POLYTERRASSE)】！",
          "1) 完成任意 3 个国家任务、或 3 个特战副本、或 3 个瑞士州徽（按 [B]/[C] 查看）！",
          "2) 返回苏黎世并登上【ETH 观景露台 (ETH POLYTERRASSE)】。",
          "3) 击败终极头目 BIG UELI，解救凯勒大使迎来大结局！"
        ],
        de: [
          "SEOUL-CHIP + SINGAPUR-MIKROFILM KOMBINIERT! Big Ueli hält",
          "BOTSCHAFTER KELLER hoch über Zürich auf der ETH POLYTERRASSE gefangen!",
          "1) Schliesse 3 Landesmissionen, 3 Spezial-Ops ODER 3 Kantone ab ([B]/[C])!",
          "2) Reise zurück nach ZÜRICH -> ETH POLYTERRASSE.",
          "3) Stürme die ETH POLYTERRASSE & besiege BIG UELI!"
        ]
      },
      hudHint: (st) => {
        const cDone = (st.cantonsDone || 0) + (st.countriesDone || 0) + (st.opsDone || 0);
        if (cDone < 3) {
          return L({
            en: `🏆 FINALE PREP (${cDone}/3): Complete any 3 Country Missions, Special Ops, or Cantons ([B]/[C]) to break Big Ueli's shield!`,
            zh: `🏆 终战准备 (${cDone}/3)：完成任意 3 个国家任务/特战副本/州徽 ([B]/[C]) 即可破除 Big Ueli 护盾！`,
            de: `🏆 FINALE-VORBEREITUNG (${cDone}/3): 3 Missionen/Ops ([B]/[C]) abschliessen, um Big Uelis Schild zu brechen!`
          });
        }
        return L(
          st.zoneIndex === 5
            ? {
                en: "🏆 SHIELD BROKEN! Defeat BIG UELI on ETH Polyterrasse to rescue Ambassador Keller!",
                zh: "🏆 护盾已破！在 ETH 露台击败总头目 BIG UELI，救出凯勒大使！",
                de: "🏆 SCHILD GEBROCHEN! Besiege BIG UELI auf der ETH Polyterrasse!"
              }
            : {
                en: "🏆 READY FOR FINALE! Travel [E] -> ZÜRICH -> ETH POLYTERRASSE & defeat BIG UELI!",
                zh: "🏆 终战就绪！进站 [E] 前往苏黎世【ETH POLYTERRASSE】击败 BIG UELI！",
                de: "🏆 BEREIT FÜRS FINALE! Station [E] -> ZÜRICH -> ETH POLYTERRASSE!"
              }
        );
      }
    }
  ];

  const FOXTRAIL_CLUES = {
    1: {
      en: "🦊 CLUE 1 SOLVED (+CHF 45)! Bronze chime plays 6 notes: 'Take VBZ TRAM 6 up to ZOO ZÜRICH!'",
      zh: "🦊 线索1破解 (+CHF 45)！铜钟敲响6下：“乘 VBZ 6路电车前往苏黎世动物园！”",
      de: "🦊 HINWEIS 1 GELÖST (+CHF 45)! Bronzeglocke schlägt 6-mal: 'Mit VBZ TRAM 6 zum ZOO ZÜRICH!'"
    },
    2: {
      en: "🦊 CLUE 2 SOLVED (+CHF 65)! Periscope spots a mirror at 871m: 'Take SZU S10 from HB to UETLIBERG!'",
      zh: "🦊 线索2破解 (+CHF 65)！潜望镜指向海拔871米：“从 HB 乘 SZU S10 登顶玉特利山！”",
      de: "🦊 HINWEIS 2 GELÖST (+CHF 65)! Periskop zeigt auf 871m: 'Ab HB mit SZU S10 auf den UETLIBERG!'"
    },
    3: {
      en: "🦊 FOXTRAIL COMPLETE! Found MASTER KEYCARD! Next: Learn Swiss at HALLENBAD OERLIKON!",
      zh: "🦊 苏黎世寻踪通关！获得主门禁卡！下一步：去奥尔利孔泳池学习瑞士德语！",
      de: "🦊 FOXTRAIL KOMPLETT! MASTER KEYCARD gefunden! Weiter zum HALLENBAD OERLIKON!"
    }
  };

  const SPECIAL_MISSIONS = [
    {
      id: "op_nuclear",
      opKey: "nuclear",
      targetZoneId: 71,
      canton: "AG",
      rewardChf: 950,
      rewardLevels: 1,
      icon: "☢️",
      shortTitle: {
        en: "OP MELTDOWN: NUCLEAR PLANT",
        zh: "核电站危机：坦克大战",
        de: "OP MELTDOWN: KERNKRAFTWERK"
      },
      subTag: {
        en: "KKW Leibstadt (AG) • Tank Warfare",
        zh: "莱布施塔特核电站(AG) • 坦克作战",
        de: "KKW Leibstadt (AG) • Panzerkampf"
      },
      codeName: {
        en: "☢️ OP MELTDOWN: KKW LEIBSTADT",
        zh: "☢️ 熔毁行动：夺回莱布施塔特核电站",
        de: "☢️ OP MELTDOWN: KKW LEIBSTADT"
      },
      title: {
        en: "RECLAIM SWISS NUCLEAR PLANT — PANZER 87 TANK WAR!",
        zh: "夺回瑞士核电站控制权 —— 驾驶豹2坦克击溃恐怖分子装甲！",
        de: "SCHWEIZER KERNKRAFTWERK BEFREIEN — PANZER-87-GEFECHT!"
      },
      giver: {
        en: "SWISS FEDERAL CRISIS COMMAND (ZÜRICH -> AARGAU)",
        zh: "瑞士联邦危机指挥部（苏黎世 → 阿尔高州）",
        de: "EIDG. KRISENSTAB (ZÜRICH -> AARGAU)"
      },
      rewardLabel: {
        en: "+CHF 950 • +1 LV • AG SEAL",
        zh: "+CHF 950 • +1级 • AG州徽",
        de: "+CHF 950 • +1 STUFE • AG-SIEGEL"
      },
      getChecklist: (story, player) => {
        const op = story && story.specialOps ? story.specialOps.nuclear : null;
        const tDone = op ? Math.min(op.tanksRequired, op.tanksDestroyed) : 0;
        const tReq = op ? op.tanksRequired : 4;
        const cDone = op && op.consolesSecured ? op.consolesSecured.size : 0;
        const bossOk = Boolean(op && op.bossDefeated);
        const allDone = Boolean(op && op.completed);
        return [
          {
            done: allDone || Boolean(player && player.inTank) || tDone > 0,
            text: L({
              en: "Board Swiss Panzer 87 Tank [E/F] at KKW Leibstadt Depot (x=600) — [J/Click] 120mm Cannon, [K] MG!",
              zh: "在核电站补给坪按 [E/F] 驾驶瑞士87式豹2坦克 —— [J/点击] 120mm主炮，[K] 同轴机枪！",
              de: "Am KKW-Depot [E/F] in den Schweizer Panzer 87 steigen — [J/Klick] 120mm Kanone, [K] MG!"
            })
          },
          {
            done: allDone || tDone >= tReq,
            text: L({
              en: `Destroy Terrorist Battle Tanks defending the plant yard (${tDone}/${tReq} destroyed)`,
              zh: `击毁占领核电站广场的恐怖分子武装坦克 (${tDone}/${tReq} 已摧毁)`,
              de: `Terroristen-Kampfpanzer auf dem Werkgelände zerstören (${tDone}/${tReq})`
            })
          },
          {
            done: allDone || bossOk,
            text: L({
              en: "Defeat Terrorist Nuclear Boss COMMANDER KRYPTON guarding the Reactor Wing",
              zh: "击败镇守反应堆控制区的恐怖头目【氪星指挥官 COMMANDER KRYPTON】",
              de: "Terror-Kommandant KRYPTON am Reaktor-Trakt besiegen"
            })
          },
          {
            done: allDone || cDone >= 3,
            text: L({
              en: `Override all 3 Reactor Control Consoles [E] to regain safe Swiss control (${cDone}/3 secured)`,
              zh: `按 [E] 接管全部 3 座反应堆控制台，解除熔毁警报夺回控制权 (${cDone}/3 已接管)`,
              de: `Alle 3 Reaktor-Steuerkonsolen [E] übernehmen & Anlage sichern (${cDone}/3)`
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => {
        if (zoneIndex === 71) {
          return L({
            en: [
              "✓ ARRIVED AT KKW LEIBSTADT NUCLEAR PLANT (CANTON AG)!",
              "• Walk right to the Swiss Panzer 87 Tank [E/F] to fight enemy tanks with 120mm Cannon [J / Click]!",
              "• Clear Terrorist Tanks & Commander Krypton, then override 3 Reactor Consoles [E] on the right!"
            ],
            zh: [
              "✓ 已抵达瑞士【莱布施塔特核电站 KKW LEIBSTADT (AG)】！",
              "• 向右走到瑞士87式坦克旁按 [E/F] 登车驾驶，用 [J / 鼠标点击] 轰击敌军坦克！",
              "• 击毁全部敌方坦克与指挥官后，向右按 [E] 依次接管 3 座反应堆控制台！"
            ],
            de: [
              "✓ AM KERNKRAFTWERK KKW LEIBSTADT (KANTON AG) ANGEKOMMEN!",
              "• Rechts zum Schweizer Panzer 87 [E/F] gehen & mit 120mm Kanone [J / Klick] Feindpanzer bekämpfen!",
              "• Panzer & Kommandant Krypton besiegen, dann alle 3 Reaktorkonsolen [E] übernehmen!"
            ]
          });
        }
        if (zoneIndex === 0 || (window.ZCR && window.ZCR.ZONES && window.ZCR.ZONES[zoneIndex] && window.ZCR.ZONES[zoneIndex].isSBBHub)) {
          return L({
            en: [
              "1) You are at an SBB Hub! Walk to the SBB Bahnhof sign & press [E] to open the Departure Board.",
              "2) Select Tab [★ SPECIAL OPS & LEGENDS] -> [☢️ KKW LEIBSTADT NUCLEAR] (auto-highlighted!).",
              "3) Board SBB IR36 / S27 (Zürich HB -> Baden -> Koblenz -> KKW Leibstadt) to deploy!"
            ],
            zh: [
              "1) 你当前正位于 SBB 火车枢纽！走到 SBB 站牌按 [E] 打开出发时刻表。",
              "2) 选择分页【★ SPECIAL OPS & LEGENDS】->【☢️ KKW LEIBSTADT NUCLEAR】（已自动高亮）。",
              "3) 乘坐 SBB IR36/S27 列车（苏黎世HB → 巴登 → 科布伦茨 → 核电站）直达战场！"
            ],
            de: [
              "1) Du bist am SBB-Bahnhof! Gehe zum SBB-Schild & drücke [E] für die Abfahrtstafel.",
              "2) Wähle Tab [★ SPECIAL OPS & LEGENDS] -> [☢️ KKW LEIBSTADT NUCLEAR] (markiert!).",
              "3) Mit SBB IR36 / S27 (Zürich HB -> Baden -> Koblenz -> KKW Leibstadt) anreisen!"
            ]
          });
        }
        return L({
          en: [
            "1) From Zürich Bahnhofstrasse: Walk LEFT ◄ to ZÜRICH HB (or ride Tram at Paradeplatz [E] -> HB).",
            "2) At ZÜRICH HB SBB Station [E], choose [★ SPECIAL OPS & LEGENDS] -> [☢️ KKW LEIBSTADT NUCLEAR].",
            "3) Ride SBB IR36 (or walk right from Aarau SBB) directly to the nuclear plant perimeter!"
          ],
          zh: [
            "1) 从苏黎世班霍夫大街出发：向左步行 ◄ 前往【苏黎世中央车站 ZÜRICH HB】（或乘电车去 HB）。",
            "2) 在苏黎世 HB 火车站按 [E] 进站，选择【★ SPECIAL OPS & LEGENDS】->【☢️ KKW LEIBSTADT NUCLEAR】。",
            "3) 乘 SBB IR36 列车（或从阿劳 Aarau SBB 向右步行）直达核电站外围！"
          ],
          de: [
            "1) Ab Bahnhofstrasse: Links ◄ zum ZÜRICH HB gehen (oder Tram ab Paradeplatz [E] -> HB).",
            "2) Am ZÜRICH HB [E] Tab [★ SPECIAL OPS & LEGENDS] -> [☢️ KKW LEIBSTADT NUCLEAR] wählen.",
            "3) Mit SBB IR36 (oder ab Aarau SBB rechts gehen) direkt zum Kernkraftwerk!"
          ]
        });
      },
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.nuclear : null;
        if (op && op.completed) {
          return L({
            en: "✅ OP MELTDOWN COMPLETE! KKW Leibstadt safe! Open Mission Guide [B] to track another operation!",
            zh: "✅ 核电站任务已完成！按 [B] 或点击此处打开【任务指南】追踪下一个任务！",
            de: "✅ OP MELTDOWN ERLEDIGT! Öffne den Missions-Guide [B] für den nächsten Einsatz!"
          });
        }
        if (st.zoneIndex === 71) {
          const tDone = op ? Math.min(op.tanksRequired, op.tanksDestroyed) : 0;
          const tReq = op ? op.tanksRequired : 4;
          const cDone = op && op.consolesSecured ? op.consolesSecured.size : 0;
          if (!st.inTank && tDone < tReq) {
            return L({
              en: `🛡️ OP MELTDOWN: Board Swiss Panzer 87 Tank [E/F] & destroy Terrorist Tanks (${tDone}/${tReq})!`,
              zh: `🛡️ 核电站行动：靠近瑞士87式坦克按 [E/F] 驾驶，摧毁恐怖分子坦克 (${tDone}/${tReq})！`,
              de: `🛡️ OP MELTDOWN: Schweizer Panzer 87 [E/F] übernehmen & Feindpanzer zerstören (${tDone}/${tReq})!`
            });
          }
          if (tDone < tReq) {
            return L({
              en: `💥 TANK BATTLE: Fire 120mm Cannon [J / Click] & MG [K] — Terrorist Tanks (${tDone}/${tReq})!`,
              zh: `💥 坦克大战：[J / 鼠标点击] 120mm主炮轰击 • [K] 机枪 — 击毁敌方坦克 (${tDone}/${tReq})！`,
              de: `💥 PANZERKAMPF: 120mm Kanone [J / Klick] & MG [K] — Feindpanzer (${tDone}/${tReq})!`
            });
          }
          if (!op || !op.bossDefeated) {
            return L({
              en: `☢️ OP MELTDOWN: Defeat COMMANDER KRYPTON & secure Reactor Consoles [E] (${cDone}/3)!`,
              zh: `☢️ 核电站夺控：击败头目【氪星指挥官】并按 [E] 接管反应堆控制台 (${cDone}/3)！`,
              de: `☢️ OP MELTDOWN: KOMMANDANT KRYPTON besiegen & Reaktorkonsolen [E] sichern (${cDone}/3)!`
            });
          }
          return L({
            en: `☢️ OVERRIDE REACTOR: Walk/Drive to Reactor Consoles & press [E] (${cDone}/3 secured)!`,
            zh: `☢️ 接管核电站：前往发光的反应堆控制台按 [E] 解除锁定 (${cDone}/3 已接管)！`,
            de: `☢️ REAKTOR ÜBERNEHMEN: An den Konsolen [E] drücken (${cDone}/3 gesichert)!`
          });
        }
        const z = window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES[st.zoneIndex] : null;
        if (z && z.isSBBHub) {
          return L({
            en: "☢️ OP MELTDOWN: Enter SBB Station [E] -> [★ SPECIAL OPS] -> KKW LEIBSTADT NUCLEAR PLANT!",
            zh: "☢️ 核电站任务：走到 SBB 火车站按 [E] -> 【★ SPECIAL OPS】 -> 前往【莱布施塔特核电站】！",
            de: "☢️ OP MELTDOWN: SBB-Bahnhof [E] -> [★ SPECIAL OPS] -> KKW LEIBSTADT KERNKRAFTWERK!"
          });
        }
        return L({
          en: "☢️ OP MELTDOWN: Walk LEFT ◄ to ZÜRICH HB (or Tram [E] -> HB), then SBB to KKW LEIBSTADT!",
          zh: "☢️ 核电站任务：向左走 ◄ 前往【苏黎世 HB】（或乘电车去 HB），再乘 SBB 前往核电站！",
          de: "☢️ OP MELTDOWN: Links ◄ zum ZÜRICH HB (oder Tram [E] -> HB), dann per SBB nach LEIBSTADT!"
        });
      }
    },
    {
      id: "op_bunker",
      opKey: "bunker",
      targetZoneId: 72,
      canton: "UR",
      rewardChf: 900,
      rewardLevels: 1,
      icon: "🏔️",
      shortTitle: {
        en: "OP REDUIT: ALPINE BUNKER",
        zh: "山体堡垒：地下碉堡激战",
        de: "OP REDUIT: ALPEN-BUNKER"
      },
      subTag: {
        en: "Gotthard Fortress (UR) • Underground",
        zh: "圣哥达山体碉堡(UR) • 地下攻防",
        de: "Festung Gotthard (UR) • Untergrund"
      },
      codeName: {
        en: "🏔️ OP REDUIT: GOTTHARD BUNKER",
        zh: "🏔️ 堡垒行动：激战瑞士圣哥达地下碉堡",
        de: "🏔️ OP REDUIT: FESTUNG GOTTHARD"
      },
      title: {
        en: "BREACH THE SWISS ALPINE FORTRESS BUNKER (SASSO SAN GOTTARDO)!",
        zh: "突袭瑞士国家堡垒地下碉堡 —— 破拆防爆钢门清剿恐怖分子！",
        de: "SCHWEIZER ALPEN-BUNKER (SCHWEIZER RÉDUIT) ZURÜCKEROBERN!"
      },
      giver: {
        en: "SWISS ARMY FORTRESS GUARD (ZÜRICH -> GOTTHARD, UR)",
        zh: "瑞士陆军要塞卫队（苏黎世 → 乌里州圣哥达）",
        de: "SCHWEIZER FESTUNGSWACHTKORPS (ZÜRICH -> GOTTHARD, UR)"
      },
      rewardLabel: {
        en: "+CHF 900 • +1 LV • +15 DEF",
        zh: "+CHF 900 • +1级 • +15防御",
        de: "+CHF 900 • +1 STUFE • +15 DEF"
      },
      getChecklist: (story) => {
        const op = story && story.specialOps ? story.specialOps.bunker : null;
        const g1 = Boolean(op && op.gate1Open);
        const g2 = Boolean(op && op.gate2Open);
        const bossOk = Boolean(op && op.bossDefeated);
        const termOk = Boolean(op && (op.terminalSecured || op.completed));
        return [
          {
            done: g1 || termOk,
            text: L({
              en: "Clear Chamber 1 Terrorists & Sentry Turret -> Press [E] at Blast Bulkhead Override #1",
              zh: "清空第1舱室（营房气闸）恐怖分子与自动机枪塔 → 按 [E] 开启 1号防爆钢门",
              de: "Sektor 1 (Kaserne) & Geschütz räumen -> [E] an Panzertor-Konsole #1"
            })
          },
          {
            done: g2 || termOk,
            text: L({
              en: "Storm Chamber 2 Subterranean Armory & Turrets -> Press [E] at Blast Bulkhead Override #2",
              zh: "突破第2舱室（地下军械库与双机枪塔）→ 按 [E] 开启 2号防爆钢门",
              de: "Sektor 2 (Munitionsdepot) & Geschütze räumen -> [E] an Panzertor-Konsole #2"
            })
          },
          {
            done: bossOk || termOk,
            text: L({
              en: "Defeat Bunker Boss IRON KOMMANDANT inside the Deep Redoubt Command Vault",
              zh: "在深层地下指挥室击败碉堡头目【钢铁司令 IRON KOMMANDANT】",
              de: "Bunker-Boss IRON KOMMANDANT in der tiefen Kommandozentrale besiegen"
            })
          },
          {
            done: termOk,
            text: L({
              en: "Activate the Redoubt Command Terminal [E] to restore Swiss Fortress control (+15 DEF!)",
              zh: "按 [E] 启动国家堡垒指挥终端，夺回碉堡控制权（永久 +15 防御力！）",
              de: "Réduit-Kommandoterminal [E] aktivieren & Festung sichern (+15 DEF!)"
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => {
        if (zoneIndex === 72) {
          return L({
            en: [
              "✓ INSIDE GOTTHARD ALPINE FORTRESS BUNKER (CANTON UR)!",
              "• Fight through Chamber 1 & Chamber 2, pressing [E] at glowing Blast Door Consoles to breach!",
              "• Defeat IRON KOMMANDANT in Chamber 3 & secure the Redoubt Command Terminal [E]!"
            ],
            zh: [
              "✓ 已抵达【瑞士圣哥达山体碉堡 GOTTHARD BUNKER (UR)】！",
              "• 逐一清空第1、第2地下舱室敌人与机枪塔，按 [E] 破解防爆门控制台推进！",
              "• 在深层第3舱室击败钢铁司令，按 [E] 启动指挥终端夺回地下碉堡！"
            ],
            de: [
              "✓ IN DER FESTUNG GOTTHARD (ALPEN-BUNKER, KANTON UR)!",
              "• Sektor 1 & 2 räumen und an den Panzertor-Konsolen [E] drücken!",
              "• IRON KOMMANDANT in Sektor 3 besiegen & Kommandoterminal [E] sichern!"
            ]
          });
        }
        if (zoneIndex === 0 || (window.ZCR && window.ZCR.ZONES && window.ZCR.ZONES[zoneIndex] && window.ZCR.ZONES[zoneIndex].isSBBHub)) {
          return L({
            en: [
              "1) Walk to the SBB Bahnhof sign & press [E] to open the SBB Departure Board.",
              "2) Pick Tab [★ SPECIAL OPS & LEGENDS] -> [🏔️ GOTTHARD BUNKER] (auto-highlighted!).",
              "3) Board SBB IC2 Gotthard Express (Zürich HB -> Zug -> Altdorf -> Gotthard Bunker)!"
            ],
            zh: [
              "1) 走到 SBB 火车站牌按 [E] 打开出发时刻表。",
              "2) 选择分页【★ SPECIAL OPS & LEGENDS】->【🏔️ GOTTHARD BUNKER】（已自动高亮）。",
              "3) 乘坐 SBB IC2 圣哥达快车（苏黎世HB → 楚格 → 阿尔特多夫 → 地下碉堡）直达！"
            ],
            de: [
              "1) Am SBB-Bahnhof [E] drücken, um die Abfahrtstafel zu öffnen.",
              "2) Tab [★ SPECIAL OPS & LEGENDS] -> [🏔️ GOTTHARD BUNKER] wählen (markiert!).",
              "3) Mit SBB IC2 Gotthard Express direkt zum Bunker-Eingang fahren!"
            ]
          });
        }
        return L({
          en: [
            "1) From Zürich Bahnhofstrasse: Walk LEFT ◄ to ZÜRICH HB (or Tram [E] -> ZÜRICH HB).",
            "2) Enter ZÜRICH HB SBB Station [E] -> [★ SPECIAL OPS & LEGENDS] -> [🏔️ GOTTHARD BUNKER].",
            "3) Ride SBB IC2 south into the Gotthard Alps (or walk right from Altdorf SBB)!"
          ],
          zh: [
            "1) 从苏黎世班霍夫大街出发：向左走 ◄ 到【苏黎世 HB】（或电车进站去 HB）。",
            "2) 在苏黎世 HB 按 [E] 进站 -> 【★ SPECIAL OPS & LEGENDS】 -> 【🏔️ GOTTHARD BUNKER】。",
            "3) 乘 SBB IC2 南下圣哥达山脉（或从阿尔特多夫 Altdorf SBB 向右步行）进入山体碉堡！"
          ],
          de: [
            "1) Ab Bahnhofstrasse: Links ◄ zum ZÜRICH HB (oder Tram [E] -> ZÜRICH HB).",
            "2) Am ZÜRICH HB [E] -> [★ SPECIAL OPS & LEGENDS] -> [🏔️ GOTTHARD BUNKER].",
            "3) Mit SBB IC2 in den Gotthard (oder ab Altdorf SBB rechts gehen)!"
          ]
        });
      },
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.bunker : null;
        if (op && op.completed) {
          return L({
            en: "✅ OP REDUIT COMPLETE! Gotthard Bunker reclaimed (+15 DEF)! Open Mission Guide [B]!",
            zh: "✅ 圣哥达地下碉堡已收复（+15 永久防御）！按 [B] 打开任务指南选择下个行动！",
            de: "✅ OP REDUIT ERLEDIGT! Gotthard-Bunker gesichert (+15 DEF)! Missions-Guide [B]!"
          });
        }
        if (st.zoneIndex === 72) {
          if (!op || !op.gate1Open) {
            return L({
              en: "🏔️ BUNKER SECTOR 1: Clear terrorists & sentry turret, then press [E] at Blast Door #1!",
              zh: "🏔️ 碉堡第1舱室：清空恐怖分子与机枪塔，然后按 [E] 开启 1号防爆钢门！",
              de: "🏔️ BUNKER SEKTOR 1: Gegner & Geschütz räumen, dann [E] an Panzertor #1!"
            });
          }
          if (!op.gate2Open) {
            return L({
              en: "🏔️ BUNKER SECTOR 2: Clear Armory breachers & turrets, then press [E] at Blast Door #2!",
              zh: "🏔️ 碉堡第2舱室（军械库）：清空重装敌人与机枪塔，按 [E] 开启 2号防爆钢门！",
              de: "🏔️ BUNKER SEKTOR 2: Munitionsdepot räumen, dann [E] an Panzertor #2!"
            });
          }
          if (!op.bossDefeated) {
            return L({
              en: "🏔️ BUNKER VAULT: Defeat IRON KOMMANDANT & guards in the Deep Command Vault!",
              zh: "🏔️ 碉堡指挥室：击败头目【钢铁司令 IRON KOMMANDANT】及守卫！",
              de: "🏔️ KOMMANDOBUNKER: IRON KOMMANDANT & Wachen besiegen!"
            });
          }
          return L({
            en: "🏔️ BUNKER VAULT: Press [E] at the Redoubt Command Terminal (right) to secure the bunker!",
            zh: "🏔️ 碉堡指挥室：向右走到发光的【国家堡垒终端】按 [E] 完成收复！",
            de: "🏔️ KOMMANDOBUNKER: Am Réduit-Terminal [E] drücken, um den Bunker zu sichern!"
          });
        }
        const z = window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES[st.zoneIndex] : null;
        if (z && z.isSBBHub) {
          return L({
            en: "🏔️ OP REDUIT: Enter SBB Station [E] -> [★ SPECIAL OPS] -> GOTTHARD ALPINE BUNKER!",
            zh: "🏔️ 地下碉堡任务：进入 SBB 火车站 [E] -> 【★ SPECIAL OPS】 -> 【圣哥达地下碉堡】！",
            de: "🏔️ OP REDUIT: SBB-Bahnhof [E] -> [★ SPECIAL OPS] -> GOTTHARD BUNKER!"
          });
        }
        return L({
          en: "🏔️ OP REDUIT: Walk LEFT ◄ to ZÜRICH HB (or Tram [E] -> HB), then SBB to GOTTHARD BUNKER!",
          zh: "🏔️ 地下碉堡任务：向左走 ◄ 去【苏黎世 HB】（或乘电车去 HB），乘 SBB 前往圣哥达碉堡！",
          de: "🏔️ OP REDUIT: Links ◄ zum ZÜRICH HB (oder Tram [E]), dann per SBB zum GOTTHARD BUNKER!"
        });
      }
    },
    {
      id: "op_airbase",
      opKey: "airbase",
      targetZoneId: 69,
      canton: "BE",
      rewardChf: 750,
      rewardLevels: 1,
      icon: "✈️",
      shortTitle: {
        en: "OP SKYSHIELD: JET DOGFIGHT",
        zh: "空战行动：迈林根战机拦截",
        de: "OP SKYSHIELD: JET-LUFTKAMPF"
      },
      subTag: {
        en: "Meiringen Air Base (BE) • Fighter Jet",
        zh: "迈林根空军基地(BE) • 免费战斗机",
        de: "Flugplatz Meiringen (BE) • Kampfjet"
      },
      codeName: {
        en: "✈️ OP SKYSHIELD: MEIRINGEN",
        zh: "✈️ 天盾行动：迈林根空军基地空战",
        de: "✈️ OP SKYSHIELD: MEIRINGEN"
      },
      title: {
        en: "SCRAMBLE SWISS FIGHTER JET — INTERCEPT HOSTILE SQUADRON!",
        zh: "驾驶瑞士空军战斗机升空 —— 拦截击落敌军空袭机群！",
        de: "SCHWEIZER KAMPFJET STARTEN — FEINDSTAFFEL ABFANGEN!"
      },
      giver: {
        en: "SWISS AIR FORCE COMMAND (ZÜRICH -> MEIRINGEN, BE)",
        zh: "瑞士空军防空司令部（苏黎世 → 迈林根）",
        de: "SCHWEIZER LUFTWAFFE (ZÜRICH -> MEIRINGEN, BE)"
      },
      rewardLabel: {
        en: "+CHF 1,200 • +1 LV • BE SEAL",
        zh: "+CHF 1,200 • +1级 • BE州徽",
        de: "+CHF 1'200 • +1 STUFE • BE-SIEGEL"
      },
      getChecklist: (story, player) => {
        const op = story && story.specialOps ? story.specialOps.airbase : null;
        const jDone = op ? Math.min(op.jetsRequired, op.jetsDowned) : 0;
        const jReq = op ? op.jetsRequired : 12;
        const allDone = Boolean(op && op.completed);
        return [
          {
            done: allDone || Boolean(player && player.inFighterJet) || jDone > 0,
            text: L({
              en: "Scramble the FREE Swiss Air Force Fighter Jet [E/F] at Meiringen Cavern Hangar",
              zh: "在迈林根岩洞机库按 [E/F] 免费驾驶瑞士空军战斗机升空",
              de: "Am Kavernen-Hangar in Meiringen [E/F] gratis den Schweizer Kampfjet starten"
            })
          },
          {
            done: allDone || jDone >= jReq,
            text: L({
              en: `Fly through the 3-Sector Alpine Canyon & Boost Rings, downing Viper Jets (${jDone}/${jReq})`,
              zh: `飞越三段阿尔卑斯峡谷与加速环，用 [J] 机炮与 [K] 导弹击落敌机 (${jDone}/${jReq})`,
              de: `Durch alle 3 Alpen-Sektoren & Boost-Ringe fliegen & Jets abschiessen (${jDone}/${jReq})`
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => {
        if (zoneIndex === 69) {
          return L({
            en: [
              "✓ ARRIVED AT MEIRINGEN SWISS AIR FORCE BASE (3-SECTOR 6.8KM ALPINE CORRIDOR)!",
              "• Press [E / F] by the parked Swiss Fighter Jet (or walk right onto the runway) to take off!",
              "• Fly through golden Boost Rings, grab aerial ? supply drops & down 12 enemy jets + Ace Boss!"
            ],
            zh: [
              "✓ 已抵达【瑞士空军迈林根基地 — 三段 6.8km 超长阿尔卑斯空战走廊】！",
              "• 靠近战斗机按 [E / F]（或向右走上跑道）免费起飞！",
              "• 穿过金色空中加速环、撞击空中 ? 补给箱，击落 12 架敌机与王牌队长！"
            ],
            de: [
              "✓ AM MILITÄRFLUGPLATZ MEIRINGEN (3-SEKTOREN ALPEN-KORRIDOR) ANGEKOMMEN!",
              "• Am Kampfjet [E / F] drücken (oder rechts auf die Piste gehen) zum Abheben!",
              "• Durch Boost-Ringe fliegen & 12 Feindjets + Ace-Boss mit [J]/[K] abschiessen!"
            ]
          });
        }
        return L({
          en: [
            "1) Walk LEFT ◄ to ZÜRICH HB SBB Station [E] (or use any Swiss SBB Hub).",
            "2) Open Tab [★ SPECIAL OPS & LEGENDS] -> [MEIRINGEN AIR BASE] (auto-highlighted!).",
            "3) Ride Zentralbahn / SBB Brünig Line directly to the Swiss Air Force rock cavern!"
          ],
          zh: [
            "1) 向左前往【苏黎世 HB】火车站按 [E]（或任意瑞士 SBB 火车站）。",
            "2) 打开分页【★ SPECIAL OPS & LEGENDS】->【MEIRINGEN AIR BASE】（已自动高亮）。",
            "3) 乘瑞士铁路直达阿尔卑斯山岩洞空军基地，免费驾驶战斗机空战！"
          ],
          de: [
            "1) Zum ZÜRICH HB [E] (oder jedem Schweizer SBB-Bahnhof) gehen.",
            "2) Tab [★ SPECIAL OPS & LEGENDS] -> [MEIRINGEN AIR BASE] wählen (markiert!).",
            "3) Per Zentralbahn direkt zur Schweizer Luftwaffen-Felskaverne fahren!"
          ]
        });
      },
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.airbase : null;
        if (op && op.completed) {
          return L({
            en: "✅ OP SKYSHIELD COMPLETE! Swiss skies secured! Open Mission Guide [B]!",
            zh: "✅ 迈林根空战拦截任务完成！按 [B] 打开任务指南选择下个任务！",
            de: "✅ OP SKYSHIELD ERLEDIGT! Luftraum gesichert! Missions-Guide [B]!"
          });
        }
        const jDone = op ? Math.min(op.jetsRequired, op.jetsDowned) : 0;
        const jReq = op ? op.jetsRequired : 5;
        if (st.zoneIndex === 69) {
          return L(
            st.inFighterJet
              ? {
                  en: `✈️ SKYSHIELD DOGFIGHT: [J] Cannon • [K] Guided Missile — Shoot down enemy jets (${jDone}/${jReq})!`,
                  zh: `✈️ 阿尔卑斯空战：[J] 航炮 • [K] 导弹 — 击落敌机 (${jDone}/${jReq})！`,
                  de: `✈️ LUFTKAMPF: [J] Kanone • [K] Rakete — Feindjets abschiessen (${jDone}/${jReq})!`
                }
              : {
                  en: `✈️ OP SKYSHIELD: Press [E/F] at the FREE Swiss Fighter Jet (or walk ►) — (${jDone}/${jReq} downed)!`,
                  zh: `✈️ 空战任务：走到免费战斗机旁按 [E/F] 或向右起飞 — 已击落 (${jDone}/${jReq})！`,
                  de: `✈️ OP SKYSHIELD: Beim GRATIS Kampfjet [E/F] drücken oder rechts ► gehen (${jDone}/${jReq})!`
                }
          );
        }
        return L({
          en: "✈️ OP SKYSHIELD: Enter ZÜRICH HB / SBB Station [E] -> [★ SPECIAL OPS] -> MEIRINGEN AIR BASE!",
          zh: "✈️ 空战任务：进入苏黎世 HB / SBB 车站 [E] -> 【★ SPECIAL OPS】 -> 【迈林根空军基地】！",
          de: "✈️ OP SKYSHIELD: ZÜRICH HB / SBB [E] -> [★ SPECIAL OPS] -> MEIRINGEN AIR BASE!"
        });
      }
    },
    {
      id: "op_tank_battle",
      opKey: "tankBattle",
      targetZoneId: 140,
      canton: "BE",
      rewardChf: 1100,
      rewardLevels: 1,
      icon: "🛡️",
      shortTitle: {
        en: "TANK BATTLE ARENA",
        zh: "坦克大战 • 装甲阵地决战",
        de: "PANZERSCHLACHT-ARENA"
      },
      subTag: {
        en: "Thun Tank Arena (BE) • 12 Enemy Tanks",
        zh: "图恩装甲演习场(BE) • 12辆敌军坦克",
        de: "Thun Panzer-Arena (BE) • 12 Panzer"
      },
      codeName: {
        en: "🛡️ OPERATION TANK BATTLE",
        zh: "🛡️ 经典坦克大战：图恩红砖碉堡装甲阵地",
        de: "🛡️ OPERATION PANZERSCHLACHT THUN"
      },
      title: {
        en: "ROLL OUT IN YOUR BATTLE TANK — BLAST BRICK WALLS & 12 ENEMY TANKS!",
        zh: "驾驶免费装甲坦克 —— 轰碎红砖碉堡、守卫金鹰基地并全歼12辆敌军坦克！",
        de: "MIT DEM PANZER AUSFAHREN — ZIEGELMAUERN & 12 FEINDPANZER ZERSTÖREN!"
      },
      giver: {
        en: "SWISS ARMORED CORPS (THUN PROVING GROUND)",
        zh: "瑞士陆军图恩装甲旅指挥部",
        de: "SCHWEIZER PANZERTRUPPEN (THUN)"
      },
      rewardLabel: {
        en: "+CHF 1,100 • +1 LEVEL • TANK ACE MEDAL",
        zh: "+CHF 1,100 • +1级 • 装甲王牌勋章",
        de: "+CHF 1'100 • +1 STUFE • PANZER-ASS"
      },
      getChecklist: (story) => {
        const op = story && story.specialOps ? story.specialOps.tankBattle : null;
        const doneT = op ? Math.min(op.tanksRequired, op.tanksDestroyed) : 0;
        const reqT = op ? op.tanksRequired : 12;
        return [
          {
            done: Boolean(op && op.completed),
            text: L({
              en: "Travel via SBB / Rega [E] -> [★ SPECIAL OPS & ARCADE] -> 🛡️ TANK BATTLE ARENA (or walk right from Thun)",
              zh: "在任意 SBB 车站 / 🚁 Rega 按 [E] -> 【★ 特战任务与街机副本】 -> 【🛡️ 坦克大战 • 装甲要塞】",
              de: "Per SBB / Rega [E] -> [★ SPEZIAL-OPS & ARCADE] -> 🛡️ PANZERSCHLACHT-ARENA reisen"
            })
          },
          {
            done: doneT >= reqT || Boolean(op && op.completed),
            text: L({
              en: `Board the FREE Battle Tank [E/F] and destroy all enemy tanks (${doneT}/${reqT}) while blasting brick walls!`,
              zh: `按 [E/F] 或向右直接驾驶免费坦克，轰穿红砖碉堡并击毁全部敌军坦克 (${doneT}/${reqT})！`,
              de: `GRATIS Kampfpanzer besteigen [E/F] & alle Feindpanzer zerstören (${doneT}/${reqT})!`
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => {
        if (zoneIndex === 140) {
          return L({
            en: [
              "✓ ARRIVED AT THUN BATTLE CITY TANK ARENA!",
              "• Press [E/F] or walk RIGHT ► to deploy in your FREE Armored Battle Tank!",
              "• [J / Left-Click] 120mm Cannon (blasts red brick walls & enemy tanks) • [K] Coaxial MG!"
            ],
            zh: [
              "✓ 已抵达【坦克大战 • 图恩红砖装甲要塞】！",
              "• 按 [E/F] 或向右驶出即免费驾驶【重装主战坦克】！",
              "• [J / 左键] 120mm 穿甲主炮（轰碎红砖墙与敌军坦克）• [K] 并列机枪扫射！"
            ],
            de: [
              "✓ IN DER PANZERSCHLACHT-ARENA THUN ANGEKOMMEN!",
              "• [E/F] drücken oder RECHTS ► rollen für den GRATIS Kampfpanzer!",
              "• [J / Linksklick] 120mm-Kanone (sprengt Ziegelmauern & Panzer) • [K] MG!"
            ]
          });
        }
        return L({
          en: [
            "1) Enter any SBB Station or 🚁 Rega Helipad [E].",
            "2) Open tab [★ SPECIAL OPS & ARCADE] -> select [🛡️ TANK BATTLE ARENA].",
            "3) Or walk RIGHT ► directly from Thun / Schloss (Zone 77)!"
          ],
          zh: [
            "1) 进入任意 SBB 火车站或 🚁 Rega 停机坪 [E]。",
            "2) 切换到【★ 特战任务与街机副本】分页，选择【🛡️ 坦克大战 • 装甲要塞】。",
            "3) 也可从【图恩城堡 THUN (77)】直接向右步行进入！"
          ],
          de: [
            "1) Beliebigen SBB-Bahnhof oder 🚁 Rega-Landeplatz betreten [E].",
            "2) Tab [★ SPEZIAL-OPS & ARCADE] -> [🛡️ PANZERSCHLACHT-ARENA] wählen."
          ]
        });
      },
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.tankBattle : null;
        if (op && op.completed) {
          return L({
            en: "✅ TANK BATTLE COMPLETE! All 12 enemy tanks destroyed (+CHF 1,100)! Open Mission Guide [B]!",
            zh: "✅ 坦克大战全胜通关！12辆敌军坦克全歼 (+CHF 1,100)！按 [B] 打开任务指南！",
            de: "✅ PANZERSCHLACHT GEWONNEN! Alle 12 Panzer besiegt (+CHF 1'100)!"
          });
        }
        const tDone = op ? Math.min(op.tanksRequired, op.tanksDestroyed) : 0;
        const tReq = op ? op.tanksRequired : 12;
        if (st.zoneIndex === 140) {
          return L(
            st.inTank
              ? {
                  en: `🛡️ TANK BATTLE: [J] 120mm Cannon • [K] MG — Blast brick walls & enemy tanks (${tDone}/${tReq})!`,
                  zh: `🛡️ 坦克大战：[J] 120mm主炮 • [K] 机枪 — 轰碎红砖碉堡、全歼敌坦 (${tDone}/${tReq})！`,
                  de: `🛡️ PANZERSCHLACHT: [J] Kanone • [K] MG — Feindpanzer zerstören (${tDone}/${tReq})!`
                }
              : {
                  en: `🛡️ TANK BATTLE: Board FREE Battle Tank [E/F] or walk ► — (${tDone}/${tReq} destroyed)!`,
                  zh: `🛡️ 坦克大战：按 [E/F] 驾驶免费坦克或向右驶入战场 — 已击毁 (${tDone}/${tReq})！`,
                  de: `🛡️ PANZERSCHLACHT: GRATIS Panzer besteigen [E/F] oder rechts ► (${tDone}/${tReq})!`
                }
          );
        }
        return L({
          en: "🛡️ TANK BATTLE: Enter SBB / Rega [E] -> [★ SPECIAL OPS & ARCADE] -> 🛡️ TANK BATTLE ARENA!",
          zh: "🛡️ 坦克大战：进入 SBB 车站 / Rega [E] -> 【★ 特战任务与街机副本】 -> 【🛡️ 坦克大战 • 装甲要塞】！",
          de: "🛡️ PANZERSCHLACHT: SBB / Rega [E] -> [★ SPEZIAL-OPS & ARCADE] -> 🛡️ PANZERSCHLACHT-ARENA!"
        });
      }
    },
    {
      id: "op_zombie_lawn",
      opKey: "zombieLawn",
      targetZoneId: 141,
      canton: "ZH",
      rewardChf: 1200,
      rewardLevels: 1,
      icon: "🌻",
      shortTitle: {
        en: "BOTANICAL LAWN DEFENSE",
        zh: "植物大战僵尸 • 花园草坪保卫战",
        de: "GARTEN-VERTEIDIGUNG VS. ZOMBIES"
      },
      subTag: {
        en: "Zürich Botanical Lawn (ZH) • 18 Zombies",
        zh: "苏黎世植物园草坪(ZH) • 18只僵尸",
        de: "Zürich Botanischer Garten • 18 Zombies"
      },
      codeName: {
        en: "🌻 BOTANICAL LAWN VS. ZOMBIES",
        zh: "🌻 植物大战僵尸：苏黎世植物园草坪尸潮防卫战",
        de: "🌻 BOTANISCHER GARTEN VS. ZOMBIES"
      },
      title: {
        en: "DEFEND THE CHALET LAWN! FIGHT 18 ZOMBIES WITH PEASHOOTERS, SUNFLOWERS & LAWNMOWERS!",
        zh: "守卫瑞士木屋草坪！收集阳光种植豌豆射手/寒冰射手/坚果墙，亲手痛击18只僵尸！",
        de: "VERTEIDIGE DEN RASEN! BESIEGE 18 ZOMBIES MIT ERBSENKANONEN & RASENMÄHERN!"
      },
      giver: {
        en: "CRAZY HEIRI • ZÜRICH BOTANICAL GARDENER",
        zh: "疯狂老海里 • 苏黎世植物园园丁",
        de: "GÄRTNER HEIRI • BOTANISCHER GARTEN ZÜRICH"
      },
      rewardLabel: {
        en: "+CHF 1,200 • +1 LEVEL • GOLDEN SUNFLOWER",
        zh: "+CHF 1,200 • +1级 • 黄金向日葵勋章",
        de: "+CHF 1'200 • +1 STUFE • SONNENBLUME"
      },
      getChecklist: (story) => {
        const op = story && story.specialOps ? story.specialOps.zombieLawn : null;
        const doneZ = op ? Math.min(op.zombiesRequired, op.zombiesDefeated) : 0;
        const reqZ = op ? op.zombiesRequired : 18;
        return [
          {
            done: Boolean(op && op.completed),
            text: L({
              en: "Travel via Tram / SBB / Rega [E] -> [★ SPECIAL OPS & ARCADE] -> 🌻 BOTANICAL LAWN DEFENSE (or walk right from Zoo Zürich!)",
              zh: "在任意车站按 [E] -> 【★ 特战任务与街机副本】 -> 【🌻 植物大战僵尸 • 植物园】（或从苏黎世动物园向右直走！）",
              de: "Per Tram / SBB [E] -> [★ SPEZIAL-OPS & ARCADE] -> 🌻 GARTEN-VERTEIDIGUNG (oder rechts ab Zoo Zürich!)"
            })
          },
          {
            done: doneZ >= reqZ || Boolean(op && op.completed),
            text: L({
              en: `Collect ☀️ Sun Orbs, plant Peashooters/Frost Peas/Wall-Nuts [E], and defeat all 18 zombies (${doneZ}/${reqZ})!`,
              zh: `收集草坪 ☀️ 阳光，在土坑按 [E] 种下豌豆射手/寒冰射手/坚果墙，亲手击败全部僵尸 (${doneZ}/${reqZ})！`,
              de: `Sammle ☀️ Sonne, pflanze Erbsenkanonen [E] & besiege alle 18 Zombies (${doneZ}/${reqZ})!`
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => {
        if (zoneIndex === 141) {
          return L({
            en: [
              "✓ ARRIVED AT ZÜRICH BOTANICAL LAWN DEFENSE!",
              "• Walk over glowing ☀️ Sun Orbs to harvest Sun Energy + MP!",
              "• Stand on glowing garden plots & press [E] to plant Peashooters / Frost Peas / Wall-Nuts — and fight zombies directly!"
            ],
            zh: [
              "✓ 已抵达【植物大战僵尸 • 苏黎世植物园草坪】！",
              "• 走过发光的 ☀️ 阳光球收集阳光能量与法力！",
              "• 站在发光花盆土坑旁按 [E] 种下豌豆射手 / 寒冰射手 / 坚果墙，同时用英雄招式痛击僵尸群！"
            ],
            de: [
              "✓ IM BOTANISCHEN GARTEN ZÜRICH ANGEKOMMEN!",
              "• Sammle ☀️ Sonnenkugeln ein & pflanze Verteidiger auf den Beeten [E]!",
              "• Kämpfe direkt gegen die 18 Zombies — Rasenmäher sichern die Veranda!"
            ]
          });
        }
        return L({
          en: [
            "1) Enter any Tram / SBB Station [E] -> tab [★ SPECIAL OPS & ARCADE] -> [🌻 BOTANICAL LAWN DEFENSE].",
            "2) Or walk RIGHT ► straight out of Zoo Zürich (Zone 29)!"
          ],
          zh: [
            "1) 进入任意电车/火车站 [E] -> 【★ 特战任务与街机副本】 -> 【🌻 植物大战僵尸 • 植物园】。",
            "2) 也可从【苏黎世动物园 ZOO ZÜRICH (29)】直接向右步行进入！"
          ],
          de: [
            "1) Tram / SBB [E] -> Tab [★ SPEZIAL-OPS & ARCADE] -> [🌻 GARTEN-VERTEIDIGUNG].",
            "2) Oder direkt ab Zoo Zürich (29) RECHTS ► gehen!"
          ]
        });
      },
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.zombieLawn : null;
        if (op && op.completed) {
          return L({
            en: "✅ BOTANICAL LAWN DEFENSE COMPLETE! Lawn saved & all 18 zombies defeated (+CHF 1,200)! Open Guide [B]!",
            zh: "✅ 植物大战僵尸大获全胜！草坪守卫成功、18只僵尸全灭 (+CHF 1,200)！按 [B] 打开任务指南！",
            de: "✅ GARTEN GERETTET! Alle 18 Zombies besiegt (+CHF 1'200)! Guide [B]!"
          });
        }
        const zDone = op ? Math.min(op.zombiesRequired, op.zombiesDefeated) : 0;
        const zReq = op ? op.zombiesRequired : 18;
        if (st.zoneIndex === 141) {
          return L({
            en: `🌻 LAWN DEFENSE: Fight Zombies (${zDone}/${zReq}) • Collect ☀️ Sun • Stand on soil plots & press [E] to Plant!`,
            zh: `🌻 植物大战僵尸：痛击僵尸 (${zDone}/${zReq}) • 拾取 ☀️ 阳光 • 站在发光土坑按 [E] 种植豌豆/寒冰/坚果！`,
            de: `🌻 GARTEN VS. ZOMBIES: Zombies besiegen (${zDone}/${zReq}) • ☀️ Sonne sammeln • [E] Pflanzen!`
          });
        }
        return L({
          en: "🌻 LAWN DEFENSE: Enter Station [E] -> [★ SPECIAL OPS & ARCADE] -> 🌻 BOTANICAL LAWN DEFENSE!",
          zh: "🌻 植物大战僵尸：进入车站 [E] -> 【★ 特战任务与街机副本】 -> 【🌻 植物大战僵尸 • 植物园】！",
          de: "🌻 GARTEN VS. ZOMBIES: Station [E] -> [★ SPEZIAL-OPS & ARCADE] -> 🌻 GARTEN-VERTEIDIGUNG!"
        });
      }
    },
    {
      id: "op_cern",
      opKey: "cern",
      targetZoneId: 14,
      canton: "GE",
      rewardChf: 700,
      rewardLevels: 1,
      icon: "⚛️",
      shortTitle: {
        en: "OP ANTIMATTER: CERN LAB",
        zh: "反物质危机：保卫CERN对撞机",
        de: "OP ANTIMATERIE: CERN-LABOR"
      },
      subTag: {
        en: "CERN Meyrin (GE) • Collider Defense",
        zh: "日内瓦CERN(GE) • 反物质封锁",
        de: "CERN Meyrin (GE) • Teilchen-Tresor"
      },
      codeName: {
        en: "⚛️ OP ANTIMATTER: CERN GENÈVE",
        zh: "⚛️ 反物质行动：保卫日内瓦 CERN 粒子对撞机",
        de: "⚛️ OP ANTIMATERIE: CERN GENF"
      },
      title: {
        en: "STOP THE CERN ANTIMATTER RAID & LOCK DOWN THE LHC VAULT!",
        zh: "粉碎日内瓦 CERN 恐怖突袭 —— 锁定大型强子对撞机反物质金库！",
        de: "CERN ANTIMATERIE-ÜBERFALL STOPPEN & LHC-TRESOR SPERREN!"
      },
      giver: {
        en: "CERN PHYSICS DIRECTORATE (ZÜRICH -> GENÈVE)",
        zh: "欧洲核子研究中心 CERN 指挥部（苏黎世 → 日内瓦）",
        de: "CERN DIREKTION (ZÜRICH -> GENF)"
      },
      rewardLabel: {
        en: "+CHF 700 • +1 LV • +25 MAX MP",
        zh: "+CHF 700 • +1级 • +25法力上限",
        de: "+CHF 700 • +1 STUFE • +25 MAX MP"
      },
      getChecklist: (story) => {
        const op = story && story.specialOps ? story.specialOps.cern : null;
        const done = Boolean(op && (op.consoleSecured || op.completed));
        return [
          {
            done,
            text: L({
              en: "Travel via SBB IC1 from Zürich HB -> Genève Cornavin, then Walk Right / Tram 18 -> CERN",
              zh: "从苏黎世 HB 乘 SBB IC1 前往【日内瓦 GENÈVE CORNAVIN】，向右走或乘 18路电车赴【CERN】",
              de: "Per SBB IC1 ab Zürich HB -> Genève Cornavin, dann rechts gehen / Tram 18 -> CERN"
            })
          },
          {
            done,
            text: L({
              en: "Defeat the Terrorist Raid Squad & Robo-Hounds near the Large Hadron Collider",
              zh: "击败企图窃取反物质的恐怖分子突袭小队与机械猎犬",
              de: "Terroristen-Kommando & Robo-Hunde am Large Hadron Collider besiegen"
            })
          },
          {
            done,
            text: L({
              en: "Press [E] at the glowing LHC Containment Console (x=1580) to lock the Antimatter Vault (+25 MP!)",
              zh: "按 [E] 启动发光的【LHC 反物质封锁控制台】锁定金库（永久 +25 最大法力值！）",
              de: "An der LHC-Konsole (x=1580) [E] drücken, um den Tresor zu sperren (+25 MAX MP!)"
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => {
        if (zoneIndex === 14) {
          return L({
            en: [
              "✓ ARRIVED AT CERN (LARGE HADRON COLLIDER, GENÈVE)!",
              "• Defeat the Terrorist Raid Squad guarding the collider floor.",
              "• Walk to the glowing LHC Containment Console (x=1580) & press [E] to lock down the vault!"
            ],
            zh: [
              "✓ 已抵达【日内瓦 CERN 大型强子对撞机】！",
              "• 击败实验室内的恐怖突袭小队与机械守卫。",
              "• 走到发光的【LHC 反物质封锁控制台 (x=1580)】按 [E] 锁定反物质金库！"
            ],
            de: [
              "✓ AM CERN (LARGE HADRON COLLIDER, GENF) ANGEKOMMEN!",
              "• Besiege den Terroristen-Trupp in der Beschleunigerhalle.",
              "• Drücke [E] an der LHC-Sicherheitskonsole (x=1580)!"
            ]
          });
        }
        if (zoneIndex === 13) {
          return L({
            en: [
              "1) You are in GENÈVE CORNAVIN! Walk RIGHT ► directly to CERN (or board TPG Tram 18 [E]).",
              "2) Clear the terrorist raid team & press [E] at the LHC Containment Console!",
              "3) Reward: +CHF 700, +1 Level, +25 Max MP & Canton GE Liberation!"
            ],
            zh: [
              "1) 你已在日内瓦科尔纳万！直接向右步行 ► 或乘 TPG 18路电车 [E] 前往【CERN】！",
              "2) 清剿恐怖小队并在 LHC 封锁控制台按 [E] 锁定反物质！",
              "3) 奖励：+CHF 700、+1等级、+25 法力上限与日内瓦州 GE 徽章！"
            ],
            de: [
              "1) Du bist in GENÈVE CORNAVIN! Gehe RECHTS ► zum CERN (oder TPG Tram 18 [E]).",
              "2) Räume die Halle & drücke [E] an der LHC-Konsole!",
              "3) Belohnung: +CHF 700, +1 Stufe, +25 Max MP & Kanton GE!"
            ]
          });
        }
        return L({
          en: [
            "1) From Zürich HB SBB Station [E], pick [GE / VD / VS (WEST)] -> [GENÈVE CORNAVIN] (SBB IC1).",
            "2) In Genève Cornavin, walk RIGHT ► (or ride TPG Tram 18 [E]) directly to CERN.",
            "3) Clear terrorists & activate the LHC Containment Console [E]!"
          ],
          zh: [
            "1) 在苏黎世 HB 火车站按 [E]，选【GE / VD / VS (WEST)】→【GENÈVE CORNAVIN】（SBB IC1）。",
            "2) 抵达日内瓦后向右步行 ► 或乘 18路电车 [E] 直达【CERN 粒子对撞机】。",
            "3) 击败突袭敌军并在 LHC 控制台按 [E] 完成封锁！"
          ],
          de: [
            "1) Ab Zürich HB [E] -> Tab [GE / VD / VS (WEST)] -> [GENÈVE CORNAVIN] (SBB IC1).",
            "2) In Genf RECHTS ► gehen oder TPG Tram 18 [E] zum CERN nehmen.",
            "3) Gegner besiegen & LHC-Konsole [E] aktivieren!"
          ]
        });
      },
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.cern : null;
        if (op && op.completed) {
          return L({
            en: "✅ OP ANTIMATTER COMPLETE! CERN vault locked (+25 Max MP)! Open Mission Guide [B]!",
            zh: "✅ CERN 反物质封锁完成（+25 最大法力）！按 [B] 打开任务指南！",
            de: "✅ OP ANTIMATERIE ERLEDIGT! CERN-Tresor gesichert (+25 Max MP)! Guide [B]!"
          });
        }
        if (st.zoneIndex === 14) {
          return L({
            en: "⚛️ OP ANTIMATTER: Clear guards at CERN & press [E] at the glowing LHC Containment Console!",
            zh: "⚛️ CERN 防卫战：清空周边敌军，然后走到发光的【LHC 控制台】按 [E] 锁定反物质！",
            de: "⚛️ OP ANTIMATERIE: Wachen am CERN besiegen & an der LHC-Konsole [E] drücken!"
          });
        }
        if (st.zoneIndex === 13) {
          return L({
            en: "⚛️ OP ANTIMATTER: Walk RIGHT ► from Genève Cornavin (or Tram 18 [E]) to CERN!",
            zh: "⚛️ CERN 任务：从日内瓦向右走 ► 或乘 18路电车 [E] 前往【CERN 实验室】！",
            de: "⚛️ OP ANTIMATERIE: Ab Genève Cornavin RECHTS ► (oder Tram 18 [E]) zum CERN!"
          });
        }
        return L({
          en: "⚛️ OP ANTIMATTER: At Zürich HB / SBB [E], ride SBB IC1 -> GENÈVE CORNAVIN -> CERN!",
          zh: "⚛️ CERN 任务：在苏黎世 HB / SBB 车站 [E] 乘 SBB IC1 去【日内瓦】→【CERN】！",
          de: "⚛️ OP ANTIMATERIE: Ab Zürich HB / SBB [E] per SBB IC1 -> GENÈVE CORNAVIN -> CERN!"
        });
      }
    },
    {
      id: "op_silicon_valley",
      opKey: "siliconValley",
      targetZoneId: 133,
      canton: "US",
      rewardChf: 3650,
      rewardLevels: 2,
      icon: "💻",
      shortTitle: {
        en: "OP CEREBRAL VALLEY: AI & a16z",
        zh: "硅谷风云：前沿AI、独角兽与a16z风投",
        de: "OP CEREBRAL VALLEY: KI & a16z"
      },
      subTag: {
        en: "SF Bay Area & Silicon Valley • 4 Stages",
        zh: "旧金山湾区与硅谷 • 4大主线+天使投资",
        de: "SF Bay Area & Silicon Valley • 4 Etappen"
      },
      codeName: {
        en: "💻 OP CEREBRAL VALLEY: SILICON VALLEY",
        zh: "💻 硅谷脑谷行动：前沿AI实验室、YC与a16z创投",
        de: "💻 OP CEREBRAL VALLEY: SILICON VALLEY"
      },
      title: {
        en: "CONQUER SILICON VALLEY: FRONTIER AI -> DEMO DAY -> a16z -> GPU FORGE!",
        zh: "称霸硅谷：守卫前沿AI权重 → YC路演 → 沙丘路a16z风投 → 锁定GPU晶圆库！",
        de: "SILICON VALLEY EROBERN: KI-LABS -> DEMO DAY -> a16z -> GPU-TRESOR!"
      },
      giver: {
        en: "DR. MAYA LIN (CEREBRAL VALLEY) & a16z SAND HILL RD",
        zh: "林博士（旧金山前沿AI）& 沙丘路 a16z 顶级风投",
        de: "DR. MAYA LIN (SF KI-LABS) & a16z SAND HILL ROAD"
      },
      rewardLabel: {
        en: "+CHF 3,650 • ANGEL VC • DRONE",
        zh: "+CHF 3,650 • 天使投资 • 战机无人机",
        de: "+CHF 3'650 • ANGEL-VC • DROHNE"
      },
      getChecklist: (story) => {
        const op = story && story.specialOps ? story.specialOps.siliconValley : null;
        const s1 = Boolean(op && op.aiLabDone);
        const s2 = Boolean(op && op.demoDayDone);
        const s3 = Boolean(op && op.a16zDone);
        const s4 = Boolean(op && (op.gpuVaultDone || op.completed));
        const angels = (op && op.angelInvestments) || 0;
        return [
          {
            done: s1,
            text: L({
              en: "Stage 1 (SF Frontier AI Labs #133): Secure 100K-GPU Model Weights [E] (+$350)",
              zh: "第1站（旧金山前沿AI实验室 #133）：保护10万卡模型权重 [E] (+$350)",
              de: "Etappe 1 (SF Frontier AI Labs #133): 100K-GPU Gewichte sichern [E] (+$350)"
            })
          },
          {
            done: s2,
            text: L({
              en: "Stage 2 (SoMa Incubator #134): Pitch at Startup Demo Day [E] (+$600 Seed Round)",
              zh: "第2站（SoMa 孵化器 #134）：参加创业 Demo Day 路演 [E] (+$600 种子轮)",
              de: "Etappe 2 (SoMa Incubator #134): Demo Day Pitch [E] (+$600 Seed-Runde)"
            })
          },
          {
            done: s3,
            text: L({
              en: `Stage 3 (Sand Hill Rd a16z #135): Close a16z Series A (+$1,200) & Angel Invest (${angels} deals)`,
              zh: `第3站（门洛帕克沙丘路 a16z #135）：拿下A轮融资 (+$1,200) 并体验天使投资（已投${angels}笔）`,
              de: `Etappe 3 (Sand Hill Rd a16z #135): a16z Series A (+$1'200) & Angel-Invest (${angels} Deals)`
            })
          },
          {
            done: s4,
            text: L({
              en: "Stage 4 (Santa Clara GPU Forge #138): Lock Exascale GPU Vault [E] (+$1,500 + Free Drone!)",
              zh: "第4站（圣克拉拉 GPU 铸造厂 #138）：锁定百亿亿次 GPU 晶圆金库 [E] (+$1,500 + 无人机！)",
              de: "Etappe 4 (Santa Clara GPU Forge #138): Exascale GPU-Tresor sperren [E] (+$1'500 + Drohne!)"
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => {
        const bayIds = new Set([22, 23, 132, 133, 134, 135, 136, 137, 138, 139]);
        if (bayIds.has(zoneIndex)) {
          return L({
            en: [
              "✓ IN SF BAY AREA & SILICON VALLEY! Use BART, Caltrain Electric, Waymo or walk street-to-street!",
              "• Walk/Ride East-South: SFO (22) -> Golden Gate (132) -> AI Labs (133) -> SoMa YC (134) -> Palo Alto (136)",
              "• -> a16z Sand Hill Rd (135) -> Mountain View Big Tech (137) -> Cupertino (23) -> Santa Clara GPU (138)!"
            ],
            zh: [
              "✓ 已抵达【旧金山湾区与硅谷】！可自由乘坐 BART、Caltrain、Waymo 无人车或跨街步行！",
              "• 全线打通：SFO机场(22) → 金门大桥(132) → 前沿AI(133) → SoMa孵化器(134) → 斯坦福(136)",
              "• → 沙丘路 a16z(135) → 山景城大厂(137) → 库比蒂诺(23) → 圣克拉拉 GPU 晶圆库(138)！"
            ],
            de: [
              "✓ IN DER SF BAY AREA & IM SILICON VALLEY! Nutze BART, Caltrain, Waymo oder geh zu Fuss!",
              "• Korridor: SFO (22) -> Golden Gate (132) -> AI Labs (133) -> SoMa YC (134) -> Palo Alto (136)",
              "• -> a16z Sand Hill Rd (135) -> Mountain View Big Tech (137) -> Cupertino (23) -> Santa Clara GPU (138)!"
            ]
          });
        }
        return L({
          en: [
            "1) From Zürich HB [E], take SBB S16 -> FLUGHAFEN ZÜRICH (ZRH) (or any Int'l Airport).",
            "2) At ZRH Airport Gate [E], select [SF BAY & SILICON VALLEY] -> SFO AIRPORT (United Airlines).",
            "3) At SFO, board BART -> SF Frontier AI Labs (133) or Caltrain -> a16z Sand Hill Rd (135)!"
          ],
          zh: [
            "1) 从苏黎世 HB [E] 乘 SBB S16 前往【苏黎世机场 FLUGHAFEN ZÜRICH (ZRH)】（或任意国际机场）。",
            "2) 在机场登机口按 [E]，选择【SF BAY & SILICON VALLEY】分页飞往【旧金山 SFO】（美联航）。",
            "3) 抵达 SFO 后乘 BART 直达前沿 AI 实验室 (133)，或乘 Caltrain 直达沙丘路 a16z (135)！"
          ],
          de: [
            "1) Ab Zürich HB [E] per SBB S16 -> FLUGHAFEN ZÜRICH (ZRH) (oder anderer Int'l Airport).",
            "2) Am Airport-Gate [E] Tab [SF BAY & SILICON VALLEY] -> SFO AIRPORT (United Airlines).",
            "3) Ab SFO per BART -> SF Frontier AI Labs (133) oder Caltrain -> a16z Sand Hill Rd (135)!"
          ]
        });
      },
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.siliconValley : null;
        if (op && op.completed) {
          return L({
            en: "✅ OP CEREBRAL VALLEY COMPLETE! Visit a16z Sand Hill Rd (#135) anytime to Angel Invest!",
            zh: "✅ 硅谷脑谷战役全通关！随时可回沙丘路 a16z (#135) 进行独角兽天使投资赚取巨额回报！",
            de: "✅ OP CEREBRAL VALLEY ERLEDIGT! Besuche a16z Sand Hill Rd (#135) jederzeit für Angel-Deals!"
          });
        }
        if (!op || !op.aiLabDone) {
          return L(
            st.zoneIndex === 133
              ? {
                  en: "🧠 SV 1/4: Talk to DR. MAYA LIN [E] or enter FRONTIER AI LAB HQ [E] to secure Model Weights!",
                  zh: "🧠 硅谷 1/4：与林博士对话 [E] 或进入【前沿AI实验室总部】保护10万卡模型权重！",
                  de: "🧠 SV 1/4: Sprich mit DR. MAYA LIN [E] oder betritt FRONTIER AI LAB HQ [E]!"
                }
              : {
                  en: "🧠 SV 1/4: Fly to SFO (22) & ride BART [E] to SF FRONTIER AI LABS (Cerebral Valley)!",
                  zh: "🧠 硅谷 1/4：飞抵旧金山 SFO (22)，乘 BART [E] 前往【旧金山前沿AI实验室】！",
                  de: "🧠 SV 1/4: Flieg nach SFO (22) & fahr per BART [E] zu SF FRONTIER AI LABS!"
                }
          );
        }
        if (!op.demoDayDone) {
          return L(
            st.zoneIndex === 134
              ? {
                  en: "🚀 SV 2/4: Enter SOUTH PARK INCUBATOR [E] & pitch at ★ Demo Day (+$600 Seed Round)!",
                  zh: "🚀 硅谷 2/4：进入【SoMa 创业孵化器】[E] 参加 ★ Demo Day 路演拿下种子轮 (+$600)！",
                  de: "🚀 SV 2/4: Im SOUTH PARK INCUBATOR [E] beim ★ Demo Day pitchen (+$600)!"
                }
              : {
                  en: "🚀 SV 2/4: Walk RIGHT ► or take BART/Caltrain [E] to SOMA STARTUPS / YC (#134)!",
                  zh: "🚀 硅谷 2/4：向右步行 ► 或乘 BART/Caltrain [E] 前往【SoMa 创业孵化器 YC】！",
                  de: "🚀 SV 2/4: Rechts ► gehen oder per BART/Caltrain [E] zu SOMA STARTUPS / YC!"
                }
          );
        }
        if (!op.a16zDone) {
          return L(
            st.zoneIndex === 135
              ? {
                  en: "💎 SV 3/4: Meet a16z PARTNERS [E] or enter SAND HILL RD VENTURE SALON [E] (+$1,200 & Angel VC)!",
                  zh: "💎 硅谷 3/4：与 a16z 合伙人对话 [E] 或进沙丘路风投沙龙拿下 A 轮融资与天使投资！",
                  de: "💎 SV 3/4: Triff die a16z PARTNER [E] oder betritt den SAND HILL RD SALON [E]!"
                }
              : {
                  en: "💎 SV 3/4: Ride CALTRAIN / WAYMO [E] south to a16z / SAND HILL RD (Menlo Park #135)!",
                  zh: "💎 硅谷 3/4：乘 Caltrain 或 Waymo [E] 南下门洛帕克【沙丘路 a16z 风投大道】！",
                  de: "💎 SV 3/4: Per CALTRAIN / WAYMO [E] nach a16z / SAND HILL RD (Menlo Park)!"
                }
          );
        }
        return L(
          st.zoneIndex === 138
            ? {
                en: "⚡ SV 4/4: Enter SANTA CLARA EXASCALE GPU VAULT [E] to lock the foundry (+CHF 1,500 + Drone)!",
                zh: "⚡ 硅谷 4/4：进入【圣克拉拉 GPU 铸造金库】[E] 完成封锁（+CHF 1,500 + 免费无人机）！",
                de: "⚡ SV 4/4: Im SANTA CLARA GPU VAULT [E] den Tresor sperren (+CHF 1'500 + Drohne)!"
              }
            : {
                en: "⚡ SV 4/4: Ride CALTRAIN / WAYMO [E] (past Big Tech & Cupertino) to SANTA CLARA GPU FORGE (#138)!",
                zh: "⚡ 硅谷 4/4：乘 Caltrain / Waymo [E] 经山景城大厂与库比蒂诺赴【圣克拉拉 GPU 铸造厂】！",
                de: "⚡ SV 4/4: Per CALTRAIN / WAYMO [E] weiter zur SANTA CLARA GPU FORGE (#138)!"
              }
        );
      }
    }
  ];

  // =========================================================================
  // DEDICATED LOCAL COUNTRY STORY MISSIONS — ALL 27 COUNTRIES & REGIONS!
  // Every country worldwide has its own authentic operation (defeat local
  // street squad, defeat Hero-Class Scene Leader, & visit a local venue/metro)!
  // =========================================================================
  const COUNTRY_MISSIONS_ANCHOR_PRE = true;
  // Append 3 brand-new 3D Special Ops (The Great Wall Defense, Mount Titlis Ski Slalom, First Cliff Paraglide) right into SPECIAL_MISSIONS!
  SPECIAL_MISSIONS.push(
    {
      id: "op_great_wall",
      opKey: "greatWall",
      targetZoneId: 153,
      canton: null,
      rewardChf: 1100,
      rewardLevels: 1,
      icon: "🏯",
      shortTitle: {
        en: "GREAT WALL BEACON DEFENSE",
        zh: "万里长城 • 点燃三座烽火台",
        de: "GROSSE MAUER: LEUCHTFEUER"
      },
      subTag: {
        en: "Badaling Great Wall (CN) • 3 Beacons",
        zh: "八达岭长城(CN) • 3座烽火台与激战",
        de: "Badaling Mauer (CN) • 3 Feuer"
      },
      codeName: {
        en: "🏯 OP GREAT WALL: BADALING",
        zh: "🏯 万里长城行动：点燃烽火击退强敌",
        de: "🏯 OP GROSSE MAUER: BADALING"
      },
      title: {
        en: "DEFEND THE GREAT WALL OF CHINA — IGNITE 3 SIGNAL BEACONS (烽火台)!",
        zh: "镇守万里长城八达岭 —— 击败突袭敌军并点燃 3 座古代烽火台！",
        de: "VERTEIDIGE DIE GROSSE MAUER — ENTZÜNDE 3 SIGNALFEUER!"
      },
      giver: {
        en: "BEIJING IMPERIAL HERITAGE GUARD (BADALING)",
        zh: "北京长城守卫指挥部（八达岭 / 慕田峪）",
        de: "PEKING MAUER-GARDE (BADALING)"
      },
      rewardLabel: {
        en: "+CHF 1,100 • +1 LV • CN HONOR",
        zh: "+CHF 1,100 • +1级 • 好汉勋章",
        de: "+CHF 1'100 • +1 STUFE • EHRENMEDAILLE"
      },
      getChecklist: (story) => {
        const op = story && story.specialOps ? story.specialOps.greatWall : null;
        const bDone = op && op.beaconsLit ? op.beaconsLit.size : 0;
        const rDone = op ? Math.min(op.raidersRequired || 6, op.raidersDefeated || 0) : 0;
        return [
          {
            done: Boolean(op && (op.completed || rDone >= (op.raidersRequired || 6))),
            text: L({
              en: `Defeat Syndicate Raiders along the Great Wall battlements (${rDone}/${(op && op.raidersRequired) || 6})`,
              zh: `在万里长城城墙上击退突袭敌军 (${rDone}/${(op && op.raidersRequired) || 6})`,
              de: `Besiege Angreifer auf der Grossen Mauer (${rDone}/${(op && op.raidersRequired) || 6})`
            })
          },
          {
            done: Boolean(op && (op.completed || bDone >= 3)),
            text: L({
              en: `Ignite all 3 glowing Watchtower Signal Beacons [E] along the Wall (${bDone}/3 lit)`,
              zh: `在沿线 3 座烽火台火盆按 [E] 点燃狼烟烽火 (${bDone}/3 已点燃)`,
              de: `Entzünde alle 3 Signalfeuer-Türme [E] auf der Mauer (${bDone}/3)`
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => L(
        zoneIndex === 153
          ? {
              en: ["✓ ON THE GREAT WALL OF CHINA!", "• Fight along the battlements & press [E] at all 3 glowing 烽火台 Signal Beacons!"],
              zh: ["✓ 已登上【万里长城八达岭】！", "• 沿城墙击退强敌，并在 3 座发光烽火台按 [E] 点燃狼烟！"],
              de: ["✓ AUF DER GROSSEN MAUER!", "• Besiege Gegner & entzünde alle 3 Leuchtfeuer [E]!"]
            }
          : {
              en: ["1) Click [▶ DEPLOY] in Mission Guide [B] -> Tab 2, or travel to Beijing -> Great Wall!"],
              zh: ["1) 在任务指南 [B] 第二页点击【▶ 前往】直达长城，或由北京八达岭高铁直达！"],
              de: ["1) Im Missions-Guide [B] Tab 2 auf [▶ START] klicken oder ab Peking anreisen!"]
            }
      ),
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.greatWall : null;
        if (op && op.completed) {
          return L({
            en: "✅ GREAT WALL DEFENDED! All 3 Beacons blazing! Open Mission Hub [B]!",
            zh: "✅ 万里长城守卫成功！三座烽火台狼烟冲天！按 [B] 切换下个任务！",
            de: "✅ GROSSE MAUER GESICHERT! Alle 3 Signalfeuer brennen!"
          });
        }
        const bDone = op && op.beaconsLit ? op.beaconsLit.size : 0;
        const rDone = op ? Math.min(op.raidersRequired || 6, op.raidersDefeated || 0) : 0;
        return L({
          en: `🏯 GREAT WALL DEFENSE: Raiders ${rDone}/${(op && op.raidersRequired) || 6} • 🔥 Signal Beacons [E] ${bDone}/3`,
          zh: `🏯 万里长城保卫战：击败敌军 ${rDone}/${(op && op.raidersRequired) || 6} • 🔥 点燃烽火台 [E] ${bDone}/3`,
          de: `🏯 GROSSE MAUER: Gegner ${rDone}/${(op && op.raidersRequired) || 6} • 🔥 Signalfeuer [E] ${bDone}/3`
        });
      }
    },
    {
      id: "op_alpine_ski",
      opKey: "alpineSki",
      targetZoneId: 8,
      canton: "OW",
      rewardChf: 800,
      rewardLevels: 1,
      icon: "⛷️",
      shortTitle: {
        en: "ALPINE SKI SLALOM CUP",
        zh: "阿尔卑斯高山滑雪回转赛",
        de: "ALPEN SKI-SLALOM CUP"
      },
      subTag: {
        en: "Mount Titlis / Tahoe • 6 Slalom Gates",
        zh: "铁力士雪山 / 太浩湖 • 6道旗门",
        de: "Titlis / Tahoe • 6 Slalom-Tore"
      },
      codeName: {
        en: "⛷️ OP ALPINE SLALOM",
        zh: "⛷️ 高山大回转竞速赛",
        de: "⛷️ OP ALPEN-SLALOM"
      },
      title: {
        en: "CARVE THE 3,020M ALPINE PISTE IN 3RD-PERSON CHASE — CLEAR ALL 6 SLALOM GATES!",
        zh: "第三人称追踪视角驰骋3,020米雪山 —— 滑行穿越全部 6 道大回转旗门！",
        de: "IN 3RD-PERSON-ANSICHT DURCH ALLE 6 ALPEN-SLALOM-TORE CARVEN!"
      },
      giver: {
        en: "TITLIS & TAHOE ALPINE SKI FEDERATION",
        zh: "瑞士铁力士 & 太浩湖高山滑雪联盟",
        de: "TITLIS & TAHOE SKI-VERBAND"
      },
      rewardLabel: {
        en: "+CHF 800 • +1 LV • FREE SKIS",
        zh: "+CHF 800 • +1级 • 赠滑雪装备",
        de: "+CHF 800 • +1 STUFE • GRATIS SKI"
      },
      getChecklist: (story) => {
        const op = story && story.specialOps ? story.specialOps.alpineSki : null;
        const gDone = op ? Math.min(6, op.gatesCleared || 0) : 0;
        return [
          {
            done: Boolean(op && (op.completed || gDone >= 6)),
            text: L({
              en: `Carve through all 6 Giant Slalom Gates on Mount Titlis (Zone 8) or Lake Tahoe (${gDone}/6)`,
              zh: `在铁力士雪山或太浩湖滑雪场穿越全部 6 道高山旗门 (${gDone}/6)`,
              de: `Fahre durch alle 6 Riesenslalom-Tore am Titlis oder Lake Tahoe (${gDone}/6)`
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => L(
        zoneIndex === 8 || zoneIndex === 144
          ? {
              en: ["✓ ON THE SNOWY ALPINE SKI PISTE!", "• Hold [D] + [SHIFT] to tuck & carve through all 6 red/blue Slalom Gates!"],
              zh: ["✓ 已抵达高山滑雪雪道！", "• 按住 [D] 与 [SHIFT] 俯身冲刺，滑过沿途全部 6 道红蓝回转旗门！"],
              de: ["✓ AUF DER SCHNEEPISTE!", "• Mit [D] + [SHIFT] durch alle 6 Slalom-Tore carven!"]
            }
          : {
              en: ["1) Click [▶ DEPLOY] in Mission Hub [B] -> Tab 2 to deploy right onto Mount Titlis with free skis!"],
              zh: ["1) 在任务指南 [B] 第二页点击【▶ 前往】即免费配备雪板直达铁力士雪山！"],
              de: ["1) Im Missions-Guide [B] Tab 2 auf [▶ START] klicken — Ski gratis dabei!"]
            }
      ),
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.alpineSki : null;
        if (op && op.completed) {
          return L({
            en: "✅ ALPINE SKI SLALOM CHAMPION! Open Mission Hub [B] for more operations!",
            zh: "✅ 高山大回转冠军！按 [B] 开启下一个挑战！",
            de: "✅ SKI-SLALOM CHAMPION! Öffne [B] für mehr Einsätze!"
          });
        }
        const gDone = op ? Math.min(6, op.gatesCleared || 0) : 0;
        return L({
          en: `⛷️ ALPINE SLALOM CUP: Carve Giant Slalom Gates (${gDone}/6) • [SHIFT] Tuck • [V] 1st/3rd Cam`,
          zh: `⛷️ 高山滑雪回转赛：滑行穿越旗门 (${gDone}/6) • [SHIFT] 俯身加速 • [V] 切换视角`,
          de: `⛷️ ALPEN-SLALOM: Tore durchfahren (${gDone}/6) • [SHIFT] Hocke • [V] Kamera`
        });
      }
    },
    {
      id: "op_paraglide",
      opKey: "paraglide",
      targetZoneId: 9,
      canton: "BE",
      rewardChf: 850,
      rewardLevels: 1,
      icon: "🪂",
      shortTitle: {
        en: "FIRST CLIFF PARAGLIDE RUN",
        zh: "格林德瓦悬崖滑翔伞飞行",
        de: "FIRST-KLIPPE PARAGLIDING"
      },
      subTag: {
        en: "Grindelwald 2,450m • 5 Sky Rings",
        zh: "格林德瓦 2,450米悬崖 • 5道空中环",
        de: "Grindelwald 2'450m • 5 Ringe"
      },
      codeName: {
        en: "🪂 OP ALPINE PARAGLIDE",
        zh: "🪂 阿尔卑斯悬崖滑翔行动",
        de: "🪂 OP ALPEN-PARAGLIDE"
      },
      title: {
        en: "LAUNCH OFF GRINDELWALD FIRST 2,450M CLIFF [P] & SOAR THROUGH 5 SKY RINGS!",
        zh: "从格林德瓦 2,450 米悬崖起飞滑翔伞 [P] —— 穿越 5 道空中光环！",
        de: "VON DER FIRST-KLIPPE (2'450M) STARTEN [P] & DURCH 5 HIMMELSRINGE FLIEGEN!"
      },
      giver: {
        en: "GRINDELWALD FIRST AERO CLUB",
        zh: "格林德瓦 First 航空滑翔俱乐部",
        de: "GRINDELWALD FIRST AERO CLUB"
      },
      rewardLabel: {
        en: "+CHF 850 • +1 LV • FREE WING",
        zh: "+CHF 850 • +1级 • 赠滑翔伞",
        de: "+CHF 850 • +1 STUFE • GRATIS SCHIRM"
      },
      getChecklist: (story) => {
        const op = story && story.specialOps ? story.specialOps.paraglide : null;
        const rDone = op ? Math.min(5, op.ringsPassed || 0) : 0;
        return [
          {
            done: Boolean(op && (op.completed || rDone >= 5)),
            text: L({
              en: `Press [P] at Grindelwald First Cliff & glide through 5 Alpine Sky Rings (${rDone}/5)`,
              zh: `在格林德瓦悬崖按 [P] 张开滑翔伞并飞越 5 道空中光环 (${rDone}/5)`,
              de: `An der First-Klippe [P] drücken & durch 5 Himmelsringe gleiten (${rDone}/5)`
            })
          }
        ];
      },
      getRouteSteps: (zoneIndex) => L(
        zoneIndex === 9
          ? {
              en: ["✓ AT GRINDELWALD FIRST CLIFF (FREE WING EQUIPPED)!", "• Press [P] to launch off the cliff & steer through glowing golden Sky Rings!"],
              zh: ["✓ 已抵达格林德瓦悬崖（已免费配备滑翔伞）！", "• 按 [P] 跃下悬崖滑翔，穿越空中金色加速光环！"],
              de: ["✓ AN DER FIRST-KLIPPE (GRATIS GLEITSCHIRM)!", "• [P] drücken zum Abheben & durch 5 goldene Ringe gleiten!"]
            }
          : {
              en: ["1) Click [▶ DEPLOY] in Mission Hub [B] -> Tab 2 to deploy to First Cliff with a free wing!"],
              zh: ["1) 在任务指南 [B] 第二页点击【▶ 前往】即免费配备滑翔伞直达格林德瓦悬崖！"],
              de: ["1) Im Missions-Guide [B] Tab 2 auf [▶ START] klicken — Gleitschirm gratis!"]
            }
      ),
      hudHint: (st) => {
        const op = st.specialOps ? st.specialOps.paraglide : null;
        if (op && op.completed) {
          return L({
            en: "✅ FIRST CLIFF PARAGLIDE ACE! Open Mission Hub [B] for more operations!",
            zh: "✅ 格林德瓦滑翔伞王牌通关！按 [B] 选择下一个挑战！",
            de: "✅ FIRST-KLIPPE PARAGLIDE-ASS! Öffne [B] für mehr!"
          });
        }
        const rDone = op ? Math.min(5, op.ringsPassed || 0) : 0;
        return L({
          en: `🪂 FIRST CLIFF PARAGLIDE: Press [P] to Launch • Soar through Sky Rings (${rDone}/5)`,
          zh: `🪂 悬崖滑翔伞：按 [P] 起飞 • 穿越金色空中光环 (${rDone}/5)`,
          de: `🪂 PARAGLIDING: [P] Starten • Durch Himmelsringe fliegen (${rDone}/5)`
        });
      }
    }
  );

  // ==================== 8 INTERCONNECTED LIFESTYLE, SPORTS & ADVENTURE CHALLENGES ====================
  const LIFESTYLE_CHALLENGES = [
    {
      id: "ch_scuba",
      icon: "🤿",
      target: 3,
      statKey: "scubaChests",
      rewardChf: 600,
      rewardLevels: 1,
      rewardLabel: "+CHF 600 • +1 LV • +10 MP",
      title: { en: "REEF TREASURE DIVER", zh: "海底珊瑚寻宝潜水员", de: "RIFF-SCHATZTAUCHER" },
      desc: {
        en: "Dive in 1st-person [O] at a reef & open 3 sunken treasure chests!",
        zh: "在海滨按 [O] 第一人称深潜，寻获并开启 3 座海底沉船宝箱！",
        de: "Tauche [O] in 1st-Person am Riff & öffne 3 Schatztruhen!"
      },
      actionLabel: { en: "▶ DIVE REEF", zh: "▶ 立即潜水", de: "▶ TAUCHEN" },
      launchKind: "scuba"
    },
    {
      id: "ch_raft",
      icon: "🚣",
      target: 900,
      statKey: "raftDist",
      rewardChf: 450,
      rewardLevels: 1,
      rewardLabel: "+CHF 450 • +1 LV • +5 AGI",
      title: { en: "LIMMATBÖÖTLE RIVER CAPTAIN", zh: "利马特河漂流船长", de: "LIMMATBÖÖTLE-KAPITÄN" },
      desc: {
        en: "Launch your raft [H] on Limmat/Aare/global rivers & drift 900m!",
        zh: "在利马特河或全球江河按 [H] 乘充气艇漂流并加速划行 900 米！",
        de: "Starte dein Boot [H] auf Limmat/Aare & drifte 900m!"
      },
      actionLabel: { en: "▶ RAFT NOW", zh: "▶ 立即漂流", de: "▶ RAFTING" },
      launchKind: "raft"
    },
    {
      id: "ch_basketball",
      icon: "🏀",
      target: 1,
      statKey: "basketballWins",
      rewardChf: 650,
      rewardLevels: 1,
      rewardLabel: "+CHF 650 • +1 LV • +6 PUNCH",
      title: { en: "NBA 2K STREETBALL CHAMPION", zh: "NBA 2K 3v3 篮球总冠军", de: "NBA 2K STREETBALL-CHAMPION" },
      desc: {
        en: "Enter any city Sports Arena [E] and win a 3v3 Pro Basketball game!",
        zh: "走进任意城市体育馆 [E]，用完美投篮条赢得 1 场 3v3 职业篮球赛！",
        de: "Betritt eine Sport-Arena [E] & gewinne ein 3v3 Pro-Basketball-Spiel!"
      },
      actionLabel: { en: "▶ TIP-OFF", zh: "▶ 开球比赛", de: "▶ ANPFIFF" },
      launchKind: "basketball"
    },
    {
      id: "ch_football",
      icon: "⚽",
      target: 1,
      statKey: "footballWins",
      rewardChf: 700,
      rewardLevels: 1,
      rewardLabel: "+CHF 700 • +1 LV • +6 KICK",
      title: { en: "EA SPORTS FC STADIUM CUP", zh: "EA SPORTS FC 绿茵冠军杯", de: "EA SPORTS FC STADION-POKALSIEGER" },
      desc: {
        en: "Enter any city Sports Arena [E] and win a 4v4 Stadium Football match!",
        zh: "走进任意城市体育馆 [E]，射破门将十指关赢得 1 场 4v4 绿茵足球赛！",
        de: "Betritt ein Stadion [E] & gewinne ein 4v4 Fussball-Match!"
      },
      actionLabel: { en: "▶ KICKOFF", zh: "▶ 绿茵开赛", de: "▶ ANSTOSS" },
      launchKind: "football"
    },
    {
      id: "ch_gourmet",
      icon: "🍽️",
      target: 3,
      statKey: "mealsEaten",
      rewardChf: 400,
      rewardLevels: 0,
      rewardLabel: "+CHF 400 • +20 HP/MP • BUFF",
      title: { en: "MICHELIN WORLD GOURMET", zh: "米其林环球美食鉴赏家", de: "MICHELIN WELT-GOURMET" },
      desc: {
        en: "Order 3 courses at Walk-In Restaurants (heals HP/MP + buff)!",
        zh: "造访城市高端餐厅点选 3 道主菜/甜点（回满血蓝并激活美食增益）！",
        de: "Geniesse 3 Gänge im Restaurant (heilt LP/MP + Buff)!"
      },
      actionLabel: { en: "▶ DINE NOW", zh: "▶ 进店品鉴", de: "▶ SPEISEN" },
      launchKind: "restaurant"
    },
    {
      id: "ch_fashion",
      icon: "👔",
      target: 1,
      statKey: "outfitsBought",
      rewardChf: 500,
      rewardLevels: 1,
      rewardLabel: "+CHF 500 • +1 LV • +6 DEF",
      title: { en: "BAHNHOFSTRASSE COUTURE", zh: "班霍夫大街高定奢华风尚", de: "BAHNHOFSTRASSE HAUTE COUTURE" },
      desc: {
        en: "Visit Bahnhofstrasse 32 or any Boutique & buy a 3D luxury outfit!",
        zh: "走进班霍夫大街或任意城市奢侈品精品店，购买并换上 1 套 3D 奢华大牌服饰！",
        de: "Kaufe & trage ein 3D-Designer-Outfit in einer Luxus-Boutique!"
      },
      actionLabel: { en: "▶ BOUTIQUE", zh: "▶ 换装试穿", de: "▶ BOUTIQUE" },
      launchKind: "boutique"
    },
    {
      id: "ch_gunplay",
      icon: "🎯",
      target: 3,
      statKey: "gunKills",
      rewardChf: 750,
      rewardLevels: 1,
      rewardLabel: "+CHF 750 • +1 LV • +6 WEAPON",
      title: { en: "COUNTER-STRIKE SHARPSHOOTER", zh: "反恐精英神枪手 / 装备栏大师", de: "COUNTER-STRIKE SCHARFSCHÜTZE" },
      desc: {
        en: "Use a Gun Shop firearm or 装备栏 [5-7] tool for 3 eliminations!",
        zh: "在合法枪店购枪或拾取街头武器入装备栏 [5-7]，击倒 3 名黑帮强敌！",
        de: "Nutze Waffen aus dem Gun Shop oder Tools [5-7] für 3 Kills!"
      },
      actionLabel: { en: "▶ GUN SHOP", zh: "▶ 前往枪店", de: "▶ WAFFENLADEN" },
      launchKind: "gunshop"
    },
    {
      id: "ch_foxtrail",
      icon: "🦊",
      target: 3,
      statKey: "foxStep",
      rewardChf: 500,
      rewardLevels: 1,
      rewardLabel: "+CHF 500 • +1 LV • ZH SEAL",
      title: { en: "ZÜRICH FOXTRAIL 3D MYSTERY", zh: "苏黎世 3D 狐狸寻踪大冒险", de: "ZÜRICH FOXTRAIL 3D-RÄTSEL" },
      desc: {
        en: "Inspect all 3 glowing 3D Foxtrail Totems (Stadelhofen/Zoo/Uetli)!",
        zh: "探访施塔德尔霍芬、苏黎世动物园与玉特利山，激活全部 3 座 3D 发光狐狸图腾！",
        de: "Untersuche alle 3 3D-Foxtrail-Posten (Stadelhofen, Zoo, Uetliberg)!"
      },
      actionLabel: { en: "▶ FOXTRAIL", zh: "▶ 前往寻踪", de: "▶ FOXTRAIL" },
      launchKind: "foxtrail"
    }
  ];

  function getLifestyleChallengeById(id) {
    return LIFESTYLE_CHALLENGES.find((c) => c.id === id) || null;
  }

  const COUNTRY_MISSIONS = [
    {
      country: "CH", flag: "🇨🇭", primaryZoneId: 0, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Switzerland", zh: "瑞士", de: "Schweiz" },
      codeName: { en: "OPERATION HELVETIA", zh: "海尔维第行动", de: "OPERATION HELVETIA" },
      title: { en: "🇨🇭 SWITZERLAND: OPERATION HELVETIA", zh: "🇨🇭 瑞士专属任务：海尔维第行动", de: "🇨🇭 SCHWEIZ: OPERATION HELVETIA" },
      giver: { en: "AMBASSADOR KELLER (ZÜRICH HB)", zh: "凯勒大使（苏黎世 HB）", de: "BOTSCHAFTER KELLER (ZÜRICH HB)" },
      briefing: {
        en: ["Clear the Syndicate squads patrolling Swiss railway hubs from Zürich HB to Bern & Luzern.", "Defeat a Hero-Class Scene Leader & explore a Swiss boutique, Guildhall or SBB/VBZ transit line."],
        zh: ["肃清巡逻在苏黎世 HB、班霍夫大街及各州车站的黑帮小队。", "击败当地场景首领，并造访当地商铺或乘坐 SBB / VBZ 公交轨道。"],
        de: ["Vertreibe Syndikats-Trupps an Schweizer Bahnhöfen von Zürich HB bis Bern & Luzern.", "Besiege einen Szenen-Anführer & besuche ein Geschäft oder fahre SBB / VBZ."]
      }
    },
    {
      country: "CN", flag: "🇨🇳", primaryZoneId: 24, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "China", zh: "中国", de: "China" },
      codeName: { en: "OPERATION ORIENTAL PEARL", zh: "东方明珠行动", de: "OPERATION ORIENTAL PEARL" },
      title: { en: "🇨🇳 CHINA: OPERATION ORIENTAL PEARL (SHANGHAI / BEIJING)", zh: "🇨🇳 中国专属任务：东方明珠行动（上海 / 北京）", de: "🇨🇳 CHINA: OPERATION ORIENTAL PEARL" },
      giver: { en: "INSPECTOR CHEN (LUJIAZUI & THE BUND)", zh: "陈探长（陆家嘴与外滩）", de: "INSPEKTOR CHEN (LUJIAZUI & BUND)" },
      briefing: {
        en: ["Break the Bund Axe Gang operating across Shanghai's Lujiazui, Nanjing Rd & Beijing Guomao.", "Defeat the Axe Gang Scene Leader, visit a local mall/AI lab & ride Shanghai Metro or Maglev 431!"],
        zh: ["击溃盘踞在上海陆家嘴、外滩及北京国贸的斧头帮黑帮小队。", "击败斧头帮场景首领，造访本地商场/张江实验室或搭乘上海地铁/磁浮431！"],
        de: ["Zerschlage die Axt-Gang in Shanghai Lujiazui, Bund & Peking Guomao.", "Besiege den Szenen-Anführer & besuche eine Mall oder fahre Shanghai Metro / Maglev 431!"]
      }
    },
    {
      country: "HK", flag: "🇭🇰", primaryZoneId: 125, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Hong Kong", zh: "中国香港", de: "Hongkong" },
      codeName: { en: "OPERATION VICTORIA HARBOUR", zh: "维多利亚港行动", de: "OPERATION VICTORIA HARBOUR" },
      title: { en: "🇭🇰 HONG KONG: OPERATION VICTORIA HARBOUR", zh: "🇭🇰 香港专属任务：维多利亚港行动", de: "🇭🇰 HONGKONG: OPERATION VICTORIA HARBOUR" },
      giver: { en: "INSPECTOR LEUNG (CENTRAL & TST)", zh: "梁督察（中环与尖沙咀）", de: "INSPEKTOR LEUNG (CENTRAL & TST)" },
      briefing: {
        en: ["Stop the Harbour Financial Triad running across Central, Causeway Bay & Tsim Sha Tsui.", "Defeat the Hong Kong Scene Leader & explore a local venue or ride the MTR across Victoria Harbour!"],
        zh: ["阻止活跃在中环、铜锣湾与尖沙咀的维港金融黑帮。", "击败香港场景首领，并造访本地商铺或搭乘港铁 MTR 过海！"],
        de: ["Stoppe die Hafen-Triade zwischen Central, Causeway Bay & Tsim Sha Tsui.", "Besiege den Szenen-Anführer & erkunde ein Geschäft oder fahre MTR!"]
      }
    },
    {
      country: "US", flag: "🇺🇸", primaryZoneId: 22, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "USA", zh: "美国", de: "USA" },
      codeName: { en: "OPERATION SILICON, LIBERTY & ALOHA", zh: "硅谷、曼哈顿与夏威夷行动", de: "OPERATION SILICON & ALOHA" },
      title: { en: "🇺🇸 USA: OPERATION SILICON, LIBERTY & ALOHA (SF BAY / NYC / HAWAIʻI)", zh: "🇺🇸 美国专属任务：硅谷、曼哈顿与夏威夷行动", de: "🇺🇸 USA: OPERATION SILICON, LIBERTY & ALOHA (SF / NYC / HAWAIʻI)" },
      giver: { en: "DR. MAYA LIN (SF BAY • NYC • HONOLULU)", zh: "林玛雅博士（旧金山湾区、纽约与夏威夷）", de: "DR. MAYA LIN (SF BAY • NYC • HONOLULU)" },
      briefing: {
        en: ["Defend Silicon Valley's AI Labs, NYC Midtown & Honolulu Waikiki / Pearl Harbor from corporate raiders.", "Defeat the US Scene Leader & visit a local hub or ride BART / MTA / Honolulu Skyline!"],
        zh: ["守护旧金山硅谷前沿 AI 实验室、纽约曼哈顿与夏威夷威基基/珍珠港。", "击败美国场景首领，并造访本地商铺或搭乘 BART / 纽约地铁 / 檀香山高架捷运！"],
        de: ["Verteidige Silicon Valleys KI-Labore, NYC Midtown & Honolulu Waikiki.", "Besiege den US-Anführer & besuche ein Geschäft oder fahre BART / MTA / Skyline!"]
      }
    },
    {
      country: "CA", flag: "🇨🇦", primaryZoneId: 37, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Canada", zh: "加拿大", de: "Kanada" },
      codeName: { en: "OPERATION TRANS-CANADIAN", zh: "横贯加拿大行动", de: "OPERATION TRANS-CANADIAN" },
      title: { en: "🇨🇦 CANADA: OPERATION TRANS-CANADIAN (TORONTO / VANCOUVER)", zh: "🇨🇦 加拿大专属任务：枫叶快线行动", de: "🇨🇦 KANADA: OPERATION TRANS-CANADIAN" },
      giver: { en: "INSPECTOR LIAM (RCMP • TORONTO & VANCOUVER)", zh: "利亚姆警官（多伦多与温哥华）", de: "INSPEKTOR LIAM (TORONTO & VANCOUVER)" },
      briefing: {
        en: ["Secure Toronto CN Tower Quantum Lab & Vancouver Pacific Relay from Syndicate agents.", "Defeat the Canadian Scene Leader & visit a local venue or ride TTC / SkyTrain / VIA Rail!"],
        zh: ["保护多伦多国家电视塔量子实验室与温哥华太平洋中继站。", "击败加拿大场景首领，并造访本地商铺或搭乘 TTC / 天车 / VIA 铁路！"],
        de: ["Sichere Torontos CN-Tower-Labor & Vancouvers Pazifik-Relais.", "Besiege den Anführer & besuche ein Geschäft oder fahre TTC / SkyTrain!"]
      }
    },
    {
      country: "JP", flag: "🇯🇵", primaryZoneId: 26, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Japan", zh: "日本", de: "Japan" },
      codeName: { en: "OPERATION SHINKANSEN DOJO", zh: "日本新干线武道行动", de: "OPERATION SHINKANSEN DOJO" },
      title: { en: "🇯🇵 JAPAN: OPERATION SHINKANSEN DOJO (TOKYO / OSAKA / KYOTO)", zh: "🇯🇵 日本专属任务：东京、大阪与京都新干线行动", de: "🇯🇵 JAPAN: OPERATION SHINKANSEN (TOKIO / OSAKA / KYOTO)" },
      giver: { en: "SENSEI RIKEL (TOKYO • KYOTO • OSAKA)", zh: "力克师父（东京、京都与大阪）", de: "SENSEI RIKEL (TOKIO • KYOTO • OSAKA)" },
      briefing: {
        en: ["Clean up Syndicate squads across Tokyo Shibuya, Kyoto Kiyomizu-dera & Osaka Dotonbori.", "Defeat the Japanese Scene Leader & visit a local venue or ride Shinkansen / Metro!"],
        zh: ["清剿盘踞在东京涩谷、京都清水寺与大阪道顿堀的黑帮小队。", "击败日本场景首领，并造访本地商铺或搭乘东海道新干线/地铁！"],
        de: ["Vertreibe die Syndikats-Trupps aus Tokio, Kyoto & Osaka Dotonbori.", "Besiege den Anführer & besuche ein Lokal oder fahre Shinkansen / Metro!"]
      }
    },
    {
      country: "KR", flag: "🇰🇷", primaryZoneId: 39, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "South Korea", zh: "韩国", de: "Südkorea" },
      codeName: { en: "OPERATION SEOUL–BUSAN KTX", zh: "首尔釜山 KTX 行动", de: "OPERATION SEOUL–BUSAN KTX" },
      title: { en: "🇰🇷 SOUTH KOREA: OPERATION HAN RIVER & HAEUNDAE (SEOUL / BUSAN)", zh: "🇰🇷 韩国专属任务：首尔汉江与釜山海云台行动", de: "🇰🇷 SÜDKOREA: OPERATION SEOUL & BUSAN" },
      giver: { en: "DIRECTOR PARK (SEOUL & BUSAN)", zh: "朴主管（首尔与釜山）", de: "DIREKTOR PARK (SEOUL & BUSAN)" },
      briefing: {
        en: ["Neutralize Syndicate agents across Seoul Gangnam & Busan Haeundae / Jagalchi.", "Defeat the Korean Scene Leader & visit a local hub or ride KTX / Metro!"],
        zh: ["清除渗透首尔江南与釜山海云台、札嘎其市场的黑帮特工。", "击败韩国场景首领，并造访本地商铺或搭乘 KTX 高铁与地铁！"],
        de: ["Neutralisiere die Agenten in Seoul Gangnam & Busan Haeundae.", "Besiege den Anführer & besuche ein Geschäft oder fahre KTX / Metro!"]
      }
    },
    {
      country: "SG", flag: "🇸🇬", primaryZoneId: 25, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Singapore", zh: "新加坡", de: "Singapur" },
      codeName: { en: "OPERATION MERLION BAY", zh: "鱼尾狮海湾行动", de: "OPERATION MERLION BAY" },
      title: { en: "🇸🇬 SINGAPORE: OPERATION MERLION BAY", zh: "🇸🇬 新加坡专属任务：滨海湾鱼尾狮行动", de: "🇸🇬 SINGAPUR: OPERATION MERLION BAY" },
      giver: { en: "UNCLE TAN (MARINA BAY & ORCHARD)", zh: "陈叔（滨海湾与乌节路）", de: "ONKEL TAN (MARINA BAY)" },
      briefing: {
        en: ["Protect Marina Bay, Raffles Place & Orchard Road from the Syndicate's APAC brokers.", "Defeat the Singapore Scene Leader & visit Marina Bay Hawker Centre or ride SMRT!"],
        zh: ["守护新加坡滨海湾、莱佛士坊与乌节路免受黑帮侵扰。", "击败新加坡场景首领，并造访滨海湾熟食中心或搭乘新加坡地铁 SMRT！"],
        de: ["Schütze Marina Bay, Raffles Place & Orchard Road.", "Besiege den Singapur-Anführer & besuche das Hawker Centre oder fahre MRT!"]
      }
    },
    {
      country: "AU", flag: "🇦🇺", primaryZoneId: 27, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Australia", zh: "澳大利亚", de: "Australien" },
      codeName: { en: "OPERATION HARBOUR BRIDGE", zh: "悉尼海港大桥行动", de: "OPERATION HARBOUR BRIDGE" },
      title: { en: "🇦🇺 AUSTRALIA: OPERATION HARBOUR BRIDGE (SYDNEY)", zh: "🇦🇺 澳大利亚专属任务：悉尼海港大桥行动", de: "🇦🇺 AUSTRALIEN: OPERATION HARBOUR BRIDGE" },
      giver: { en: "MICK FROM BONDI (CIRCULAR QUAY)", zh: "邦迪迈克（环形码头）", de: "MICK VON BONDI (CIRCULAR QUAY)" },
      briefing: {
        en: ["Drive the Syndicate raiders off Circular Quay, Darling Harbour & Barangaroo.", "Defeat the Sydney Scene Leader & visit Circular Quay Café or ride Sydney Metro / Ferry!"],
        zh: ["驱逐盘踞在悉尼环形码头与达令港的黑帮分子。", "击败悉尼场景首领，并造访本地商铺或搭乘悉尼地铁与渡轮！"],
        de: ["Vertreibe die Eindringlinge am Circular Quay & Darling Harbour.", "Besiege den Sydney-Anführer & besuche das Café oder fahre Sydney Metro!"]
      }
    },
    {
      country: "NZ", flag: "🇳🇿", primaryZoneId: 126, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "New Zealand", zh: "新西兰", de: "Neuseeland" },
      codeName: { en: "OPERATION SKY TOWER BEACON", zh: "天空塔信标行动", de: "OPERATION SKY TOWER" },
      title: { en: "🇳🇿 NEW ZEALAND: OPERATION SKY TOWER BEACON (AUCKLAND)", zh: "🇳🇿 新西兰专属任务：奥克兰天空塔行动", de: "🇳🇿 NEUSEELAND: OPERATION SKY TOWER" },
      giver: { en: "CAPTAIN AROHA (AUCKLAND BRITOMART)", zh: "阿罗哈船长（奥克兰海港）", de: "KAPITÄNIN AROHA (AUCKLAND)" },
      briefing: {
        en: ["Clear the Tasman smuggling ring operating around Britomart, Ponsonby & Devonport.", "Defeat the Auckland Scene Leader & visit a local hub or ride Auckland Metro / Ferry!"],
        zh: ["清剿活跃在奥克兰海港与天空塔周边的走私黑帮。", "击败奥克兰场景首领，并造访本地商铺或搭乘奥克兰轨道交通！"],
        de: ["Zerschlage den Schmugglerring rund um Britomart & Sky Tower.", "Besiege den Auckland-Anführer & besuche ein Geschäft oder fahre AT Metro!"]
      }
    },
    {
      country: "AE", flag: "🇦🇪", primaryZoneId: 130, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "UAE", zh: "阿联酋", de: "VAE" },
      codeName: { en: "OPERATION BURJ SKYLINE", zh: "哈利法塔天际线行动", de: "OPERATION BURJ SKYLINE" },
      title: { en: "🇦🇪 UAE: OPERATION BURJ SKYLINE (DUBAI)", zh: "🇦🇪 阿联酋专属任务：迪拜天际线行动", de: "🇦🇪 VAE: OPERATION BURJ SKYLINE (DUBAI)" },
      giver: { en: "COMMANDER TARIQ (DOWNTOWN DUBAI)", zh: "塔里克指挥官（迪拜市中心）", de: "KOMMANDANT TARIQ (DUBAI)" },
      briefing: {
        en: ["Stop the high-tech Syndicate mercenaries invading Downtown Dubai, DIFC & Dubai Marina.", "Defeat the Dubai Scene Leader & visit a local lounge or ride the Dubai Metro Red/Green Line!"],
        zh: ["拦截入侵迪拜哈利法塔、金融中心与迪拜码头的雇佣兵。", "击败迪拜场景首领，并造访本地商铺或搭乘迪拜高架地铁！"],
        de: ["Stoppe die Söldner in Downtown Dubai, DIFC & Dubai Marina.", "Besiege den Dubai-Anführer & besuche eine Lounge oder fahre Dubai Metro!"]
      }
    },
    {
      country: "FR", flag: "🇫🇷", primaryZoneId: 21, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "France", zh: "法国", de: "Frankreich" },
      codeName: { en: "OPERATION LUMIÈRE PARIS", zh: "巴黎之光行动", de: "OPERATION LUMIÈRE PARIS" },
      title: { en: "🇫🇷 FRANCE: OPERATION LUMIÈRE PARIS", zh: "🇫🇷 法国专属任务：巴黎之光行动", de: "🇫🇷 FRANKREICH: OPERATION LUMIÈRE PARIS" },
      giver: { en: "AGENT LAURENT (CHAMPS-ÉLYSÉES)", zh: "洛朗特工（香榭丽舍大街）", de: "AGENT LAURENT (CHAMPS-ÉLYSÉES)" },
      briefing: {
        en: ["Protect the Eiffel Tower, Louvre, Châtelet & La Défense from the Parisian Syndicate.", "Defeat the Paris Scene Leader & visit a local café or ride the Paris Métro / RER!"],
        zh: ["保护巴黎埃菲尔铁塔、卢浮宫、香街与拉德芳斯免受黑帮侵扰。", "击败巴黎场景首领，并造访本地法式咖啡馆或搭乘巴黎地铁/RER！"],
        de: ["Schütze Eiffelturm, Louvre, Châtelet & La Défense vor dem Syndikat.", "Besiege den Paris-Anführer & besuche ein Café oder fahre Paris Métro!"]
      }
    },
    {
      country: "GB", flag: "🇬🇧", primaryZoneId: 36, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "United Kingdom", zh: "英国", de: "Vereinigtes Königreich" },
      codeName: { en: "OPERATION WHITEHALL CIPHER", zh: "白厅密电行动", de: "OPERATION WHITEHALL" },
      title: { en: "🇬🇧 UK: OPERATION WHITEHALL CIPHER (LONDON)", zh: "🇬🇧 英国专属任务：伦敦白厅密电行动", de: "🇬🇧 UK: OPERATION WHITEHALL (LONDON)" },
      giver: { en: "MI6 AGENT ARTHUR (WESTMINSTER)", zh: "军情六处亚瑟（威斯敏斯特）", de: "MI6-AGENT ARTHUR (WESTMINSTER)" },
      briefing: {
        en: ["Break the Syndicate cell operating across Westminster, City of London & Canary Wharf.", "Defeat the London Scene Leader & visit the MI6 Safe-House Pub or ride the London Underground!"],
        zh: ["粉碎潜伏在伦敦威斯敏斯特、金融城与金丝雀码头的黑帮组织。", "击败伦敦场景首领，并造访本地据点或搭乘伦敦地铁 Tube！"],
        de: ["Zerschlage die Syndikats-Zelle in Westminster, City & Canary Wharf.", "Besiege den London-Anführer & besuche den Pub oder fahre Tube!"]
      }
    },
    {
      country: "DE", flag: "🇩🇪", primaryZoneId: 35, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Germany", zh: "德国", de: "Deutschland" },
      codeName: { en: "OPERATION GERMAN EXPRESS", zh: "德国柏林法兰克福高铁行动", de: "OPERATION DEUTSCHLAND ICE" },
      title: { en: "🇩🇪 GERMANY: OPERATION MAINHATTAN & BRANDENBURG (BERLIN / FRANKFURT / MUNICH)", zh: "🇩🇪 德国专属任务：柏林、法兰克福与慕尼黑行动", de: "🇩🇪 DEUTSCHLAND: OPERATION BERLIN / FRANKFURT / MÜNCHEN" },
      giver: { en: "KOMMISSAR WEBER (BERLIN • FRANKFURT • MÜNCHEN)", zh: "韦伯警探（柏林、法兰克福与慕尼黑）", de: "KOMMISSAR WEBER (BERLIN • FRANKFURT • MÜNCHEN)" },
      briefing: {
        en: ["Intercept Syndicate couriers across Berlin Brandenburg Gate, Frankfurt Mainhattan & Munich.", "Defeat the German Scene Leader & visit a local venue or ride U-Bahn / S-Bahn / ICE!"],
        zh: ["截获往返于柏林勃兰登堡门、法兰克福金融区与慕尼黑的黑帮信使。", "击败德国场景首领，并造访本地商铺或搭乘 U-Bahn / S-Bahn / DB ICE！"],
        de: ["Fange Syndikats-Kuriere zwischen Berlin, Frankfurt Mainhattan & München ab.", "Besiege den Anführer & besuche ein Lokal oder fahre U-Bahn / S-Bahn / ICE!"]
      }
    },
    {
      country: "IT", flag: "🇮🇹", primaryZoneId: 111, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Italy", zh: "意大利", de: "Italien" },
      codeName: { en: "OPERATION COLOSSEO & DUOMO", zh: "斗兽场与大教堂行动", de: "OPERATION COLOSSEO" },
      title: { en: "🇮🇹 ITALY: OPERATION COLOSSEO & DUOMO (ROME / MILAN)", zh: "🇮🇹 意大利专属任务：罗马斗兽场与米兰行动", de: "🇮🇹 ITALIEN: OPERATION COLOSSEO & DUOMO" },
      giver: { en: "INSPECTOR ROSSI (ROMA & MILANO)", zh: "罗西警官（罗马与米兰）", de: "INSPEKTOR ROSSI (ROM & MAILAND)" },
      briefing: {
        en: ["Defend Rome's Colosseum & Milan's Duomo / Porta Nuova from the Syndicate's art thieves.", "Defeat the Italian Scene Leader & visit a local trattoria or ride Metro Roma / Milano!"],
        zh: ["守护罗马斗兽场与米兰大教堂区免受黑帮文物大盗洗劫。", "击败意大利场景首领，并造访本地餐馆或搭乘罗马/米兰地铁！"],
        de: ["Schütze Roms Kolosseum & Mailands Duomo vor Kunstdieben.", "Besiege den Anführer & besuche ein Lokal oder fahre Metro!"]
      }
    },
    {
      country: "ES", flag: "🇪🇸", primaryZoneId: 114, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Spain", zh: "西班牙", de: "Spanien" },
      codeName: { en: "OPERATION SOL & SAGRADA", zh: "太阳门与圣家堂行动", de: "OPERATION SOL & SAGRADA" },
      title: { en: "🇪🇸 SPAIN: OPERATION SOL & SAGRADA (MADRID / BARCELONA)", zh: "🇪🇸 西班牙专属任务：马德里与巴塞罗那行动", de: "🇪🇸 SPANIEN: OPERATION SOL & SAGRADA" },
      giver: { en: "CAPTAIN ELENA (MADRID & BARCELONA)", zh: "埃琳娜队长（马德里与巴塞罗那）", de: "KAPITÄNIN ELENA (MADRID & BCN)" },
      briefing: {
        en: ["Clear the Syndicate crews patrolling Puerta del Sol, Gran Vía & Barcelona's Sagrada Família.", "Defeat the Spanish Scene Leader & visit a local tapas hall or ride Metro Madrid / Barcelona!"],
        zh: ["肃清巡逻在马德里太阳门与巴塞罗那圣家堂周边的黑帮小队。", "击败西班牙场景首领，并造访本地商铺或搭乘西班牙地铁！"],
        de: ["Vertreibe das Syndikat rund um Puerta del Sol & Sagrada Família.", "Besiege den Anführer & besuche ein Lokal oder fahre Metro!"]
      }
    },
    {
      country: "PT", flag: "🇵🇹", primaryZoneId: 116, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Portugal", zh: "葡萄牙", de: "Portugal" },
      codeName: { en: "OPERATION TAGUS NAVIGATOR", zh: "特茹河航海家行动", de: "OPERATION TAGUS" },
      title: { en: "🇵🇹 PORTUGAL: OPERATION TAGUS NAVIGATOR (LISBON)", zh: "🇵🇹 葡萄牙专属任务：里斯本特茹河行动", de: "🇵🇹 PORTUGAL: OPERATION TAGUS (LISSABON)" },
      giver: { en: "CAPTAIN VASCO (BAIXA & BELÉM)", zh: "瓦斯科船长（里斯本贝伦塔）", de: "KAPITÄN VASCO (LISSABON)" },
      briefing: {
        en: ["Guard Lisbon's Alfama hills, Baixa & Belém Tower from Atlantic smugglers.", "Defeat the Lisbon Scene Leader & visit a local pastelaria or ride Lisbon Metro / Tram 28!"],
        zh: ["守护里斯本老城、商业广场与贝伦塔免受大西洋走私团伙侵袭。", "击败里斯本场景首领，并造访本地蛋挞店或搭乘里斯本28路电车/地铁！"],
        de: ["Schütze Alfama, Baixa & Torre de Belém vor Schmugglern.", "Besiege den Lissabon-Anführer & besuche ein Café oder fahre Tram 28!"]
      }
    },
    {
      country: "NL", flag: "🇳🇱", primaryZoneId: 127, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Netherlands", zh: "荷兰", de: "Niederlande" },
      codeName: { en: "OPERATION CANAL RING", zh: "运河环线行动", de: "OPERATION GRACHTENRING" },
      title: { en: "🇳🇱 NETHERLANDS: OPERATION CANAL RING (AMSTERDAM)", zh: "🇳🇱 荷兰专属任务：阿姆斯特丹运河环线行动", de: "🇳🇱 NIEDERLANDE: OPERATION GRACHTENRING" },
      giver: { en: "AGENT VAN DER BERG (CENTRAAL & ZUIDAS)", zh: "范德伯格特工（阿姆斯特丹）", de: "AGENT VAN DER BERG (AMSTERDAM)" },
      briefing: {
        en: ["Stop the Canal Ring Syndicate disrupting Amsterdam Centraal, Museumplein & Zuidas.", "Defeat the Amsterdam Scene Leader & visit a local shop or ride GVB Metro M50–M54!"],
        zh: ["打击破坏阿姆斯特丹中央车站、博物馆广场与金融区的黑帮。", "击败阿姆斯特丹场景首领，并造访本地商铺或搭乘 GVB 地铁！"],
        de: ["Stoppe das Syndikat an Centraal, Museumplein & Zuidas.", "Besiege den Amsterdam-Anführer & besuche ein Geschäft oder fahre Metro!"]
      }
    },
    {
      country: "BE", flag: "🇧🇪", primaryZoneId: 129, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Belgium", zh: "比利时", de: "Belgien" },
      codeName: { en: "OPERATION ATOMIUM ACCORD", zh: "原子塔协定行动", de: "OPERATION ATOMIUM" },
      title: { en: "🇧🇪 BELGIUM: OPERATION ATOMIUM ACCORD (BRUSSELS)", zh: "🇧🇪 比利时专属任务：布鲁塞尔原子塔协定", de: "🇧🇪 BELGIEN: OPERATION ATOMIUM (BRÜSSEL)" },
      giver: { en: "ENVOY SOPHIE (EU QUARTER & GRAND PLACE)", zh: "索菲特使（布鲁塞尔欧盟区）", de: "GESANDTE SOPHIE (BRÜSSEL)" },
      briefing: {
        en: ["Protect Brussels Grand Place, the EU Quarter & Atomium from diplomatic saboteurs.", "Defeat the Brussels Scene Leader & visit a local chocolatier or ride STIB/MIVB Metro!"],
        zh: ["保护布鲁塞尔大广场、欧盟区与原子塔免遭黑帮破坏。", "击败布鲁塞尔场景首领，并造访本地商铺或搭乘布鲁塞尔地铁！"],
        de: ["Schütze Grand Place, EU-Viertel & Atomium vor Saboteuren.", "Besiege den Brüssel-Anführer & besuche ein Geschäft oder fahre STIB Metro!"]
      }
    },
    {
      country: "LU", flag: "🇱🇺", primaryZoneId: 128, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Luxembourg", zh: "卢森堡", de: "Luxemburg" },
      codeName: { en: "OPERATION ADOLPHE VAULT", zh: "阿道夫金库行动", de: "OPERATION ADOLPHE" },
      title: { en: "🇱🇺 LUXEMBOURG: OPERATION ADOLPHE VAULT", zh: "🇱🇺 卢森堡专属任务：阿道夫大桥金库行动", de: "🇱🇺 LUXEMBURG: OPERATION ADOLPHE" },
      giver: { en: "DIRECTOR CLAIRE (KIRCHBERG & VILLE HAUTE)", zh: "克莱尔主管（基希贝格金融区）", de: "DIREKTORIN CLAIRE (LUXEMBURG)" },
      briefing: {
        en: ["Secure Luxembourg's Adolphe Bridge, Grund & Kirchberg financial vaults.", "Defeat the Luxembourg Scene Leader & visit a local venue or ride the Free T1 Tram!"],
        zh: ["守护卢森堡阿道夫大桥、老城峡谷与基希贝格金融中心。", "击败卢森堡场景首领，并造访本地商铺或乘坐卢森堡免费有轨电车！"],
        de: ["Sichere die Adolphe-Brücke, Grund & das Finanzzentrum Kirchberg.", "Besiege den Luxemburg-Anführer & fahre die kostenlose Tram T1!"]
      }
    },
    {
      country: "AT", flag: "🇦🇹", primaryZoneId: 123, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Austria", zh: "奥地利", de: "Österreich" },
      codeName: { en: "OPERATION IMPERIAL WALTZ", zh: "维也纳圆舞曲行动", de: "OPERATION KAISERWALZER" },
      title: { en: "🇦🇹 AUSTRIA: OPERATION IMPERIAL WALTZ (VIENNA)", zh: "🇦🇹 奥地利专属任务：维也纳圆舞曲行动", de: "🇦🇹 ÖSTERREICH: OPERATION KAISERWALZER (WIEN)" },
      giver: { en: "MAESTRO FRANZ (STEPHANSPLATZ & OPERA)", zh: "弗朗茨指挥（维也纳圣斯蒂芬）", de: "MAESTRO FRANZ (STEPHANSPLATZ)" },
      briefing: {
        en: ["Clear the Opera Phantom Syndicate from Stephansplatz, Prater & Schönbrunn.", "Defeat the Vienna Scene Leader & visit a Viennese café or ride Wiener Linien U-Bahn!"],
        zh: ["肃清潜伏在维也纳圣斯蒂芬广场、美泉宫与歌剧院的黑帮。", "击败维也纳场景首领，并造访维也纳咖啡馆或搭乘维也纳地铁！"],
        de: ["Vertreibe das Opern-Syndikat von Stephansplatz, Prater & Schönbrunn.", "Besiege den Wien-Anführer & besuche ein Kaffeehaus oder fahre U-Bahn!"]
      }
    },
    {
      country: "IE", flag: "🇮🇪", primaryZoneId: 121, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Ireland", zh: "爱尔兰", de: "Irland" },
      codeName: { en: "OPERATION LIFFEY EMERALD", zh: "利菲河翡翠行动", de: "OPERATION LIFFEY" },
      title: { en: "🇮🇪 IRELAND: OPERATION LIFFEY EMERALD (DUBLIN)", zh: "🇮🇪 爱尔兰专属任务：都柏林利菲河行动", de: "🇮🇪 IRLAND: OPERATION LIFFEY (DUBLIN)" },
      giver: { en: "INSPECTOR CONOR (TEMPLE BAR & DOCKLANDS)", zh: "康纳警官（都柏林圣殿酒吧）", de: "INSPEKTOR CONOR (DUBLIN)" },
      briefing: {
        en: ["Defend Dublin's O'Connell St, Temple Bar & Silicon Docks from Syndicate crews.", "Defeat the Dublin Scene Leader & visit a local venue or ride Luas / DART!"],
        zh: ["守护都柏林奥康奈尔街、圣殿酒吧与科技码头区。", "击败都柏林场景首领，并造访本地商铺或搭乘都柏林 Luas / DART！"],
        de: ["Verteidige O'Connell St, Temple Bar & Silicon Docks in Dublin.", "Besiege den Dublin-Anführer & besuche ein Lokal oder fahre Luas / DART!"]
      }
    },
    {
      country: "NO", flag: "🇳🇴", primaryZoneId: 117, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Norway", zh: "挪威", de: "Norwegen" },
      codeName: { en: "OPERATION OSLOFJORD SENTINEL", zh: "奥斯陆峡湾哨兵行动", de: "OPERATION OSLOFJORD" },
      title: { en: "🇳🇴 NORWAY: OPERATION OSLOFJORD SENTINEL (OSLO)", zh: "🇳🇴 挪威专属任务：奥斯陆峡湾哨兵行动", de: "🇳🇴 NORWEGEN: OPERATION OSLOFJORD (OSLO)" },
      giver: { en: "CAPTAIN INGRID (OSLO S & BJØRVIKA)", zh: "英格丽德队长（奥斯陆歌剧院）", de: "KAPITÄNIN INGRID (OSLO)" },
      briefing: {
        en: ["Secure Oslo S, Bjørvika Opera House, Aker Brygge & Holmenkollen from Arctic raiders.", "Defeat the Oslo Scene Leader & visit a local café or ride Oslo T-Bane / Flytoget!"],
        zh: ["保卫奥斯陆中央车站、峡湾歌剧院与霍尔门科伦山。", "击败奥斯陆场景首领，并造访本地商铺或搭乘奥斯陆地铁 T-Bane / 机场快线！"],
        de: ["Sichere Oslo S, Opernhaus Bjørvika & Holmenkollen.", "Besiege den Oslo-Anführer & besuche ein Café oder fahre T-Bane / Flytoget!"]
      }
    },
    {
      country: "SE", flag: "🇸🇪", primaryZoneId: 118, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Sweden", zh: "瑞典", de: "Schweden" },
      codeName: { en: "OPERATION ARCHIPELAGO CROWN", zh: "斯德哥尔摩群岛行动", de: "OPERATION SCHÄRENGARTEN" },
      title: { en: "🇸🇪 SWEDEN: OPERATION ARCHIPELAGO CROWN (STOCKHOLM)", zh: "🇸🇪 瑞典专属任务：斯德哥尔摩群岛行动", de: "🇸🇪 SCHWEDEN: OPERATION STOCKHOLM" },
      giver: { en: "AGENT FREJA (GAMLA STAN & T-CENTRALEN)", zh: "弗蕾亚特工（斯德哥尔摩老城）", de: "AGENTIN FREJA (STOCKHOLM)" },
      briefing: {
        en: ["Clear the Syndicate crews across Stockholm's Gamla Stan, Södermalm & T-Centralen.", "Defeat the Stockholm Scene Leader & visit a Swedish fika café or ride SL Tunnelbana!"],
        zh: ["清除斯德哥尔摩老城、南岛与中央车站的黑帮团伙。", "击败斯德哥尔摩场景首领，并造访瑞典咖啡馆或搭乘艺术地铁 Tunnelbana！"],
        de: ["Vertreibe das Syndikat aus Gamla Stan, Södermalm & T-Centralen.", "Besiege den Stockholm-Anführer & besuche ein Fika-Café oder fahre Tunnelbana!"]
      }
    },
    {
      country: "DK", flag: "🇩🇰", primaryZoneId: 119, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Denmark", zh: "丹麦", de: "Dänemark" },
      codeName: { en: "OPERATION NYHAVN HARBOR", zh: "新港海湾行动", de: "OPERATION NYHAVN" },
      title: { en: "🇩🇰 DENMARK: OPERATION NYHAVN HARBOR (COPENHAGEN)", zh: "🇩🇰 丹麦专属任务：哥本哈根新港行动", de: "🇩🇰 DÄNEMARK: OPERATION NYHAVN (KOPENHAGEN)" },
      giver: { en: "INSPECTOR MIKKEL (NYHAVN & TIVOLI)", zh: "米克尔警官（哥本哈根新港）", de: "INSPEKTOR MIKKEL (KOPENHAGEN)" },
      briefing: {
        en: ["Protect Copenhagen's colorful Nyhavn harbor, Nørreport & Ørestad from Baltic smugglers.", "Defeat the Copenhagen Scene Leader & visit a Danish bakery or ride Copenhagen Metro M1–M4!"],
        zh: ["保护哥本哈根新港运河与市中心免受黑帮侵扰。", "击败哥本哈根场景首领，并造访本地烘焙坊或搭乘哥本哈根无人驾驶地铁！"],
        de: ["Schütze Nyhavn, Nørreport & Ørestad vor Schmugglern.", "Besiege den Kopenhagen-Anführer & besuche eine Bäckerei oder fahre Metro!"]
      }
    },
    {
      country: "FI", flag: "🇫🇮", primaryZoneId: 122, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Finland", zh: "芬兰", de: "Finnland" },
      codeName: { en: "OPERATION BALTIC AURORA", zh: "波罗的海极光行动", de: "OPERATION BALTIC AURORA" },
      title: { en: "🇫🇮 FINLAND: OPERATION BALTIC AURORA (HELSINKI)", zh: "🇫🇮 芬兰专属任务：赫尔辛基极光行动", de: "🇫🇮 FINNLAND: OPERATION BALTIC AURORA" },
      giver: { en: "AGENT AINO (SENATE SQ & KAMPPI)", zh: "艾诺特工（赫尔辛基议会广场）", de: "AGENTIN AINO (HELSINKI)" },
      briefing: {
        en: ["Secure Helsinki's Rautatientori, Kamppi tech hub & Market Square from cyber-raiders.", "Defeat the Helsinki Scene Leader & visit a local sauna/café or ride HSL Metro M1/M2!"],
        zh: ["守护赫尔辛基大教堂、科技中心与海港集市。", "击败赫尔辛基场景首领，并造访本地商铺或搭乘赫尔辛基地铁！"],
        de: ["Sichere Rautatientori, Kamppi & Marktplatz in Helsinki.", "Besiege den Helsinki-Anführer & besuche ein Café oder fahre HSL Metro!"]
      }
    },
    {
      country: "IS", flag: "🇮🇸", primaryZoneId: 120, killTarget: 4, rewardChf: 350, rewardLevels: 1,
      countryName: { en: "Iceland", zh: "冰岛", de: "Island" },
      codeName: { en: "OPERATION GEOTHERMAL SHIELD", zh: "地热护盾行动", de: "OPERATION GEOTHERMAL" },
      title: { en: "🇮🇸 ICELAND: OPERATION GEOTHERMAL SHIELD (REYKJAVÍK)", zh: "🇮🇸 冰岛专属任务：雷克雅未克地热护盾", de: "🇮🇸 ISLAND: OPERATION GEOTHERMAL (REYKJAVÍK)" },
      giver: { en: "RANGER KATLA (HALLGRÍMSKIRKJA & HARBOUR)", zh: "卡特拉巡护员（雷克雅未克）", de: "RANGERIN KATLA (REYKJAVÍK)" },
      briefing: {
        en: ["Protect Reykjavík's geothermal grid around Laugavegur, Perlan & Old Harbour.", "Defeat the Reykjavík Scene Leader & visit a local geothermal café or ride Strætó / Flybus!"],
        zh: ["守护雷克雅未克市中心、珍珠楼与老港地热设施。", "击败雷克雅未克场景首领，并造访本地商铺或搭乘雷克雅未克公交！"],
        de: ["Schütze Reykjavíks Geothermie-Netz rund um Laugavegur, Perlan & Hafen.", "Besiege den Reykjavík-Anführer & besuche ein Café oder fahre Strætó!"]
      }
    }
  ];

  function getCountryMissionByCode(code) {
    if (!code) return null;
    const up = String(code).toUpperCase();
    return COUNTRY_MISSIONS.find((m) => m.country === up) || null;
  }

  function getCountryMissionForZone(zone) {
    if (!zone) return COUNTRY_MISSIONS[0];
    const code =
      (window.ZCR && window.ZCR.getZoneCountryCode ? window.ZCR.getZoneCountryCode(zone) : zone.country) || "CH";
    return getCountryMissionByCode(code) || COUNTRY_MISSIONS[0];
  }

  function getCountryMissionState(story, code) {
    if (!story) return { kills: 0, leaderDefeated: false, exploredLocal: false, completed: false };
    if (!story.countryMissions) story.countryMissions = {};
    const up = String(code || "CH").toUpperCase();
    if (!story.countryMissions[up]) {
      story.countryMissions[up] = { kills: 0, leaderDefeated: false, exploredLocal: false, completed: false };
    }
    return story.countryMissions[up];
  }

  function getCompletedCountryMissionsCount(story) {
    if (!story || !story.countryMissions) return 0;
    let n = 0;
    for (const cm of COUNTRY_MISSIONS) {
      if (story.countryMissions[cm.country] && story.countryMissions[cm.country].completed) n++;
    }
    return n;
  }

  function getCountryMissionHudHint(cm, st) {
    if (!cm) return "";
    const s = st || { kills: 0, leaderDefeated: false, exploredLocal: false, completed: false };
    if (s.completed) {
      return L({
        en: `🏆 ${cm.flag} ${cm.codeName.en} COMPLETE! Fly or ride rail [E] to another country (${COUNTRY_MISSIONS.length} Country Missions)!`,
        zh: `🏆 ${cm.flag} 【${cm.codeName.zh}】已完成！前往车站/机场 [E] 挑战其他国家专属任务！`,
        de: `🏆 ${cm.flag} ${cm.codeName.de} ERLEDIGT! Reise per Flug/Zug [E] ins nächste Land!`
      });
    }
    const kDone = Math.min(cm.killTarget, s.kills || 0);
    const kMark = kDone >= cm.killTarget ? "✓" : `${kDone}/${cm.killTarget}`;
    const lMark = s.leaderDefeated ? "✓" : "○";
    const eMark = s.exploredLocal ? "✓" : "○";
    const rewTxt =
      window.ZCR && window.ZCR.formatLocalMoney
        ? window.ZCR.formatLocalMoney(cm.rewardChf, cm.country, { signed: true, prettyPrice: true })
        : `+CHF ${cm.rewardChf}`;
    return L({
      en: `${cm.flag} ${cm.codeName.en}: ⚔️ Foes ${kMark} • 👑 Leader ${lMark} • 🏬/🚇 Local Venue/Metro ${eMark}  (${rewTxt} & +1 LV!)`,
      zh: `${cm.flag} ${cm.codeName.zh}：⚔️ 击败当地敌人 ${kMark} • 👑 击败场景首领 ${lMark} • 🏬/🚇 进店或乘地铁 ${eMark}（奖 ${rewTxt} +1级）`,
      de: `${cm.flag} ${cm.codeName.de}: ⚔️ Gegner ${kMark} • 👑 Anführer ${lMark} • 🏬/🚇 Laden/Metro ${eMark} (${rewTxt} & +1 Lv)`
    });
  }

  const GUIDE_LAYOUT = {
    panelX: 52,
    panelY: 32,
    panelW: 1176,
    panelH: 656,
    listX: 72,
    listY: 144,
    listW: 350,
    rowH: 52,
    rowStep: 57,
    trackBtn: { x: 446, y: 594, w: 368, h: 52 },
    resumeBtn: { x: 830, y: 594, w: 368, h: 52 }
  };

  function createStoryState() {
    return {
      chapter: 1, // 1..7, 8 = victory!
      foxStep: 0, // 0..3
      heidiDone: false,
      federerDone: false,
      munichDone: false,
      parisDone: false,
      canadaDone: false,
      seoulDone: false,
      singaporeDone: false,
      apacCleared: new Set(),
      trackedMissionId: "main", // "main" | "op_nuclear" | "op_bunker" | "op_airbase" | "op_cern"
      guideSelectedIndex: 1, // Highlights Nuclear Plant Crisis right away in Mission Guide!
      specialOps: {
        nuclear: {
          completed: false,
          tanksDestroyed: 0,
          tanksRequired: 4,
          bossDefeated: false,
          consolesSecured: new Set()
        },
        bunker: {
          completed: false,
          gate1Open: false,
          gate2Open: false,
          bossDefeated: false,
          terminalSecured: false
        },
        airbase: {
          completed: false,
          jetsDowned: 0,
          jetsRequired: 12
        },
        tankBattle: {
          completed: false,
          tanksDestroyed: 0,
          tanksRequired: 12
        },
        zombieLawn: {
          completed: false,
          zombiesDefeated: 0,
          zombiesRequired: 18
        },
        cern: {
          completed: false,
          consoleSecured: false
        },
        siliconValley: {
          completed: false,
          aiLabDone: false,
          demoDayDone: false,
          a16zDone: false,
          gpuVaultDone: false,
          angelInvestments: 0
        },
        greatWall: {
          completed: false,
          raidersDefeated: 0,
          raidersRequired: 6,
          beaconsLit: new Set()
        },
        alpineSki: {
          completed: false,
          gatesCleared: 0
        },
        paraglide: {
          completed: false,
          ringsPassed: 0
        }
      },
      challenges: {
        scubaChests: 0,
        raftDist: 0,
        basketballWins: 0,
        footballWins: 0,
        mealsEaten: 0,
        outfitsBought: 0,
        gunKills: 0,
        completed: {}
      },
      countryMissions: {},
      showDossier: true
    };
  }

  function getCurrentMission(story) {
    const idx = Math.min(MISSIONS.length - 1, Math.max(0, story.chapter - 1));
    return MISSIONS[idx];
  }

  function getSpecialMissionById(id) {
    return SPECIAL_MISSIONS.find((m) => m.id === id) || null;
  }

  function getGuideEntries(story, currentZoneId) {
    const mainM = getCurrentMission(story || { chapter: 1 });
    const ZONES = window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES : [];
    const zid = currentZoneId !== undefined ? currentZoneId : (window.ZCR && window.ZCR.game ? window.ZCR.game.zoneIndex : 0);
    const curZ = ZONES[zid];
    const cm = getCountryMissionForZone(curZ);
    const entries = [];
    if (cm) {
      entries.push({
        id: `country_${cm.country}`,
        isCountry: true,
        isMain: false,
        icon: cm.flag,
        shortTitle: {
          en: `${cm.countryName.en.toUpperCase()} MISSION`,
          zh: `${cm.countryName.zh}专属任务`,
          de: `${cm.countryName.de.toUpperCase()} MISSION`
        },
        subTag: cm.codeName,
        countryMission: cm
      });
    }
    entries.push({
      id: "main",
      isMain: true,
      icon: "📖",
      shortTitle: {
        en: `GLOBAL STORY CH.${Math.min(7, (story && story.chapter) || 1)}/7`,
        zh: `全球主线 第${Math.min(7, (story && story.chapter) || 1)}/7章`,
        de: `WELT-STORY KAP.${Math.min(7, (story && story.chapter) || 1)}/7`
      },
      subTag: mainM.codeName,
      mission: mainM
    });
    for (const sm of SPECIAL_MISSIONS) {
      entries.push({
        id: sm.id,
        isMain: false,
        icon: sm.icon,
        shortTitle: sm.shortTitle,
        subTag: sm.subTag,
        mission: sm
      });
    }
    return entries;
  }

  function getCompletedSpecialOpsCount(story) {
    if (!story || !story.specialOps) return 0;
    let c = 0;
    for (const sm of SPECIAL_MISSIONS) {
      if (sm && sm.opKey && story.specialOps[sm.opKey] && story.specialOps[sm.opKey].completed) c++;
    }
    return c;
  }

  function getActiveMissionHudInfo(story, player, zoneIndex, cantonsDone = 0) {
    const ops = story && story.specialOps ? story.specialOps : null;
    // Context smart-switch: if player is physically inside an uncompleted Special Ops battlefield, show its live HUD tracker!
    let activeId = (story && story.trackedMissionId) || "main";
    if (zoneIndex === 71 && ops && ops.nuclear && !ops.nuclear.completed) activeId = "op_nuclear";
    else if (zoneIndex === 72 && ops && ops.bunker && !ops.bunker.completed) activeId = "op_bunker";
    else if (zoneIndex === 69 && ops && ops.airbase && !ops.airbase.completed) activeId = "op_airbase";
    else if (zoneIndex === 140 && ops && ops.tankBattle && !ops.tankBattle.completed) activeId = "op_tank_battle";
    else if (zoneIndex === 141 && ops && ops.zombieLawn && !ops.zombieLawn.completed) activeId = "op_zombie_lawn";
    else if (zoneIndex === 153 && ops && ops.greatWall && !ops.greatWall.completed) activeId = "op_great_wall";
    else if ((zoneIndex === 8 || zoneIndex === 144) && ops && ops.alpineSki && !ops.alpineSki.completed) activeId = "op_alpine_ski";
    else if (zoneIndex === 9 && ops && ops.paraglide && !ops.paraglide.completed) activeId = "op_paraglide";
    else if (zoneIndex === 14 && ops && ops.cern && !ops.cern.completed) activeId = "op_cern";
    else if ([132, 133, 134, 135, 136, 137, 138, 139].includes(zoneIndex) && ops && ops.siliconValley && !ops.siliconValley.completed) {
      activeId = "op_silicon_valley";
    }

    const stateArg = {
      zoneIndex,
      foxStep: story ? story.foxStep : 0,
      learnedSwiss: Boolean(player && player.learnedSwiss),
      heidiDone: Boolean(story && story.heidiDone),
      federerDone: Boolean(story && story.federerDone),
      munichDone: Boolean(story && story.munichDone),
      canadaDone: Boolean(story && story.canadaDone),
      seoulDone: Boolean(story && story.seoulDone),
      singaporeDone: Boolean(story && story.singaporeDone),
      apacCleared: (story && story.apacCleared) || new Set(),
      cantonsDone,
      countriesDone: getCompletedCountryMissionsCount(story),
      opsDone: getCompletedSpecialOpsCount(story),
      specialOps: ops,
      inTank: Boolean(player && player.inTank),
      inFighterJet: Boolean(player && player.inFighterJet)
    };

    const chObj = typeof activeId === "string" && activeId.startsWith("ch_") ? getLifestyleChallengeById(activeId) : null;
    if (chObj) {
      const chMap = (story && story.challenges) || {};
      const val = chObj.statKey === "foxStep" ? (story ? story.foxStep || 0 : 0) : Math.floor(chMap[chObj.statKey] || 0);
      const done = Boolean((chMap.completed && chMap.completed[chObj.id]) || val >= chObj.target);
      return {
        missionId: chObj.id,
        isChallenge: true,
        isSpecialOp: false,
        targetZoneId: null,
        completed: done,
        hintText: done
          ? `✅ ${chObj.icon} ${L(chObj.title)} COMPLETE! Press [B] for your next challenge!`
          : `${chObj.icon} ${L(chObj.title)} (${Math.min(chObj.target, val)}/${chObj.target}) — ${L(chObj.desc)}`
      };
    }

    const sp = getSpecialMissionById(activeId);
    if (sp) {
      return {
        missionId: sp.id,
        isSpecialOp: true,
        targetZoneId: sp.targetZoneId,
        completed: Boolean(ops && ops[sp.opKey] && ops[sp.opKey].completed),
        hintText: sp.hudHint(stateArg)
      };
    }

    // Automatic Local Country Mission HUD Display: every country worldwide runs its own local mission!
    const ZONES = window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES : [];
    const curZ = ZONES[zoneIndex];
    const localCm = getCountryMissionForZone(curZ);
    const localCode = localCm ? localCm.country : "CH";
    const explicitCountry = typeof activeId === "string" && activeId.startsWith("country_")
      ? getCountryMissionByCode(activeId.slice(8))
      : null;
    const activeCm = explicitCountry || (localCode !== "CH" ? localCm : (story && story.chapter === 1 && story.foxStep === 0 && !explicitCountry ? localCm : null));
    if (activeCm) {
      const cSt = getCountryMissionState(story, activeCm.country);
      return {
        missionId: `country_${activeCm.country}`,
        isCountryMission: true,
        countryCode: activeCm.country,
        isSpecialOp: false,
        targetZoneId: activeCm.primaryZoneId,
        completed: Boolean(cSt.completed),
        hintText: getCountryMissionHudHint(activeCm, cSt)
      };
    }

    const m = getCurrentMission(story || { chapter: 1 });
    return {
      missionId: "main",
      isSpecialOp: false,
      targetZoneId: null,
      completed: Boolean(story && story.chapter >= 8),
      hintText: m.hudHint(stateArg)
    };
  }

  function getMissionTargetZoneForTransit(story, player, currentZoneId, completedCantons) {
    const ZONES = window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES : [];
    const currZ = ZONES[currentZoneId];
    const trackedId = (story && story.trackedMissionId) || "main";
    const sp = getSpecialMissionById(trackedId);
    if (sp) {
      const opDone = Boolean(story && story.specialOps && story.specialOps[sp.opKey] && story.specialOps[sp.opKey].completed);
      if (!opDone) {
        if (sp.id === "op_silicon_valley") {
          const svOp = story && story.specialOps ? story.specialOps.siliconValley : null;
          const nextSvZone = !svOp || !svOp.aiLabDone ? 133 : !svOp.demoDayDone ? 134 : !svOp.a16zDone ? 135 : 138;
          if (currZ && currZ.city === "USA") return nextSvZone;
          if (currZ && currZ.isIntlAirport) return 22; // Fly directly to SFO!
          return 4; // Head to Flughafen Zürich (ZRH) first!
        }
        if (sp.id === "op_cern") {
          if (currentZoneId === 13) return 14;
          if (currZ && currZ.isSBBHub) return 13;
          return 0;
        }
        if (currZ && currZ.isSBBHub) return sp.targetZoneId;
        return 0; // Hop to Zürich HB SBB first!
      }
    }
    const chap = story ? story.chapter : 1;
    if (chap === 1) {
      if (story.foxStep === 0) return 28;
      if (story.foxStep === 1) return 29;
      return currentZoneId === 0 ? 30 : 0;
    }
    if (chap === 2) {
      return !(player && player.learnedSwiss) ? 33 : !story.heidiDone ? 70 : 34;
    }
    if (chap === 3) {
      return !story.federerDone ? 10 : 18;
    }
    if (chap === 4) {
      return story.munichDone ? 36 : 35;
    }
    if (chap === 5) {
      return !story.canadaDone ? 38 : currentZoneId === 22 ? 23 : 22;
    }
    if (chap === 6) {
      return !story.seoulDone ? 39 : 25;
    }
    const SWISS_CANTONS = window.ZCR && window.ZCR.SWISS_CANTONS ? window.ZCR.SWISS_CANTONS : null;
    if (completedCantons && completedCantons.size < 26 && SWISS_CANTONS) {
      const nextCanton = SWISS_CANTONS.find((ct) => !completedCantons.has(ct.code) && ct.primaryZoneId !== currentZoneId);
      return nextCanton ? nextCanton.primaryZoneId : 5;
    }
    return 5;
  }

  function getZoneStoryNPC(zoneIndex, story) {
    if (zoneIndex === 10) {
      return {
        id: "roger_federer",
        name: L({ en: "ROGER FEDERER (20× SLAM)", zh: "罗杰·费德勒 (20冠传奇)", de: "ROGER FEDERER (20× SLAM)" }),
        role: L(
          story && story.federerDone
            ? { en: "✓ SWISS TENNIS LEGEND [E]", zh: "✓ 瑞士网球天王盟友 [E]", de: "✓ TENNIS-LEGENDE [E]" }
            : { en: "★ MISSION & SWISS WATCH [E]", zh: "★ 费德勒任务与名表 [E]", de: "★ MISSION & SCHWEIZER UHR [E]" }
        ),
        x: 1125,
        z: 480,
        shirt: "#dc2626",
        pants: "#ffffff",
        hair: "#451a03",
        skin: "#f4c29f",
        style: "federer"
      };
    }

    if (zoneIndex === 70) {
      return {
        id: "heidi_alp",
        name: L({ en: "HEIDI & GOAT SCHWÄNLI", zh: "海蒂与小羊雪球", de: "HEIDI & GEISS SCHWÄNLI" }),
        role: L(
          story && story.heidiDone
            ? { en: "✓ EDELWEISS ALLY [E]", zh: "✓ 雪绒花盟友 [E]", de: "✓ EDELWEISS-FREUNDIN [E]" }
            : { en: "★ ALPINE MISSION [E]", zh: "★ 海蒂任务与祝福 [E]", de: "★ HEIDI-MISSION [E]" }
        ),
        x: 790,
        z: 454,
        shirt: "#dc2626",
        pants: "#7c2d12",
        hair: "#451a03",
        skin: "#f6ccb0",
        style: "heidi"
      };
    }

    const homeRpgZone =
      window.ZCR && window.ZCR.game && window.ZCR.game.rpg && typeof window.ZCR.game.rpg.homeZoneId === "number"
        ? window.ZCR.game.rpg.homeZoneId
        : 1;
    if ((zoneIndex === 1 || zoneIndex === homeRpgZone) && story.chapter <= 4) {
      return {
        id: "ambassador_hb",
        name: L({ en: "AMBASSADOR KELLER", zh: "凯勒大使", de: "BOTSCHAFTER KELLER" }),
        role: L({ en: "MISSION GUIDE [E]", zh: "任务指南简报 [E]", de: "MISSIONS-GUIDE [E]" }),
        x: 270,
        z: 446,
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
        name: L({ en: "AGENT CÉLINE", zh: "特工塞琳娜", de: "AGENTIN CÉLINE" }),
        role: L({ en: "ZRH COURIER BONUS [E]", zh: "机场信使奖励 [E]", de: "ZRH KURIER-BONUS [E]" }),
        x: 1360,
        z: 454,
        shirt: "#dc2626",
        pants: "#1e293b",
        hair: "#fde047",
        skin: "#f4c29f",
        style: "cap"
      };
    }

    if (zoneIndex === 133) {
      const svOp = story && story.specialOps ? story.specialOps.siliconValley : null;
      return {
        id: "dr_maya_lin",
        name: L({ en: "DR. MAYA LIN (CHIEF AI SCIENTIST)", zh: "林玛雅博士（前沿AI首席科学家）", de: "DR. MAYA LIN (KI-FORSCHERIN)" }),
        role: L(
          svOp && svOp.aiLabDone
            ? { en: "✓ AGI WEIGHTS SECURED [E]", zh: "✓ 前沿模型权重已加密 [E]", de: "✓ KI-GEWICHTE GESICHERT [E]" }
            : { en: "🧠 STAGE 1: AI LAB BRIEFING [E]", zh: "🧠 第1站：前沿AI实验室简报 [E]", de: "🧠 ETAPPE 1: KI-LAB BRIEFING [E]" }
        ),
        x: 780,
        z: 462,
        shirt: "#0284c7",
        pants: "#0f172a",
        hair: "#1e1b4b",
        skin: "#f6ccb0",
        style: "tie"
      };
    }

    if (zoneIndex === 135) {
      const svOp = story && story.specialOps ? story.specialOps.siliconValley : null;
      return {
        id: "a16z_partners",
        name: L({ en: "MARC & BEN (a16z PARTNERS)", zh: "马克与本（a16z 沙丘路风投合伙人）", de: "MARC & BEN (a16z PARTNER)" }),
        role: L(
          svOp && svOp.a16zDone
            ? { en: "💎 ANGEL INVESTING SALON [E]", zh: "💎 独角兽天使投资沙龙 [E]", de: "💎 ANGEL-INVESTING SALON [E]" }
            : { en: "💎 STAGE 3: a16z SERIES A PITCH [E]", zh: "💎 第3站：a16z A轮风投路演 [E]", de: "💎 ETAPPE 3: a16z SERIES-A PITCH [E]" }
        ),
        x: 790,
        z: 462,
        shirt: "#ca8a04",
        pants: "#0f172a",
        hair: "#475569",
        skin: "#f4c29f",
        style: "tie"
      };
    }

    return null;
  }

  function drawMissionDossierModal(ctx, story, player, caughtAirports, currentZoneId) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawSwissFlag, drawCountryFlag, t, FONT_MONO } = window.ZCR;
    const zoneIdx = currentZoneId !== undefined ? currentZoneId : (window.ZCR.game ? window.ZCR.game.zoneIndex : 1);
    const entries = getGuideEntries(story, zoneIdx);
    const selIdx = Math.max(0, Math.min(entries.length - 1, story.guideSelectedIndex !== undefined ? story.guideSelectedIndex : 0));
    const selectedEntry = entries[selIdx];
    const trackedId = (story && story.trackedMissionId) || "main";
    const opsDone = getCompletedSpecialOpsCount(story);
    const countriesDone = getCompletedCountryMissionsCount(story);

    ctx.fillStyle = "rgba(5, 8, 16, 0.92)";
    ctx.fillRect(0, 0, W, H);

    const GL = GUIDE_LAYOUT;
    drawRoundedBox(ctx, GL.panelX, GL.panelY, GL.panelW, GL.panelH, 18, "#0f172a", "#facc15", 3.5);
    drawRoundedBox(
      ctx,
      GL.panelX + 4,
      GL.panelY + 4,
      GL.panelW - 8,
      66,
      14,
      selectedEntry.isCountry ? "#0f766e" : selectedEntry.isMain ? "#1e3a8a" : "#991b1b"
    );

    const hdrFlagCode = selectedEntry.isCountry && selectedEntry.countryMission ? selectedEntry.countryMission.country : "CH";
    if (drawCountryFlag) drawCountryFlag(ctx, hdrFlagCode, 78, 49, 40);
    else drawSwissFlag(ctx, 78, 49, 40);
    drawCrispText(
      ctx,
      L({
        en: "🌍 WORLD & COUNTRY MISSION GUIDE  •  27 COUNTRIES + SPECIAL OPS",
        zh: "🌍 全球与 27 国专属任务指南  •  各国剧情与特别行动",
        de: "🌍 WELT- & LÄNDER-MISSIONSGUIDE  •  27 LÄNDER + SPEZIAL-OPS"
      }),
      132,
      67,
      { size: 19.5, color: "#fde047" }
    );
    drawCrispText(
      ctx,
      L({
        en: `COUNTRIES: ${countriesDone}/${COUNTRY_MISSIONS.length}  •  SPECIAL OPS: ${opsDone}/7  •  [↑↓ / CLICK] BROWSE   [T] TRACK   [B / ESC] CLOSE`,
        zh: `已完成国家: ${countriesDone}/${COUNTRY_MISSIONS.length}  •  特别行动: ${opsDone}/7  •  [↑↓ / 点击] 浏览   [T] 追踪   [B / ESC] 关闭`,
        de: `LÄNDER: ${countriesDone}/${COUNTRY_MISSIONS.length}  •  SPEZIAL-OPS: ${opsDone}/7  •  [↑↓ / KLICK] WÄHLEN   [T] TRACK   [B / ESC] ZU`
      }),
      132,
      91,
      { size: 12.5, color: "#e2e8f0", outline: null }
    );

    // LEFT PANE: MISSION ROSTER LIST (Country Mission + Main Campaign + 7 Special Ops!)
    drawCrispText(
      ctx,
      L({ en: "OPERATIONS ROSTER", zh: "行动任务清单 (点击切换)", de: "EINSATZ-ÜBERSICHT" }),
      GL.listX + 4,
      134,
      { size: 13.5, color: "#94a3b8", family: FONT_MONO, outline: null }
    );

    entries.forEach((ent, idx) => {
      const ry = GL.listY + idx * GL.rowStep;
      const isSelected = idx === selIdx;
      const isTracked = trackedId === ent.id;
      const isDone = ent.isCountry
        ? Boolean(getCountryMissionState(story, ent.countryMission.country).completed)
        : ent.isMain
        ? story.chapter >= 8
        : Boolean(story.specialOps && story.specialOps[ent.mission.opKey] && story.specialOps[ent.mission.opKey].completed);

      const bgCol = isSelected ? "#1e3a8a" : isDone ? "#052e16" : "#162033";
      const borderCol = isSelected ? "#fde047" : isTracked ? "#38bdf8" : isDone ? "#22c55e" : "#334155";
      drawRoundedBox(ctx, GL.listX, ry, GL.listW, GL.rowH, 9, bgCol, borderCol, isSelected ? 2.6 : 1.5);

      drawCrispText(ctx, `${ent.icon} ${L(ent.shortTitle)}`, GL.listX + 12, ry + 20, {
        size: 13.2,
        color: isSelected ? "#fde047" : "#f8fafc",
        outline: null
      });
      const statusText = isDone
        ? L({ en: "✓ COMPLETED", zh: "✓ 已完成", de: "✓ ERLEDIGT" })
        : ent.isCountry
        ? L({ en: "🌍 ACTIVE LOCAL MISSION", zh: "🌍 当前国家专属任务", de: "🌍 AKTIVE LANDESMISSION" })
        : isTracked
        ? L({ en: "★ TRACKING ON HUD", zh: "★ 当前追踪中", de: "★ AKTIV AUF HUD" })
        : ent.isMain
        ? L({ en: "GLOBAL STORY", zh: "全球主线", de: "WELT-STORY" })
        : L({ en: "🚨 SPECIAL OP READY", zh: "🚨 特别行动可接取", de: "🚨 EINSATZ BEREIT" });
      const statusCol = isDone ? "#4ade80" : ent.isCountry ? "#2dd4bf" : isTracked ? "#38bdf8" : ent.isMain ? "#facc15" : "#fca5a5";
      drawCrispText(ctx, `${L(ent.subTag).slice(0, 22)} • ${statusText}`, GL.listX + 12, ry + 40, {
        size: 10.2,
        family: FONT_MONO,
        color: statusCol,
        outline: null
      });
    });

    // RIGHT PANE: SELECTED MISSION BRIEFING, CHECKLIST & STEP-BY-STEP TRAVEL GUIDE!
    const rx = 446;
    const rw = 752;
    drawRoundedBox(ctx, rx, 118, rw, 464, 12, "#111b2e", "#334155", 2);

    if (selectedEntry.isCountry && selectedEntry.countryMission) {
      const cm = selectedEntry.countryMission;
      const cSt = getCountryMissionState(story, cm.country);
      drawCrispText(ctx, L(cm.title), rx + 20, 152, { size: 18, color: cSt.completed ? "#4ade80" : "#fde047" });
      drawCrispText(ctx, `${t("dossierFrom")}: ${L(cm.giver)}`, rx + 20, 178, { size: 13, color: "#7dd3fc", outline: null });

      const cmRewTxt =
        window.ZCR && window.ZCR.formatLocalMoney
          ? window.ZCR.formatLocalMoney(cm.rewardChf, cm.country, { signed: true, prettyPrice: true })
          : `+CHF ${cm.rewardChf}`;
      drawRoundedBox(ctx, rx + rw - 248, 158, 232, 26, 7, "#14532d", "#4ade80", 1.5);
      drawCrispText(ctx, `REWARD: ${cmRewTxt} & +${cm.rewardLevels} LV`, rx + rw - 132, 175, {
        size: 11.0, align: "center", family: FONT_MONO, color: "#fde047", outline: null
      });

      // Country Briefing (preserve multi-line arrays cleanly without Array.toString() comma-joining!)
      drawRoundedBox(ctx, rx + 16, 194, rw - 32, 92, 10, "#162033", "#334155", 1.5);
      const activeLangCode = (window.ZCR && window.ZCR.getLang && window.ZCR.getLang()) || "en";
      const rawBrief =
        cm.briefing && typeof cm.briefing === "object" && !Array.isArray(cm.briefing)
          ? cm.briefing[activeLangCode] || cm.briefing.en || cm.briefing
          : cm.briefing;
      const bLines = Array.isArray(rawBrief) ? rawBrief : [String(L(cm.briefing))];
      bLines.slice(0, 2).forEach((ln, idx) => {
        const lnStr = String(ln);
        drawCrispText(ctx, lnStr, rx + 28, 224 + idx * 32, {
          size: lnStr.length > 70 ? 12.2 : 13.4,
          color: "#f8fafc",
          outline: null
        });
      });

      // 3 Concrete Local Objectives Checklist
      drawRoundedBox(ctx, rx + 16, 298, rw - 32, 148, 10, "#0c1f3a", cSt.completed ? "#22c55e" : "#38bdf8", 1.8);
      drawCrispText(ctx, L({ en: "LOCAL COUNTRY OBJECTIVES (COMPLETE ALL 3!)", zh: "当地国家任务目标（全部达成即通关！）", de: "LOKALE LANDESZIELE (ALLE 3 ERFÜLLEN!)" }), rx + 28, 322, {
        size: 12.2, family: FONT_MONO, color: "#38bdf8", outline: null
      });
      const kDone = Math.min(cm.killTarget, cSt.kills || 0);
      const checks = [
        {
          done: kDone >= cm.killTarget,
          text: L({
            en: `Defeat ${cm.killTarget} local Syndicate enemies in ${cm.countryName.en} (${kDone}/${cm.killTarget})`,
            zh: `在${cm.countryName.zh}街头击败 ${cm.killTarget} 名当地黑帮敌人 (${kDone}/${cm.killTarget})`,
            de: `Besiege ${cm.killTarget} lokale Gegner in ${cm.countryName.de} (${kDone}/${cm.killTarget})`
          })
        },
        {
          done: Boolean(cSt.leaderDefeated),
          text: L({
            en: `Defeat a Hero-Class Scene Leader in ${cm.countryName.en}`,
            zh: `击败${cm.countryName.zh}的特殊配色场景首领 (Scene Leader)`,
            de: `Besiege einen Szenen-Anführer in ${cm.countryName.de}`
          })
        },
        {
          done: Boolean(cSt.exploredLocal),
          text: L({
            en: `Enter a local shop/venue [E] OR ride local metro/transit in ${cm.countryName.en}`,
            zh: `进入${cm.countryName.zh}任意本地商铺 [E] 或搭乘本地地铁/公交`,
            de: `Besuche ein lokales Geschäft [E] ODER fahre lokale Metro/Bahn`
          })
        }
      ];
      checks.forEach((chk, idx) => {
        drawCrispText(ctx, `${chk.done ? "✓ " : "► "}${chk.text}`, rx + 28, 354 + idx * 32, {
          size: 13.8, color: chk.done ? "#4ade80" : "#f8fafc", outline: null
        });
      });

      drawRoundedBox(ctx, rx + 16, 458, rw - 32, 66, 10, "#14263d", "#facc15", 1.5);
      drawCrispText(
        ctx,
        L({
          en: `🌍 Press [C] anytime to view all 27 Country Missions & your World Passport (${countriesDone}/${COUNTRY_MISSIONS.length} cleared)!`,
          zh: `🌍 随时按 [C] 打开全球 27 国任务护照，查看所有国家专属任务进度（已完成 ${countriesDone}/${COUNTRY_MISSIONS.length}）！`,
          de: `🌍 Drücke [C] für den 27-Länder Weltmissions-Pass (${countriesDone}/${COUNTRY_MISSIONS.length} erledigt)!`
        }),
        rx + 28,
        496,
        { size: 12.8, color: "#fde047", outline: null }
      );
    } else if (selectedEntry.isMain) {
      const m = selectedEntry.mission;
      drawCrispText(ctx, L(m.title), rx + 20, 152, { size: 19, color: "#38bdf8" });
      drawCrispText(ctx, `${t("dossierFrom")}: ${L(m.giver)}   •   ${L(m.ambassadorStatus)}`, rx + 20, 178, {
        size: 13.5,
        color: "#fca5a5",
        outline: null
      });

      drawRoundedBox(ctx, rx + 16, 194, rw - 32, 206, 10, "#162033", "#334155", 1.5);
      const lines = L(m.lines);
      (Array.isArray(lines) ? lines : [String(lines)]).forEach((line, idx) => {
        drawCrispText(ctx, line, rx + 30, 224 + idx * 34, {
          size: 14.5,
          weight: "600",
          color: "#f8fafc",
          outline: null
        });
      });

      // Current Objective / Travel Guidance Box for Main Story
      const liveMainHint = m.hudHint({
        zoneIndex: zoneIdx,
        foxStep: story.foxStep,
        learnedSwiss: Boolean(player && player.learnedSwiss),
        heidiDone: Boolean(story.heidiDone),
        federerDone: Boolean(story.federerDone),
        munichDone: Boolean(story.munichDone),
        canadaDone: Boolean(story.canadaDone),
        seoulDone: Boolean(story.seoulDone),
        singaporeDone: Boolean(story.singaporeDone),
        apacCleared: story.apacCleared || new Set(),
        cantonsDone:
          window.ZCR && window.ZCR.game && window.ZCR.game.completedCantons
            ? window.ZCR.game.completedCantons.size
            : 0
      });
      drawRoundedBox(ctx, rx + 16, 412, rw - 32, 114, 10, "#0c1f3a", "#38bdf8", 1.8);
      drawCrispText(
        ctx,
        L({
          en: "📍 NEXT STEP & TRAVEL GUIDELINE (FROM YOUR LOCATION)",
          zh: "📍 下一步目标与路线指引（从当前所在位置出发）",
          de: "📍 NÄCHSTER SCHRITT & REISE-ROUTE (AB AKTUELLEM ORT)"
        }),
        rx + 30,
        438,
        { size: 13, family: FONT_MONO, color: "#38bdf8", outline: null }
      );
      drawCrispText(ctx, liveMainHint, rx + 30, 472, {
        size: 14.5,
        color: "#fde047",
        outline: null
      });
      drawCrispText(
        ctx,
        L({
          en: "Tip: Walk to any SBB / Tram sign & press [E] — your tracked mission stop is auto-selected!",
          zh: "提示：走到任意 SBB / 电车站牌按 [E] —— 时刻表会自动高亮并选中当前追踪的任务目的地！",
          de: "Tipp: Am SBB / Tram-Schild [E] drücken — dein Missionsziel ist automatisch ausgewählt!"
        }),
        rx + 30,
        506,
        { size: 12.5, color: "#cbd5e1", outline: null }
      );
    } else {
      const sp = selectedEntry.mission;
      const isOpDone = Boolean(story.specialOps && story.specialOps[sp.opKey] && story.specialOps[sp.opKey].completed);
      drawCrispText(ctx, `${sp.icon} ${L(sp.title)}`, rx + 20, 152, { size: 17.5, color: isOpDone ? "#4ade80" : "#fde047" });
      drawCrispText(ctx, `${L(sp.giver)}`, rx + 20, 178, { size: 13, color: "#fca5a5", outline: null });

      drawRoundedBox(ctx, rx + rw - 236, 160, 220, 26, 7, "#14532d", "#4ade80", 1.5);
      drawCrispText(ctx, L(sp.rewardLabel), rx + rw - 126, 178, {
        size: 11.5,
        align: "center",
        family: FONT_MONO,
        color: "#fde047",
        outline: null
      });

      // Mission Objectives Checklist
      drawRoundedBox(ctx, rx + 16, 196, rw - 32, 196, 10, "#162033", isOpDone ? "#22c55e" : "#475569", 1.6);
      drawCrispText(
        ctx,
        L({ en: "MISSION OBJECTIVES CHECKLIST", zh: "任务阶段目标清单", de: "MISSIONS-CHECKLISTE" }),
        rx + 30,
        220,
        { size: 12.5, family: FONT_MONO, color: "#38bdf8", outline: null }
      );
      const checklist = sp.getChecklist(story, player);
      checklist.forEach((item, idx) => {
        const mark = item.done ? "✓ " : "► ";
        drawCrispText(ctx, `${mark}${item.text}`, rx + 30, 250 + idx * 35, {
          size: 13.5,
          weight: "600",
          color: item.done ? "#4ade80" : "#f8fafc",
          outline: null
        });
      });

      // Travel Route Guidelines from Zürich / Current Location
      drawRoundedBox(ctx, rx + 16, 404, rw - 32, 124, 10, "#0c1f3a", "#facc15", 2);
      drawCrispText(
        ctx,
        L({
          en: "🚆 HOW TO TRAVEL THERE FROM ZÜRICH / CURRENT LOCATION",
          zh: "🚆 从苏黎世 / 当前所在位置前往任务地点的路线指南",
          de: "🚆 REISE-ROUTE AB ZÜRICH / AKTUELLEM STANDORT"
        }),
        rx + 30,
        429,
        { size: 13, family: FONT_MONO, color: "#fde047", outline: null }
      );
      const routeLines = sp.getRouteSteps(zoneIdx);
      (Array.isArray(routeLines) ? routeLines : [String(routeLines)]).forEach((rl, idx) => {
        drawCrispText(ctx, rl, rx + 30, 458 + idx * 25, {
          size: 13,
          color: idx === 0 && rl.startsWith("✓") ? "#4ade80" : "#f8fafc",
          outline: null
        });
      });
    }

    // Status Summary Strip inside Right Pane
    const cantonsCount =
      window.ZCR && window.ZCR.game && window.ZCR.game.completedCantons
        ? window.ZCR.game.completedCantons.size
        : 0;
    const dossierZObj = window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES[zoneIdx] : null;
    const dossierWealth =
      window.ZCR && window.ZCR.formatLocalMoney
        ? window.ZCR.formatLocalMoney(player.chf, dossierZObj)
        : `CHF ${player.chf}`;
    drawCrispText(
      ctx,
      `LV.${player.level}  •  🌍 ${countriesDone}/${COUNTRY_MISSIONS.length} COUNTRIES [C]  •  🎯 OPS ${opsDone}/7  •  ${dossierWealth}`,
      rx + rw / 2,
      562,
      { size: 13.5, align: "center", color: "#4ade80", family: FONT_MONO, outline: null }
    );

    // Bottom Action Buttons: TRACK MISSION [T] & RESUME / DEPLOY [ENTER / B]
    const alreadyTracked = trackedId === selectedEntry.id;
    drawRoundedBox(
      ctx,
      GL.trackBtn.x,
      GL.trackBtn.y,
      GL.trackBtn.w,
      GL.trackBtn.h,
      11,
      alreadyTracked ? "#0f766e" : "#d97706",
      "#fde047",
      2.5
    );
    drawCrispText(
      ctx,
      alreadyTracked
        ? L({ en: "✓ TRACKED ON HUD & SBB MAP", zh: "✓ 已设为当前追踪任务", de: "✓ AKTIV AUF HUD & SBB" })
        : L({ en: "★ TRACK THIS MISSION [T]", zh: "★ 追踪此任务（导航+地图）[T]", de: "★ MISSION VERFOLGEN [T]" }),
      GL.trackBtn.x + GL.trackBtn.w / 2,
      GL.trackBtn.y + 32,
      { size: 16, align: "center", color: "#ffffff" }
    );

    drawRoundedBox(
      ctx,
      GL.resumeBtn.x,
      GL.resumeBtn.y,
      GL.resumeBtn.w,
      GL.resumeBtn.h,
      11,
      "#16a34a",
      "#ffffff",
      2.5
    );
    drawCrispText(
      ctx,
      L({ en: "► DEPLOY / RESUME [ENTER / B]", zh: "► 立即行动 / 返回游戏 [ENTER / B]", de: "► LOS / WEITER [ENTER / B]" }),
      GL.resumeBtn.x + GL.resumeBtn.w / 2,
      GL.resumeBtn.y + 32,
      { size: 16, align: "center", color: "#ffffff" }
    );
  }

  window.ZCR = window.ZCR || {};
  Object.assign(window.ZCR, {
    MISSIONS,
    SPECIAL_MISSIONS,
    LIFESTYLE_CHALLENGES,
    COUNTRY_MISSIONS,
    GUIDE_LAYOUT,
    FOXTRAIL_CLUES,
    createStoryState,
    getCurrentMission,
    getSpecialMissionById,
    getLifestyleChallengeById,
    getCountryMissionByCode,
    getCountryMissionForZone,
    getCountryMissionState,
    getCompletedCountryMissionsCount,
    getGuideEntries,
    getCompletedSpecialOpsCount,
    getActiveMissionHudInfo,
    getMissionTargetZoneForTransit,
    getZoneStoryNPC,
    drawMissionDossierModal
  });
})();
