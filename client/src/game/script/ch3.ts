import type { ScriptNode } from "../types";
import { C, CARD, N, O, S, T, EMPTY } from "./helpers";
export const ch3: ScriptNode[]=[
 CARD("c3_card","第三章","曾遺忘的童年","c3_01"),T("c3_01","藝術聯展開幕，Theodore Ashford 站在我的海岸裝置前。",{bg:"record",sprites:EMPTY,chapter:"ch3",chapterTitle:"第三章・曾遺忘的童年"}),
 N("c3_02","jitang","退潮後的礁石，留出讓光穿過的縫隙。你的作品很像 Greyhaven。",{sprites:S(["jitang","center"])}),T("c3_03","他拿出一張舊照片：兩個孩子站在海邊老樹下，背面寫著十年前的日期。"),
 C("c3_04","面對童年的線索：",[
  O("「我想自己查清楚，不需要你替我回憶。」","c3_05a",{personality:{gentle:1},trust:{jitang:4},creation:2,set:["theodore_boundary"]}),
  O("「我需要距離。現在的你對我仍是陌生人。」","c3_05b",{personality:{ice:1},trust:{jitang:5},set:["theodore_distance"]}),
  O("「童年好友重逢，聽起來很浪漫。」","c3_05c",{personality:{flirt:1},aff:{jitang:4},trust:{jitang:-1},set:["theodore_romance"]})]),
 N("c3_05a","jitang","我會把線索給你，但不替你下答案。",{sprites:S(["jitang","center"])}),N("c3_05b","jitang","你不需要為童年的承諾負責。",{sprites:S(["jitang","center"])}),N("c3_05c","jitang","那時候的你只想要一個不會走開的朋友。",{sprites:S(["jitang","center"])}),
 T("c3_06","照片、日期與舊地圖把我們帶回老樹。Theodore 說出十年前我被霸凌時，他看見了卻因家族壓力袖手旁觀。"),N("c3_07","jitang","我沒有資格用害怕替自己辯護。你可以不原諒我。",{sprites:S(["jitang","center"])}),
 C("c3_08","你如何面對他的坦白？",[
  O("「我會自己查證，但願意繼續談。」","c3_10",{personality:{gentle:1},aff:{jitang:5},trust:{jitang:5},set:["theodore_growth","greyhaven_trip"]}),
  O("「我需要界線。請不要替我決定。」","c3_10",{personality:{ice:1},trust:{jitang:5},set:["theodore_growth","greyhaven_trip"]}),
  O("「那就用現在的行動贖罪。」","c3_10",{personality:{flirt:1},aff:{jitang:3},trust:{jitang:-1},set:["theodore_growth","greyhaven_trip"]})]),
 T("c3_10","展廳出口，Oliver 與 Adrian 也抵達。四個人的路第一次交會。",{sprites:S(["luzhao","left","jitang","center","jiangyan","right"]),effects:{set:["four_interaction"]}}),CARD("c3_end","第四章","潮與汐的秘密","c4_01")
];
