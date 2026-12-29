import type { ScriptNode } from "../types";
import { C, CARD, N, O, S, T, EMPTY } from "./helpers";
export const prologue: ScriptNode[] = [
 CARD("p_card","序章","故事的起點","p01"),
 T("p01","秋季學期的第一個星期一，倫敦的雨把窗玻璃洗成一片灰。",{bg:"apartment",sprites:EMPTY,chapter:"prologue",chapterTitle:"序章・故事的起點"}),
 T("p02","我叫 Evan Hayes，二十二歲，設計系大三。桌上有一張未完成的海岸草圖，手機裡有三個催稿訊息。"),
 T("p03","草圖裡有海，也有一棵向風歪斜的老樹。我不知道自己為什麼畫得出它。"),
 C("p04","面對新學期第一個催促，你用什麼語氣回應？",[
  O("「我知道了，截止前會交。」","p05a",{personality:{gentle:1},creation:2,set:["p_gentle"]}),
  O("「催我沒有用。截止前會交。」","p05b",{personality:{ice:1},creation:2,set:["p_cold"]}),
  O("「這麼早就想我？我會記得你的關心。」","p05c",{personality:{flirt:1},creation:2,set:["p_flirt"]})]),
 T("p05a","對方在門外笑了一聲。我決定先去工作室。"),T("p05b","門外安靜了兩秒。我決定先去工作室。"),T("p05c","門外傳來一聲「你又來了」。我笑著決定先去工作室。"),
 N("p06","luzhao","Evan 學長？這裡有人坐嗎？",{bg:"record",sprites:S(["luzhao","center"])}),
 T("p07","黑髮青年抱著兩杯咖啡。他說自己叫 Oliver Bennett，金融系一年級。"),
 C("p08","Oliver 把其中一杯推到你面前。",[
  O("「坐吧。你看起來需要有人陪。」","p09a",{personality:{gentle:1},aff:{luzhao:3},trust:{luzhao:2},set:["oliver_warm"]}),
  O("「可以。但我今天不打算聊天。」","p09b",{personality:{ice:1},trust:{luzhao:2},set:["oliver_boundary"]}),
  O("「如果咖啡是給我的，坐近一點也可以。」","p09c",{personality:{flirt:1},aff:{luzhao:4},trust:{luzhao:-1},set:["oliver_spark"]})]),
 N("p09a","luzhao","好。我會很安靜……大概。",{sprites:S(["luzhao","center"])}),N("p09b","luzhao","好，謝謝你願意讓我坐。",{sprites:S(["luzhao","center"])}),N("p09c","luzhao","那、那我坐近一點。",{sprites:S(["luzhao","center"])}),
 T("p10","離開咖啡廳時，我在資料夾裡又看見那張海岸照片。老樹的枝影與 Oliver 的聲音重疊在一起。"),
 T("p11","手機同時收到設計合作邀請：特邀小提琴家 Adrian Laurent。信件最後還附著 Greyhaven 的海岸照片。"),
 CARD("p_end","第一章","意料外的會面","c1_01")
];
