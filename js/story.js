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
          "Welcome to BAHNHOFSTRASSE! Solve our 3-stop ZÜRICH FOXTRAIL (+CHF 360!)",
          "or play 🍀 SWISSLOS at SBB / k kiosk counters to build your travel fund:",
          "• POST 1: Walk right or ride Tram 11 from Paradeplatz to STADELHOFEN [E]!",
          "• POST 2: Ride VBZ TRAM 6 up Zürichberg to ZOO ZÜRICH & check the 🦊 Periscope!",
          "• POST 3: From Zürich HB, ride SZU S10 to UETLIBERG (871m) for the Keycard!"
        ],
        zh: [
          "欢迎来到苏黎世【班霍夫大街】！完成三站 🦊 狐狸踪迹解谜（共奖 CHF 360！）",
          "也可在车站亭购买 🍀 瑞士彩票 (Swisslos) 赢取高额旅费：",
          "• 第1站：向右步行或乘 11路电车前往【施塔德尔霍芬站】调查橙色狐狸密码盘 [E]！",
          "• 第2站：乘 6路电车上山前往【苏黎世动物园】查看企鹅潜望镜 [E]！",
          "• 第3站：从 HB 乘 SZU S10 登山火车登顶【玉特利山 871m】取得主门禁卡！"
        ],
        de: [
          "Willkommen an der BAHNHOFSTRASSE! Löse den 3-teiligen ZÜRICH FOXTRAIL (+CHF 360!)",
          "oder spiele 🍀 SWISSLOS am SBB / k kiosk Schalter für dein Reisebudget:",
          "• POSTEN 1: Rechts gehen oder mit Tram 11 nach STADELHOFEN & 🦊 Scheibe prüfen!",
          "• POSTEN 2: Mit VBZ TRAM 6 hoch zum ZOO ZÜRICH & das 🦊 Periskop prüfen!",
          "• POSTEN 3: Ab Zürich HB mit SZU S10 auf den UETLIBERG (871m) zur Keycard!"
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
                  en: "🦊 FOXTRAIL 1/3: Take S-Bahn S16 or Tram 11 to STADELHOFEN [Press T]!",
                  zh: "🦊 寻踪 1/3：按 [T] 乘 S16 或 11路电车前往【施塔德尔霍芬 STADELHOFEN】！",
                  de: "🦊 FOXTRAIL 1/3: Mit S16 oder Tram 11 nach STADELHOFEN fahren [T drücken]!"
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
                  en: "🦊 FOXTRAIL 2/3: Clue says 'Take VBZ TRAM 6 to ZOO ZÜRICH' [Press T]!",
                  zh: "🦊 寻踪 2/3：按 [T] 乘 VBZ 6路电车前往【苏黎世动物园 ZOO ZÜRICH】！",
                  de: "🦊 FOXTRAIL 2/3: Mit VBZ TRAM 6 zum ZOO ZÜRICH fahren [T drücken]!"
                }
          );
        }
        return L(
          st.zoneIndex === 30
            ? {
                en: "🦊 FOXTRAIL 3/3: Inspect the 🦊 SUMMIT TELESCOPE on Uetliberg [E] for the Keycard!",
                zh: "🦊 寻踪 3/3：调查玉特利山顶的狐狸望远镜 [E] 获取主门禁卡！",
                de: "🦊 FOXTRAIL 3/3: Am Uetliberg das 🦊 Gipfel-Teleskop prüfen [E] für die Keycard!"
              }
            : {
                en: "🦊 FOXTRAIL 3/3: Go to ZÜRICH HB & ride SZU S10 to UETLIBERG (871m) [Press T]!",
                zh: "🦊 寻踪 3/3：前往苏黎世 HB 乘 SZU S10 前往【玉特利山 UETLIBERG】[按 T]！",
                de: "🦊 FOXTRAIL 3/3: Ab ZÜRICH HB mit SZU S10 auf den UETLIBERG (871m) fahren [T]!"
              }
        );
      }
    },
    {
      chapter: 2,
      codeName: {
        en: "OPERATION SCHWIIZERDÜTSCH & JUNGFRAU",
        zh: "瑞士德语特训与少女峰行动",
        de: "OPERATION SCHWIIZERDÜTSCH & JUNGFRAU"
      },
      title: {
        en: "2. HALLENBAD OERLIKON (LEARN SWISS) -> INTERLAKEN!",
        zh: "2. 奥尔利孔室内泳池（学瑞士德语）-> 因特拉肯！",
        de: "2. HALLENBAD OERLIKON (SCHWIIZERDÜTSCH) -> INTERLAKEN!"
      },
      giver: {
        en: "AMBASSADOR KELLER",
        zh: "凯勒大使",
        de: "BOTSCHAFTER KELLER"
      },
      ambassadorStatus: {
        en: "ACTIVE AT ZÜRICH HB",
        zh: "坐镇苏黎世中央车站",
        de: "AKTIV AM ZÜRICH HB"
      },
      lines: {
        en: [
          "To meet our Bernese Oberland informant in INTERLAKEN, you must pass as a true Swiss!",
          "1) Go to HALLENBAD OERLIKON [T -> Oerlikon / Bad / Uetli] & take Bademeister",
          "   Beat's ★ LEARN SWISS ('Schwiizerdütsch') & 50m Olympic Swim Course!",
          "2) Swim laps if you like, then ride SBB IC61 (via Bern, Thun & Spiez) to",
          "   INTERLAKEN OST and give Heiri the Swiss password inside CHALET JUNGFRAU!"
        ],
        zh: [
          "要与伯尔尼高地线人在【因特拉肯】接头，你必须先学会纯正瑞士德语！",
          "1) 按 [T] 前往【奥尔利孔泳池 HALLENBAD OERLIKON】，进馆学习救生员 Beat 的",
          "   ★ 瑞士德语与50米奥运泳池课程（直接提升英雄等级）！",
          "2) 随后乘 SBB IC61 城际列车（经伯尔尼、图恩、施皮茨）前往【因特拉肯东站】，",
          "   进入少女峰木屋 (CHALET JUNGFRAU) 对出瑞士德语暗号！"
        ],
        de: [
          "Für unseren Informanten in INTERLAKEN musst du wie ein echter Schweizer klingen!",
          "1) Reise zum HALLENBAD OERLIKON [T -> Oerlikon / Bad / Uetli] & absolviere",
          "   bei Bademeister Beat den ★ SCHWIIZERDÜTSCH & 50m-Schwimmkurs!",
          "2) Fahre danach mit dem SBB IC61 (über Bern, Thun & Spiez) nach",
          "   INTERLAKEN OST und nenne Heiri im CHALET JUNGFRAU das Codewort!"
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
                  en: "MISSION 2A: Travel to HALLENBAD OERLIKON [Press T -> Oerlikon / Bad / Uetli]!",
                  zh: "任务 2A：按 [T] 前往【奥尔利孔泳池 HALLENBAD OERLIKON】学瑞士德语！",
                  de: "MISSION 2A: Zum HALLENBAD OERLIKON reisen [T -> Oerlikon / Bad / Uetli]!"
                }
          );
        }
        return L(
          st.zoneIndex === 34
            ? {
                en: "MISSION 2B: Enter CHALET JUNGFRAU [E] in Interlaken & give your Swiss password!",
                zh: "任务 2B：按 [E] 进入因特拉肯少女峰木屋，用瑞士德语暗号接头！",
                de: "MISSION 2B: Im CHALET JUNGFRAU [E] in Interlaken das Codewort nennen!"
              }
            : {
                en: "MISSION 2B: Ride SBB IC61 to INTERLAKEN OST [Press T -> Interlaken & Alps]!",
                zh: "任务 2B：按 [T] 乘 SBB IC61 前往【因特拉肯东站 INTERLAKEN OST】！",
                de: "MISSION 2B: Mit SBB IC61 nach INTERLAKEN OST fahren [T -> Interlaken & Alps]!"
              }
        );
      }
    },
    {
      chapter: 3,
      codeName: {
        en: "OPERATION GLASS SKYSCRAPER",
        zh: "玻璃摩天楼行动 (PRIME TOWER)",
        de: "OPERATION GLAS-WOLKENKRATZER"
      },
      title: {
        en: "3. PRIME TOWER: FIGHT FLOOR-BY-FLOOR TO 35TH FL. CAFÉ",
        zh: "3. 苏黎世第一高楼 PRIME TOWER：逐层激战至35楼云端餐厅",
        de: "3. PRIME TOWER: STOCK FÜR STOCK BIS INS 35. OG CAFÉ"
      },
      giver: {
        en: "ALPINE GUIDE HEIRI & AMBASSADOR KELLER",
        zh: "高山向导海里 & 凯勒大使",
        de: "BERGFÜHRER HEIRI & BOTSCHAFTER KELLER"
      },
      ambassadorStatus: {
        en: "MONITORING FROM ZÜRICH",
        zh: "苏黎世指挥部远程支援",
        de: "ÜBERWACHUNG AUS ZÜRICH"
      },
      lines: {
        en: [
          "Heiri's Interlaken ledger unlocked PRIME TOWER (Bhf. Hardbrücke / Altstetten)!",
          "1) Take S-Bahn or Tram 4 to PRIME TOWER (FL.1) [T -> Oerlikon / Bad / Uetli].",
          "2) Clear ALL guards on Floor 1 & Floor 18 to unlock the Glass Elevators!",
          "3) Ride the Elevator to FLOOR 35 and order the ★ SKY LUNCH at",
          "   CLOUDS TOP-FLOOR CAFÉ to uncover Big Ueli's Munich & London trail!"
        ],
        zh: [
          "因特拉肯账本已解锁苏黎世摩天大楼【PRIME TOWER】门禁权限！",
          "1) 按 [T] 乘 S-Bahn 或 4路电车前往 PRIME TOWER (1楼大厅)。",
          "2) 击败 1楼 与 18楼 全部守卫，解锁高速观景电梯 [E]！",
          "3) 乘电梯直达 35楼顶层，进入 CLOUDS 云端餐厅享用 ★ 顶层午餐，",
          "   获取大头目 Big Ueli 在慕尼黑与伦敦的欧洲密电！"
        ],
        de: [
          "Heiris Hauptbuch aus Interlaken hat den PRIME TOWER freigeschaltet!",
          "1) Mit S-Bahn oder Tram 4 zum PRIME TOWER (1. OG) fahren [T drücken].",
          "2) Alle Wachen im 1. OG & 18. OG besiegen, um den Glaslift zu öffnen!",
          "3) Mit dem Lift ins 35. OG fahren und im CLOUDS CAFÉ den ★ SKY LUNCH",
          "   bestellen, um Big Uelis Spur nach München & London aufzudecken!"
        ]
      },
      hudHint: (st) => {
        if (st.zoneIndex === 18) {
          return L({
            en: "MISSION 3: Clear Floor 1 guards, then press [E] at the ELEVATOR -> Floor 18!",
            zh: "任务 3：击败 1楼全部守卫，在高速电梯门前按 [E] 升至 18楼！",
            de: "MISSION 3: Wachen im 1. OG besiegen, dann am LIFT [E] -> 18. OG!"
          });
        }
        if (st.zoneIndex === 19) {
          return L({
            en: "MISSION 3: Clear Floor 18 guards, then press [E] at the ELEVATOR -> Floor 35!",
            zh: "任务 3：击败 18楼全部守卫，在电梯门前按 [E] 升至 35楼顶层！",
            de: "MISSION 3: Wachen im 18. OG besiegen, dann am LIFT [E] -> 35. OG!"
          });
        }
        if (st.zoneIndex === 20) {
          return L({
            en: "MISSION 3: Enter CLOUDS 35TH FLOOR CAFÉ [E] & order the ★ Sky Lunch!",
            zh: "任务 3：按 [E] 进入 35楼 CLOUDS 云端餐厅，点选 ★ 顶层景观午餐！",
            de: "MISSION 3: Im CLOUDS CAFÉ (35. OG) [E] den ★ Sky Lunch bestellen!"
          });
        }
        return L({
          en: "MISSION 3: Travel to PRIME TOWER (FL.1) [Press T -> Oerlikon / Bad / Uetli]!",
          zh: "任务 3：按 [T] 前往摩天楼【PRIME TOWER (FL.1)】逐层突破！",
          de: "MISSION 3: Zum PRIME TOWER (1. OG) reisen [T -> Oerlikon / Bad / Uetli]!"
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
          "Follow the European courier across MUNICH and LONDON [T -> Munich / Paris / UK]:",
          "1) Ride SBB EUROCITY EC 196 (CHF 68 via St. Gallen & Lindau) or Fly to MUNICH,",
          "   and order the ★ Bavarian Cipher Brezn at MARIENPLATZ BRAUHAUS!",
          "2) Travel via PARIS (TGV + Eurostar 9014 under the Channel Tunnel) or Fly",
          "   to LONDON, and visit MI6 Agent Arthur inside THE CROWN & MI6 PUB!"
        ],
        zh: [
          "追踪欧洲信使前往【慕尼黑】与【伦敦】[按 T -> Munich / Paris / UK]：",
          "1) 乘 SBB EC 196 跨国列车（经圣加仑、林道）或飞往【慕尼黑】，",
          "   在玛利亚广场皇家啤酒屋点选 ★ 巴伐利亚密码碱水包！",
          "2) 经巴黎转乘英吉利海峡隧道【欧洲之星 Eurostar】或直飞【伦敦】，",
          "   进入泰晤士河畔 THE CROWN & MI6 酒吧与军情六处特工接头！"
        ],
        de: [
          "Verfolge den Kurier über MÜNCHEN und LONDON [T -> Munich / Paris / UK]:",
          "1) Mit SBB EUROCITY EC 196 (via St. Gallen & Lindau) oder Flug nach MÜNCHEN,",
          "   und im MARIENPLATZ BRAUHAUS die ★ Bayerische Code-Brezn bestellen!",
          "2) Über PARIS (TGV + Eurostar 9014 durch den Kanaltunnel) oder per Flug",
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
                  en: "MISSION 4A: Ride SBB EuroCity EC 196 or Fly to MUNICH [Press T -> Munich / Paris / UK]!",
                  zh: "任务 4A：按 [T] 乘欧城列车 EC 196 或汉莎/瑞航飞往【慕尼黑 MUNICH】！",
                  de: "MISSION 4A: Mit EuroCity EC 196 oder Flug nach MÜNCHEN reisen [T drücken]!"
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
                en: "MISSION 4B: Ride Eurostar (via Paris) or Fly to LONDON [Press T -> Munich / Paris / UK]!",
                zh: "任务 4B：按 [T] 乘欧洲之星（经巴黎）或英航飞往【伦敦 LONDON】！",
                de: "MISSION 4B: Mit Eurostar (via Paris) oder Flug nach LONDON reisen [T drücken]!"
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
          "1) Fly to TORONTO or VANCOUVER [T -> Toronto & Vancouver], ride VIA Rail",
          "   'The Canadian' west, & decrypt the Pacific Relay at VANCOUVER GASTOWN!",
          "2) Fly UNITED AIRLINES (CHF 290 from Vancouver) to SFO AIRPORT,",
          "   hail a TAXI (42 km, CHF 75) to SILICON VALLEY & attend the ★ AI KEYNOTE!"
        ],
        zh: [
          "🚨 紧急警报：凯勒大使遭 Big Ueli 绑架！（已汇入 CHF 1,500 跨洋行动经费！）",
          "1) 乘加拿大航空飞往【多伦多】或【温哥华】，可体验横跨落基山脉的 VIA 铁路，",
          "   在温哥华煤气镇 (GASTOWN) 破译太平洋中继信号！",
          "2) 乘美联航 (UNITED) 飞抵【旧金山机场 SFO】，换乘出租车（42公里）前往",
          "   【硅谷 SILICON VALLEY】参加全球 ★ AI 大会主题演讲！"
        ],
        de: [
          "🚨 MI6-ALARM: Big Ueli hat BOTSCHAFTER KELLER ENTFÜHRT! (+CHF 1'500 überwiesen!)",
          "1) Fliege nach TORONTO oder VANCOUVER [T -> Toronto & Vancouver], fahre mit",
          "   VIA Rail westwärts & entschlüssle das Signal in VANCOUVER GASTOWN!",
          "2) Fliege mit UNITED AIRLINES nach SFO, nimm ein TAXI (42 km, CHF 75) ins",
          "   SILICON VALLEY & besuche die ★ AI KEYNOTE!"
        ]
      },
      hudHint: (st) => {
        if (!st.canadaDone) {
          if (st.zoneIndex === 37) {
            return L({
              en: "MISSION 5A: In Toronto! Train at CN Tower Lab or ride VIA Rail / walk right to VANCOUVER!",
              zh: "任务 5A：已抵多伦多！可在 CN塔特训，或乘 VIA 火车/向右前往【温哥华】！",
              de: "MISSION 5A: In Toronto! Am CN Tower trainieren oder per VIA Rail nach VANCOUVER!"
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
            en: "MISSION 5A: Fly to TORONTO or VANCOUVER [Press T -> Toronto & Vancouver]!",
            zh: "任务 5A：按 [T] 飞往加拿大【多伦多】或【温哥华】！",
            de: "MISSION 5A: Nach TORONTO oder VANCOUVER fliegen [T -> Toronto & Vancouver]!"
          });
        }
        if (st.zoneIndex === 22) {
          return L({
            en: "MISSION 5B: At SFO! Take a TAXI [Press T or Cab Stand] (42 km) to SILICON VALLEY!",
            zh: "任务 5B：已抵旧金山机场 SFO！按 [T] 乘出租车（42公里）前往【硅谷】！",
            de: "MISSION 5B: Am SFO! Mit dem TAXI [T drücken] (42 km) ins SILICON VALLEY fahren!"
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
          en: "MISSION 5B: Fly UNITED AIRLINES from Vancouver to SFO AIRPORT [Press T]!",
          zh: "任务 5B：按 [T] 乘美联航 (UNITED) 飞往【旧金山机场 SFO】！",
          de: "MISSION 5B: Mit UNITED AIRLINES nach SFO AIRPORT fliegen [T drücken]!"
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
          "AI Summit wired CHF 2,850! Complete our East & Southeast Asia ops [T -> Seoul / SG / APAC]:",
          "1) Fly to SEOUL (Incheon ICN) & decode the ★ Cyber-Chip at MYEONGDONG K-BBQ!",
          "2) Fly to SINGAPORE & recover the ★ Merlion Microfilm at MARINA BAY HAWKER CENTRE!",
          "3) Defeat AT LEAST 2 SYNDICATE STATION CHIEFS (+CHF 1,250 each!) across",
          "   SEOUL, SINGAPORE, SHANGHAI, TOKYO, or SYDNEY!"
        ],
        zh: [
          "AI 峰会已拨款 CHF 2,850！立即展开亚太区收网行动 [按 T -> Seoul / SG / APAC]：",
          "1) 飞往【首尔】并在明洞韩牛烤肉店破译 ★ 南山网络芯片！",
          "2) 飞往【新加坡】（真实航司执飞！）在滨海湾熟食中心找回 ★ 鱼尾狮微缩胶片！",
          "3) 在【首尔 / 新加坡 / 上海 / 东京 / 悉尼】击败至少 2 名黑帮分部头目（各奖 CHF 1,250）！"
        ],
        de: [
          "AI-Gipfel überwies CHF 2'850! Asien-Pazifik-Einsatz starten [T -> Seoul / SG / APAC]:",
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
                  en: "MISSION 6A: Fly to SEOUL [Press T -> Seoul / SG / APAC]!",
                  zh: "任务 6A：按 [T] 乘大韩航空/美联航飞往【首尔 SEOUL】！",
                  de: "MISSION 6A: Nach SEOUL fliegen [T -> Seoul / SG / APAC]!"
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
                  en: "MISSION 6B: Fly to SINGAPORE [Press T -> Seoul / SG / APAC]!",
                  zh: "任务 6B：按 [T] 飞往【新加坡 SINGAPORE】取回鱼尾狮微缩胶片！",
                  de: "MISSION 6B: Nach SINGAPUR fliegen [T -> Seoul / SG / APAC]!"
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
          "1) Fly back to ZÜRICH AIRPORT (ZRH) (+CHF 1,650 Extraction Wire received!).",
          "2) Ride Tram 10/6 or S-Bahn back to ETH POLYTERRASSE.",
          "3) Unleash your Lv.6 Warcraft III Ultimate & defeat BIG UELI!"
        ],
        zh: [
          "首尔芯片与新加坡胶片成功合体！总头目 Big Ueli 正将凯勒大使",
          "囚禁在俯瞰苏黎世全城的【ETH 联邦理工观景露台 (POLYTERRASSE)】！",
          "1) 飞回【苏黎世机场 ZRH】（已收到 CHF 1,650 返程决战经费！）。",
          "2) 乘电车前往 ETH POLYTERRASSE。",
          "3) 释放你的 6级魔兽英雄终极大招，击败 BIG UELI 解救大使！"
        ],
        de: [
          "SEOUL-CHIP + SINGAPUR-MIKROFILM KOMBINIERT! Big Ueli hält",
          "BOTSCHAFTER KELLER hoch über Zürich auf der ETH POLYTERRASSE gefangen!",
          "1) Fliege zurück zum FLUGHAFEN ZÜRICH (ZRH) (+CHF 1'650 erhalten!).",
          "2) Fahre mit Tram 10/6 zur ETH POLYTERRASSE.",
          "3) Zünde dein Stufe-6-Ultimate & besiege BIG UELI!"
        ]
      },
      hudHint: (st) =>
        L(
          st.zoneIndex === 5
            ? {
                en: "FINAL MISSION: Defeat BIG UELI on ETH Polyterrasse to rescue Ambassador Keller!",
                zh: "最终决战：在 ETH 露台击败总头目 BIG UELI，救出凯勒大使！",
                de: "FINALE: Besiege BIG UELI auf der ETH Polyterrasse & rette Botschafter Keller!"
              }
            : {
                en: "FINAL MISSION: Return to ZÜRICH -> ETH POLYTERRASSE [Press T] & rescue the Ambassador!",
                zh: "最终决战：按 [T] 返回苏黎世【ETH POLYTERRASSE】解救大使！",
                de: "FINALE: Zurück nach ZÜRICH -> ETH POLYTERRASSE [T] & den Botschafter retten!"
              }
        )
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
    drawCrispText(
      ctx,
      `LV.${player.level}  •  ${swissTag}  •  CHF ${player.chf}  •  APAC: ${story.apacCleared.size}/2`,
      W / 2,
      524,
      { size: 15.5, align: "center", color: "#4ade80", family: FONT_MONO }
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
