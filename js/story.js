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
        en: "RED ALERT: CANADA & SILICON VALLEY",
        zh: "红色警报：加拿大与硅谷 AI 峰会",
        de: "ALARMSTUFE ROT: KANADA & SILICON VALLEY"
      },
      title: {
        en: "5. TORONTO & VANCOUVER -> UNITED SFO -> SILICON VALLEY!",
        zh: "5. 多伦多 & 温哥华 -> 美联航飞旧金山 -> 出租车赴硅谷！",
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
          "   ride VIA Rail west, & decrypt the Pacific Relay at VANCOUVER GASTOWN!",
          "2) Enter YVR Airport Gate [E] to fly UNITED AIRLINES (CHF 290) to SFO,",
          "   walk to the SFO TAXI STAND [E] (42 km) -> SILICON VALLEY ★ AI KEYNOTE!"
        ],
        zh: [
          "🚨 紧急警报：凯勒大使遭 Big Ueli 绑架！（已汇入 CHF 1,500 跨洋行动经费！）",
          "1) 走到国际机场登机口按 [E] 飞往【多伦多】或【温哥华】，可体验 VIA 铁路，",
          "   在温哥华煤气镇 (GASTOWN) 破译太平洋中继信号！",
          "2) 在温哥华机场按 [E] 乘美联航飞抵【旧金山机场 SFO】，走到出租车站 [E]",
          "   乘车（42公里）前往【硅谷 SILICON VALLEY】参加全球 ★ AI 大会主题演讲！"
        ],
        de: [
          "🚨 MI6-ALARM: Big Ueli hat BOTSCHAFTER KELLER ENTFÜHRT! (+CHF 1'500 überwiesen!)",
          "1) Am Flughafen [E] nach TORONTO oder VANCOUVER fliegen, mit VIA Rail",
          "   westwärts fahren & das Signal in VANCOUVER GASTOWN entschlüsseln!",
          "2) Am YVR-Gate [E] mit UNITED nach SFO fliegen, am TAXISTAND [E] (42 km)",
          "   ins SILICON VALLEY fahren & die ★ AI KEYNOTE besuchen!"
        ]
      },
      hudHint: (st) => {
        if (!st.canadaDone) {
          if (st.zoneIndex === 37) {
            return L({
              en: "MISSION 5A: In Toronto! Train at CN Tower Lab or enter Union Station [E] / walk right to VANCOUVER!",
              zh: "任务 5A：已抵多伦多！可在 CN塔特训，或进火车站 [E] / 向右前往【温哥华】！",
              de: "MISSION 5A: In Toronto! Am CN Tower trainieren oder ab Union Station [E] nach VANCOUVER!"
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
            en: "MISSION 5B: At SFO! Walk right to the YELLOW CAB STAND [E] (42 km) -> SILICON VALLEY!",
            zh: "MISSION 5B：已抵旧金山机场 SFO！向右走到黄色出租车站按 [E] 前往【硅谷】！",
            de: "MISSION 5B: Am SFO! Rechts zum TAXISTAND gehen [E] (42 km) -> SILICON VALLEY!"
          });
        }
        if (st.zoneIndex === 23) {
          return L({
            en: "MISSION 5B: Enter GLOBAL AI CONFERENCE HALL [E] & attend the ★ AI Keynote!",
            zh: "任务 5B：按 [E] 进入硅谷全球 AI 峰会大厅参加 ★ AI 主题演讲！",
            de: "MISSION 5B: In der GLOBAL AI CONFERENCE HALL [E] die ★ AI Keynote besuchen!"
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
          "1) Complete missions in ALL 26 SWISS CANTONS via SBB (Press [C] to check flags!).",
          "2) Fly back to ZRH [E] (+CHF 1,650) & ride SBB across any remaining cantons.",
          "3) With all 26/26 Canton Seals, storm ETH POLYTERRASSE & defeat BIG UELI!"
        ],
        zh: [
          "首尔芯片与新加坡胶片成功合体！总头目 Big Ueli 正将凯勒大使",
          "囚禁在俯瞰苏黎世全城的【ETH 联邦理工观景露台 (POLYTERRASSE)】！",
          "1) 乘 SBB 火车完成瑞士全部 26 个州的任务（按 [C] 查看26州州旗与完成进度！）。",
          "2) 飞回苏黎世机场 ZRH [E]（已发 CHF 1,650），乘 SBB 走遍尚未解放的州。",
          "3) 集齐 26/26 州徽印章破除护盾，登上 ETH 露台击败 BIG UELI 救出大使！"
        ],
        de: [
          "SEOUL-CHIP + SINGAPUR-MIKROFILM KOMBINIERT! Big Ueli hält",
          "BOTSCHAFTER KELLER hoch über Zürich auf der ETH POLYTERRASSE gefangen!",
          "1) Löse per SBB die Missionen in ALLEN 26 SCHWEIZER KANTONEN ([C] für Wappen!).",
          "2) Fliege zurück nach ZRH [E] (+CHF 1'650) & bereise offene Kantone per SBB.",
          "3) Mit allen 26/26 Kantonswappen auf der ETH POLYTERRASSE BIG UELI besiegen!"
        ]
      },
      hudHint: (st) => {
        const cDone = st.cantonsDone || 0;
        if (cDone < 26) {
          return L({
            en: `🇨🇭 CONFEDERATION QUEST (${cDone}/26 CANTONS): Ride SBB [E] to remaining Swiss Cantons & press [E] at Canton Posts ([C] Map)!`,
            zh: `🇨🇭 瑞士26州任务 (${cDone}/26 州)：进入 SBB 火车站 [E] 前往未完成的州，在州旗柱按 [E] 解放（按 [C] 查看26州州旗）！`,
            de: `🇨🇭 26-KANTONE-MISSION (${cDone}/26): Fahre per SBB [E] in offene Kantone & sichere den Kantonsposten ([C] Übersicht)!`
          });
        }
        return L(
          st.zoneIndex === 5
            ? {
                en: "🏆 ALL 26/26 CANTONS UNITED! Defeat BIG UELI on ETH Polyterrasse to rescue Ambassador Keller!",
                zh: "🏆 26/26 州全部解放！在 ETH 露台击败总头目 BIG UELI，救出凯勒大使！",
                de: "🏆 ALLE 26/26 KANTONE VEREINT! Besiege BIG UELI auf der ETH Polyterrasse!"
              }
            : {
                en: "🏆 ALL 26/26 CANTONS UNITED! Travel [E] -> ZÜRICH -> ETH POLYTERRASSE & defeat BIG UELI!",
                zh: "🏆 26/26 州全部解放！进站 [E] 前往苏黎世【ETH POLYTERRASSE】击败 BIG UELI！",
                de: "🏆 ALLE 26/26 KANTONE VEREINT! Station [E] -> ZÜRICH -> ETH POLYTERRASSE!"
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
      showDossier: true
    };
  }

  function getCurrentMission(story) {
    const idx = Math.min(MISSIONS.length - 1, Math.max(0, story.chapter - 1));
    return MISSIONS[idx];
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
        z: 548,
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
        z: 548,
        shirt: "#dc2626",
        pants: "#7c2d12",
        hair: "#451a03",
        skin: "#f6ccb0",
        style: "heidi"
      };
    }

    if (zoneIndex === 1 && story.chapter <= 4) {
      return {
        id: "ambassador_hb",
        name: L({ en: "AMBASSADOR KELLER", zh: "凯勒大使", de: "BOTSCHAFTER KELLER" }),
        role: L({ en: "MISSION BRIEFING [E]", zh: "任务简报 [E]", de: "MISSIONS-BRIEFING [E]" }),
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
        name: L({ en: "AGENT CÉLINE", zh: "特工塞琳娜", de: "AGENTIN CÉLINE" }),
        role: L({ en: "ZRH COURIER BONUS [E]", zh: "机场信使奖励 [E]", de: "ZRH KURIER-BONUS [E]" }),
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
    const { drawRoundedBox, drawCrispText, drawSwissFlag, t, FONT_MONO } = window.ZCR;
    const m = getCurrentMission(story);

    ctx.fillStyle = "rgba(5, 8, 16, 0.9)";
    ctx.fillRect(0, 0, W, H);

    drawRoundedBox(ctx, 110, 56, W - 220, H - 112, 18, "#0f172a", "#facc15", 3.5);
    drawRoundedBox(ctx, 114, 60, W - 228, 76, 14, story.chapter === 1 ? "#ea580c" : "#991b1b");

    drawSwissFlag(ctx, 144, 78, 42);
    drawCrispText(ctx, `${t("dossierHeader")}  •  ${L(m.codeName)}`, 204, 96, {
      size: 21,
      color: "#fde047"
    });
    drawCrispText(ctx, L(m.ambassadorStatus), 204, 122, {
      size: 14.5,
      color: "#ffffff",
      outline: null
    });

    drawCrispText(ctx, t("dossierChapter", { c: Math.min(7, story.chapter) }), W - 144, 106, {
      size: 20,
      align: "right",
      family: FONT_MONO,
      color: "#fef08a"
    });

    drawCrispText(ctx, L(m.title), 152, 182, { size: 22, color: "#38bdf8" });
    drawCrispText(ctx, `${t("dossierFrom")}: ${L(m.giver)}`, 152, 214, {
      size: 15.5,
      color: "#fca5a5",
      outline: null
    });

    drawRoundedBox(ctx, 148, 232, W - 296, 254, 12, "#162033", "#334155", 2);
    const lines = L(m.lines);
    (Array.isArray(lines) ? lines : [String(lines)]).forEach((line, idx) => {
      drawCrispText(ctx, line, 174, 274 + idx * 40, {
        size: 17,
        weight: "600",
        color: "#f8fafc",
        outline: null
      });
    });

    const swissTag = L(
      player.learnedSwiss
        ? { en: "SCHWIIZERDÜTSCH: FLUENT ✓", zh: "瑞士德语: 精通 ✓", de: "SCHWIIZERDÜTSCH: FLIESSEND ✓" }
        : { en: "SCHWIIZERDÜTSCH: NOT YET", zh: "瑞士德语: 未学习", de: "SCHWIIZERDÜTSCH: NOCH NICHT" }
    );
    const cantonsCount =
      window.ZCR && window.ZCR.game && window.ZCR.game.completedCantons
        ? window.ZCR.game.completedCantons.size
        : 0;
    const heidiTag = L(
      story.heidiDone
        ? { en: "HEIDI: ✓", zh: "海蒂: ✓", de: "HEIDI: ✓" }
        : { en: "HEIDI: MAIENFELD", zh: "海蒂: 迈恩费尔德", de: "HEIDI: MAIENFELD" }
    );
    const federerTag = L(
      story.federerDone
        ? { en: "FEDERER: ✓", zh: "费德勒: ✓", de: "FEDERER: ✓" }
        : { en: "FEDERER: BASEL", zh: "费德勒: 巴塞尔", de: "FEDERER: BASEL" }
    );
    drawCrispText(
      ctx,
      `LV.${player.level}  •  🇨🇭 ${cantonsCount}/26 [C]  •  🌼 ${heidiTag}  •  🎾 ${federerTag}  •  ${swissTag}  •  CHF ${player.chf}`,
      W / 2,
      524,
      { size: 14.5, align: "center", color: "#4ade80", family: FONT_MONO }
    );

    drawRoundedBox(ctx, 370, 566, 540, 54, 12, "#16a34a", "#ffffff", 2.5);
    drawCrispText(ctx, t("dossierAccept"), 640, 600, {
      size: 18.5,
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
