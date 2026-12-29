import type { ScriptNode } from "../../types";
import { B, C, CARD, END, N, O, S, T, EMPTY } from "../helpers";

export const jitangRoute: ScriptNode[] = [
  CARD("jt_card", "Theodore線", "慢板", "jt_01"),

  T("jt_01", "十二月五日到十二月二十日。二十天。", { bg: "record", sprites: EMPTY, chapter: "jt1", chapterTitle: "Theodore線・慢板" }),
  T("jt_02", "我們每天晚上在唱片行工作。他拉大提琴，我彈鋼琴，中間隔著一台錄音機和兩個人的脾氣。"),
  T("jt_03", "Theodore的配器非常保守。他把每一個和聲都寫得剛剛好，不搶、不吵、不越界。"),
  T("jt_04", "「你這裡可以再亮一點。」"),
  N("jt_05", "jitang", "亮一點會蓋掉鋼琴。", { sprites: S(["jitang", "center"]) }),
  T("jt_06", "「蓋掉就蓋掉。」"),
  N("jt_07", "jitang", "……好。那我改。", { sprites: S(["jitang", "center"]) }),
  T("jt_08", "他改得很快，快到我來不及阻止。改完之後，那段音樂變得很好聽，也好聽到沒有一點他自己的意見。"),
  T("jt_09", "我忽然發現，這二十天裡，他沒有說過一次「我想要」。"),
  T("jt_10", "十二月十二日，他遲到了四十分鐘。這是他第一次遲到。"),
  N("jt_11", "jitang", "抱歉。團裡有點事。", { sprites: S(["jitang", "center"]) }),
  T("jt_12", "他的眼睛下面有黑眼圈。我後來從團員口中知道，他把自己的獨奏會排練全部往後挪，只為了每天晚上來這裡。"),
  T("jt_13", "「Theodore。」"),
  N("jt_14", "jitang", "嗯？", { sprites: S(["jitang", "center"]) }),
  T("jt_15", "「你的獨奏會是什麼時候？」"),
  N("jt_16", "jitang", "一月。還早。", { sprites: S(["jitang", "center"]) }),
  T("jt_17", "「你排練了幾次？」"),
  N("jt_18", "jitang", "……", { sprites: S(["jitang", "center"]) }),

  C("jt_19", "他沒有回答。錄音機還在轉。", [
    O(
      "「你不要再為了我推掉你自己的事。」",
      "jt_20a",
      { aff: { jitang: 9 }, creation: 5, set: ["jt_care_reverse"] },
      { hint: "把照顧還給他。這一次由你來看他。" },
    ),
    O(
      "「謝謝你。真的。」",
      "jt_20b",
      { aff: { jitang: 3 }, set: ["jt_dependent"] },
      { hint: "接受。你已經很久沒有被人這樣對待了。" },
    ),
    O(
      "「你這樣做，我壓力很大。」",
      "jt_20c",
      { aff: { jitang: -7 }, creation: -2, set: ["jt_pressure"] },
      { hint: "把好意推回去。你怕的是欠，不是壓力。" },
    ),
  ]),

  N("jt_20a", "jitang", "我沒有推掉。我只是……調整。", { sprites: S(["jitang", "center"]) }),
  T("jt_21a", "「調整到沒有時間練自己的曲子。」"),
  N("jt_22a", "jitang", "那不重要。", { sprites: S(["jitang", "center"]) }),
  T("jt_23a", "「對你來說不重要，對我來說很重要。」"),
  T("jt_24a", "他抬頭看我。錄音機的紅燈在他臉上閃。"),
  N("jt_25a", "jitang", "……為什麼？", { sprites: S(["jitang", "center"]) }),
  T("jt_26a", "「因為我想聽你拉自己的東西。不是我的，也不是他的。」"),
  T("jt_27a", "他沉默了很久。然後他把琴拿出來，拉了一段我沒有聽過的旋律。很短，大概三十秒。"),
  N("jt_28a", "jitang", "這是我明年獨奏會的安可曲。還沒有人聽過。", { sprites: S(["jitang", "center"]) }),
  T("jt_29a", "「為什麼給我聽？」"),
  N("jt_30a", "jitang", "因為你剛剛說想聽。", { sprites: S(["jitang", "center"]) }),
  T("jt_31a", "那是他第一次為自己說話。三十秒，很短，但我記住了每一個音。"),
  { kind: "jump", id: "jt_j1", to: "jt_32" } as ScriptNode,

  N("jt_20b", "jitang", "不用謝。", { sprites: S(["jitang", "center"]) }),
  T("jt_21b", "他笑了，那個笑很溫柔。我卻忽然覺得，我們之間有一點東西被固定住了：他給，我收。"),
  T("jt_22b", "那天晚上他留下來收拾，把譜一張一張排好，把水杯洗乾淨。我坐在鋼琴前面，看著他的背影，發現自己不知道他喜歡什麼。"),
  T("jt_23b", "他不知道我發現了。他也許永遠不會說。"),
  { kind: "jump", id: "jt_j2", to: "jt_32" } as ScriptNode,

  N("jt_20c", "jitang", "……對不起。", { sprites: S(["jitang", "center"]) }),
  T("jt_21c", "「你不用道歉。」"),
  N("jt_22c", "jitang", "我知道。可是我還是想道歉。", { sprites: S(["jitang", "center"]) }),
  T("jt_23c", "他把琴收起來，動作很慢。那天晚上他沒有留下來。"),
  T("jt_24c", "我一個人在店裡，忽然想起他剛剛的表情。那不是受傷，是一種很熟悉的、早就預期會這樣的表情。"),
  { kind: "jump", id: "jt_j3", to: "jt_32" } as ScriptNode,

  T("jt_32", "十二月二十日，演出前四天。Adrian來唱片行，說要拿節目用的資料。", { bg: "record", sprites: S(["jiangyan", "center"]) }),
  T("jt_33", "他看見桌上兩份譜，一份是我的，一份是Theodore的。"),
  N("jt_34", "jiangyan", "他寫的？", { sprites: S(["jiangyan", "center"]) }),
  T("jt_35", "「嗯。」"),
  N("jt_36", "jiangyan", "他以前不寫這種東西。他說配器是替別人穿衣服，他不想幫別人穿。", { sprites: S(["jiangyan", "center"]) }),
  T("jt_37", "「人會變。」"),
  N("jt_38", "jiangyan", "有些人不會。他們只是換一種方式站在原地。", { sprites: S(["jiangyan", "center"]) }),
  T("jt_39", "他把譜放下，看著我。那種眼神很奇怪，像在考慮要不要說。"),
  N("jt_40", "jiangyan", "顧老師，你知道他為什麼對你這麼好嗎？", { sprites: S(["jiangyan", "center"]) }),
  T("jt_41", "「因為他是Theodore。」"),
  N("jt_42", "jiangyan", "因為他三年前沒有對另一個人好。", { sprites: S(["jiangyan", "center"]) }),
  T("jt_43", "「他跟我說過。」"),
  N("jt_44", "jiangyan", "那他有沒有跟你說過，他拒絕Julian的那天晚上，哭了一整夜。", { sprites: S(["jiangyan", "center"]) }),
  T("jt_45", "我沒有說話。Adrian把圍巾拉好，站起來。"),
  N("jt_46", "jiangyan", "我不是要挑撥。我只是覺得，你有權利知道你在被誰照顧。", { sprites: S(["jiangyan", "center"]) }),
  T("jt_47", "他走了。門上的鈴響了兩次。我坐在那裡，忽然覺得那碗每天都有的味噌湯有一點燙。"),

  T("jt_48", "晚上Theodore來的時候，我把Adrian的話說了一次。", { sprites: S(["jitang", "center"]) }),
  T("jt_49", "他聽完，把外套掛好，把湯放下，然後坐下來。整個過程非常平靜。"),
  N("jt_50", "jitang", "他說得沒錯。", { sprites: S(["jitang", "center"]) }),
  T("jt_51", "「所以你照顧我，是在贖罪。」"),
  N("jt_52", "jitang", "……我一開始以為是。", { sprites: S(["jitang", "center"]) }),
  T("jt_53", "「那現在呢？」"),
  N("jt_54", "jitang", "現在我不知道。", { sprites: S(["jitang", "center"]) }),
  T("jt_55", "他看著我，眼神很坦白，坦白到讓我有點害怕。"),
  N("jt_56", "jitang", "我只知道，如果今天晚上你不喝這碗湯，我會很難過。這跟贖罪沒有關係。", { sprites: S(["jitang", "center"]) }),

  C("jt_57", "湯還在冒煙。我必須回答他。", [
    O(
      "「那就不要用照顧我的方式愛我。」",
      "jt_58a",
      { aff: { jitang: 10 }, creation: 6, set: ["jt_forgive"] },
      { hint: "你要的不是一個更好的人，是一個會說「我想要」的人。" },
    ),
    O(
      "「我知道。我們慢慢來。」",
      "jt_58b",
      { aff: { jitang: 4 }, set: ["jt_slow"] },
      { hint: "不逼他。可是「慢慢來」有時候是另一種不面對。" },
    ),
    O(
      "「那你以後不用再來了。」",
      "jt_58c",
      { aff: { jitang: -12 }, creation: -4, set: ["jt_cut"] },
      { hint: "把他推開。你怕自己變成另一個Julian，也怕自己不是。" },
    ),
  ]),

  N("jt_58a", "jitang", "……", { sprites: S(["jitang", "center"]) }),
  T("jt_59a", "他把手放在桌上，慢慢握緊，又鬆開。"),
  N("jt_60a", "jitang", "好。", { sprites: S(["jitang", "center"]) }),
  N("jt_61a", "jitang", "那我說一次。我想要你留下來。不是因為我需要照顧誰，是因為我一個人的時候，會想你在不在。", { sprites: S(["jitang", "center"]) }),
  T("jt_62a", "這是他說過最長的一句關於自己的話。我聽見自己的心跳，很大聲。"),
  T("jt_63a", "「好。」我說。「我留下來。」"),
  { kind: "jump", id: "jt_j4", to: "jt_64" } as ScriptNode,

  N("jt_58b", "jitang", "好。慢慢來。", { sprites: S(["jitang", "center"]) }),
  T("jt_59b", "他笑了，那個笑很溫柔，也很安全。我們喝完湯，聊了排練的事，然後他回去。"),
  T("jt_60b", "門關上之後，我忽然覺得「慢慢來」這三個字像一個很舒服的房間，舒服到沒有人想走出去。"),
  { kind: "jump", id: "jt_j5", to: "jt_64" } as ScriptNode,

  N("jt_58c", "jitang", "……好。", { sprites: S(["jitang", "center"]) }),
  T("jt_59c", "他站起來，把外套穿好。走到門口的時候，他回頭看了我一眼。"),
  N("jt_60c", "jitang", "湯你記得喝。", { sprites: S(["jitang", "center"]) }),
  T("jt_61c", "門關上。湯還在桌上。我沒有喝。"),
  { kind: "jump", id: "jt_j6", to: "jt_64" } as ScriptNode,

  T("jt_64", "十二月二十四日。小演奏廳。", { bg: "stage", sprites: EMPTY }),
  T("jt_65", "六十個座位，坐了五十七個人。Adrian在門口負責接待，穿著他那件酒紅色襯衫。Oliver在音控台，戴著耳機，一句話都不說。"),
  T("jt_66", "我坐在鋼琴前。Theodore在左前方，大提琴的琴頸靠在他的肩上。"),
  T("jt_67", "燈暗下來的時候，我忽然想起三年前的那個晚上。同樣的燈，同樣的鋼琴，只是那時候旁邊沒有人。"),
  T("jt_68", "Theodore看了我一眼，微微點頭。那個點頭的意思是：開始吧。"),
  T("jt_69", "我們開始。"),
  T("jt_70", "第七十四小節。我的手指停在那裡半拍，然後按下 E 大調。"),
  T("jt_71", "Theodore的大提琴在那個和弦上進來，不是墊底，是並肩。他沒有讓著我。"),
  T("jt_72", "那一瞬間我終於知道，這首曲子可以是兩個人的。"),
  T("jt_73", "八分鐘。最後一個音收掉的時候，廳裡安靜了兩秒，然後是掌聲。"),
  T("jt_74", "我站起來，手心全是汗。Theodore走過來，站在我旁邊，對台下鞠躬。"),
  T("jt_75", "他的手在身側，離我的手大概十公分。"),

  C("jt_76", "燈還亮著。台下還有人。", [
    O(
      "在所有人面前，握住他的手。",
      "jt_77a",
      { aff: { jitang: 8 }, creation: 4, set: ["jt_final_love"] },
      { hint: "讓整個廳都看見。這是他三年來最不敢要的東西。" },
    ),
    O(
      "在後台，跟他說「謝謝你一直照顧我」。",
      "jt_77b",
      { aff: { jitang: 2 }, set: ["jt_final_thanks"] },
      { hint: "安全，溫柔，也不會有人受傷。除了你自己。" },
    ),
    O(
      "什麼都不做，先走下台。",
      "jt_77c",
      { aff: { jitang: -6 }, set: ["jt_final_retreat"] },
      { hint: "你還沒有準備好。也許永遠不會。" },
    ),
  ]),

  T("jt_77a", "我伸出手，握住他的。", { sprites: S(["jitang", "center"]) }),
  T("jt_78a", "他的手很涼，然後很快地回握。台下有一點騷動，Adrian在門口吹了一聲口哨。Oliver在音控台後面，把燈光調暗了一格。"),
  T("jt_79a", "「Theodore。」"),
  N("jt_80a", "jitang", "嗯。", { sprites: S(["jitang", "center"]) }),
  T("jt_81a", "「我不是因為需要你才留下來的。」"),
  N("jt_82a", "jitang", "我知道。", { sprites: S(["jitang", "center"]) }),
  T("jt_83a", "「我是因為想要你。」"),
  T("jt_84a", "他笑了。那個笑跟他平常的不一樣，不是體貼，不是客氣，是有點笨拙的、屬於他自己的笑。"),
  N("jt_85a", "jitang", "好。那我也說一次。我想要你。", { sprites: S(["jitang", "center"]) }),
  T("jt_86a", "後台的走廊很冷。他把圍巾解下來，繞在我脖子上，然後低頭親了我。很輕，像在確認一個音準不準。"),
  T("jt_87a", "那個吻很短。可是在那之後，我發現自己不再害怕寫下一首曲子了。"),
  { kind: "jump", id: "jt_j7", to: "jt_88" } as ScriptNode,

  T("jt_77b", "我在後台跟他說：「謝謝你一直照顧我。」", { sprites: S(["jitang", "center"]) }),
  T("jt_78b", "他愣了一下，然後點頭。「不會。」"),
  T("jt_79b", "我們一起收琴，一起關燈。他送我到巷口，說明天會帶湯來。"),
  T("jt_80b", "我說好。他走了。我站在那裡，忽然發現自己剛剛把一句很重要的話，說成了道謝。"),
  { kind: "jump", id: "jt_j8", to: "jt_88" } as ScriptNode,

  T("jt_77c", "我沒有看他，直接走下台。", { sprites: EMPTY }),
  T("jt_78c", "後台很暗。我靠在牆上，聽見外面的掌聲慢慢停下來。"),
  T("jt_79c", "Theodore走進來，站在離我兩步的地方。他沒有問我為什麼。"),
  N("jt_80c", "jitang", "{{protagonist}}。", { sprites: S(["jitang", "center"]) }),
  T("jt_81c", "「對不起。」"),
  N("jt_82c", "jitang", "你不用對不起。", { sprites: S(["jitang", "center"]) }),
  T("jt_83c", "他幫我把外套拿過來，放在椅子上，然後走了。"),
  { kind: "jump", id: "jt_j9", to: "jt_88" } as ScriptNode,

  T("jt_88", "一月，Theodore的獨奏會。", { bg: "hall", sprites: EMPTY }),

  B(
    "jt_89",
    [
      {
        when: (s) =>
          Boolean(s.flags.c5_push_away || s.flags.c5_giveup) &&
          s.trust.jitang < 20 &&
          s.affection.jitang < 42,
        to: "jt_jbe",
      },
      {
        when: (s) =>
          s.affection.jitang >= 60 &&
          s.trust.jitang >= 5 &&
          Boolean(s.flags.jt_forgive) &&
          Boolean(s.flags.jt_final_love) &&
          Boolean(s.flags.jt_care_reverse),
        to: "jt_jhe",
      },
      {
        when: () => true,
        to: "jt_jne",
      },
    ],
    "jt_jbe",
  ),

  { kind: "jump", id: "jt_jhe", to: "end_jitang_he" } as ScriptNode,
  { kind: "jump", id: "jt_jne", to: "end_jitang_ne" } as ScriptNode,
  { kind: "jump", id: "jt_jbe", to: "end_jitang_be" } as ScriptNode,

  { kind: "ending", id: "end_jitang_he", ending: "jitang_he" } as ScriptNode,
  { kind: "ending", id: "end_jitang_ne", ending: "jitang_ne" } as ScriptNode,
  { kind: "ending", id: "end_jitang_be", ending: "jitang_be" } as ScriptNode,
];
