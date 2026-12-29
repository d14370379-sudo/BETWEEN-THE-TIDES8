import type { ScriptNode } from "../types";
import { C, CARD, N, O, S, T, EMPTY } from "./helpers";

/** 第一章：意料外的會面 —— Oliver 篇
 * 來源：使用者提供的《潮聲之間》第一章（Manus結構化版）
 */
export const ch1: ScriptNode[] = [
  CARD("c1_card", "第一章", "意料外的會面", "c1_01"),

  // SCENE 1-1：大學圖書館。Oliver反覆製造巧遇。
  T(
    "c1_01",
    "開學第三週，你發現無論在圖書館還是工作室走廊，總能「巧遇」Oliver。",
    { bg: "record", sprites: EMPTY, chapter: "ch1", chapterTitle: "第一章・意料外的會面" },
  ),
  T("c1_02", "這天下午，他又抱著書走過來，手裡多拿著一罐你常喝的無糖拿鐵。"),
  N("c1_03", "luzhao", "Evan 學長！好巧，我在販賣機不小心多按了一瓶……我不喝無糖的，你能幫我喝掉嗎？", { sprites: S(["luzhao", "center"]) }),

  C("c1_04", "面對過於刻意的巧遇：", [
    O(
      "「謝謝。不過無糖拿鐵和甜飲料不在同一排，下次想一起坐直接說就好。」",
      "c1_05a",
      { personality: { gentle: 1 }, aff: { luzhao: 1 }, set: ["lz_listen"] },
      { hint: "溫和地拆穿他的藉口，也替他留下一個可以坦白的台階。" },
    ),
    O(
      "「這週你已經『順路』遇到我五次了。你記了我的課表？」",
      "c1_05b",
      { personality: { ice: 1 }, trust: { luzhao: 1 }, set: ["lz_gentle"] },
      { hint: "直接指出他的行動。清楚的界線也可以是一種信任。" },
    ),
    O(
      "「這麼貼心？再這樣下去，我會誤會學弟在追我的。」（指尖輕擦過他的手背）",
      "c1_05c",
      { personality: { flirt: 1 }, aff: { luzhao: 1 }, set: ["lz_flirty"] },
      { hint: "把曖昧推近一步，看看他會不會承認真正的心意。" },
    ),
  ]),
  N("c1_05a", "luzhao", "原、原來這麼明顯嗎？！我只是怕打擾學長……", { sprites: S(["luzhao", "center"]) }),
  T("c1_06a", "他把書抱得更緊，耳根紅得像被午後的陽光照透。"),
  { kind: "jump", id: "c1_j1", to: "c1_07" } as ScriptNode,
  N("c1_05b", "luzhao", "……對不起，我只是想多見你幾面。如果讓你困擾，我以後不會了……", { sprites: S(["luzhao", "center"]) }),
  N("c1_06b", "xingzhou", "……下不為例。咖啡我收下了。"),
  T("c1_06b_n", "他小心地點頭。那個表情不像被拒絕，更像終於知道自己可以站在哪條線以內。"),
  { kind: "jump", id: "c1_j2", to: "c1_07" } as ScriptNode,
  N("c1_05c", "luzhao", "……那、如果學長沒有誤會呢？", { sprites: S(["luzhao", "center"]) }),
  T("c1_06c", "他抬起眼睛，像終於得到一個可以靠近的許可，又像害怕那只是玩笑。"),
  { kind: "jump", id: "c1_j3", to: "c1_07" } as ScriptNode,

  // SCENE 1-2：泰晤士河畔。Oliver坦白重考與感情。
  T("c1_07", "評圖過關後的週末夜晚，你應邀與 Oliver 在泰晤士河畔散步。", { bg: "seawall", sprites: EMPTY }),
  T("c1_08", "前幾天熬夜趕圖時，你曾在他筆記本裡意外瞥見一張去年的「大學重考補習班聽課證」。"),
  N("c1_09", "luzhao", "Evan 學長，你喜歡看海嗎？我一直有個願望，希望能和最喜歡的人一起去海邊看日出。", { sprites: S(["luzhao", "center"]) }),
  T("c1_10", "「海」與「日出」落進耳裡，腦海深處閃過老樹與潮水的殘影，心口一陣緊縮。你下意識皺起眉。"),
  N("c1_11", "luzhao", "學長？你怎麼了？是不是吹風著涼了？對不起，我不該拉你來吹冷風的……", { sprites: S(["luzhao", "center"]) }),
  N("c1_12", "xingzhou", "我沒事，只是走神了。還有……我前幾天看到你筆記本裡的補習班聽課證了。你復讀一年，對吧？"),
  N("c1_13", "luzhao", "……既然被學長發現了，我就不隱瞞了。開學那天並不是我們第一次見面。", { sprites: S(["luzhao", "center"]) }),
  N("c1_14", "luzhao", "去年秋天我模考失利，躲進那間咖啡廳。坐在靠窗畫圖的你，順手把紙巾推給了隔壁桌快哭出來的我。", { sprites: S(["luzhao", "center"]) }),
  N("c1_15", "luzhao", "我復讀一年，就是為了考進這所學校再見到你。Evan，我喜歡你，是想一直陪在你身邊的那種喜歡。", { sprites: S(["luzhao", "center"]) }),

  C("c1_16", "回應 Oliver 的坦白與告白：", [
    O(
      "「笨蛋，哭什麼……有你在身邊我覺得很安心。我對你也有好感，只是需要一點時間整理好自己，可以嗎？」",
      "c1_17a",
      { personality: { gentle: 1 }, aff: { luzhao: 2 }, trust: { luzhao: 1 }, set: ["lz_confessed_gently", "lz_listen"] },
      { hint: "接受他的心意，但不把現在還做不到的承諾說出口。" },
    ),
    O(
      "「謝謝你這麼真誠。但復讀是你的人生決定，我不希望這份付出變成我的負擔，我現在還沒辦法給你承諾。」",
      "c1_17b",
      { personality: { ice: 1 }, trust: { luzhao: 2 }, set: ["lz_boundary", "lz_gentle"] },
      { hint: "清楚拒絕被欠情感，也承認他的人生不應該變成你的責任。" },
    ),
    O(
      "「為了我復讀一年啊……這麼專情誰都會心動吧？不過現在給答案太快了，再讓我看看你的誠意。」",
      "c1_17c",
      { personality: { flirt: 1 }, aff: { luzhao: 1 }, trust: { luzhao: -1 }, set: ["lz_flirty"] },
      { hint: "享受被喜歡的感覺，但把答案延後，也讓他承受不確定。" },
    ),
  ]),
  N("c1_17a", "luzhao", "可以！多久都可以！", { sprites: S(["luzhao", "center"]) }),
  T("c1_18a", "他用力點頭，眼淚還掛在眼角，卻像終於等到一個可以繼續努力的明確答案。"),
  { kind: "jump", id: "c1_j4", to: "c1_19" } as ScriptNode,
  N("c1_17b", "luzhao", "……我明白了，你不欠我任何東西。讓我繼續以朋友的身分留在你身邊就好。", { sprites: S(["luzhao", "center"]) }),
  T("c1_18b", "他把失落收好，沒有用一年的努力向你索取回報。那份克制讓你更難把他當成一個需要被安撫的人。"),
  { kind: "jump", id: "c1_j5", to: "c1_19" } as ScriptNode,
  N("c1_17c", "luzhao", "好……我會努力讓學長接受我的！", { sprites: S(["luzhao", "center"]) }),
  T("c1_18c", "他重新露出笑容。那笑容很明亮，卻藏著一點你不願細看的不安。"),
  { kind: "jump", id: "c1_j6", to: "c1_19" } as ScriptNode,

  // SCENE 1-3：Evan的房間。Adrian回到倫敦，留下下一章的入口。
  T("c1_19", "那一晚過後，你意識到「被熾熱地喜歡著」與「準備好去回應」是兩件不同的事。", { bg: "apartment", sprites: EMPTY }),
  T("c1_20", "週一上午，教授轉發了一封倫敦室內樂團的秋季巡演視覺設計邀請信到你的信箱。"),
  T("c1_21", "郵件標題：《弦與影》倫敦愛樂廳獨奏會主視覺設計｜特邀首席小提琴獨奏家：Adrian Laurent"),
  N("c1_22", "xingzhou", "……Adrian Laurent？他不是去維也納了嗎……怎麼會回來倫敦？"),
  T("c1_23", "你盯著那個名字。Oliver 的告白還停在昨晚，而三年前那個沒有結束的名字，已經重新出現在你的收件匣裡。"),
  T("c1_24", "第一章《意料外的會面》結束。線索解鎖：「前任的名字：Adrian Laurent」"),
  CARD("c1_card2", "第二章", "未完成的樂章", "c2_01"),
];
