import type { ScriptNode } from "../types";
import { C, CARD, N, O, S, T, EMPTY } from "./helpers";
export const ch2: ScriptNode[]=[
 CARD("c2_card","第二章","未完成的樂章","c2_01"),T("c2_01","倫敦音樂廳後台，Adrian Laurent 正在擦拭琴弓。兩年前，他是我的前任。",{bg:"hall",sprites:EMPTY,chapter:"ch2",chapterTitle:"第二章・未完成的樂章"}),
 N("c2_02","jiangyan","演出前不接受採訪。除非你是設計師。",{sprites:S(["jiangyan","center"])}),T("c2_03","我們的分手不是不愛，而是他替我決定我承受不起他的失敗。"),
 C("c2_04","面對 Adrian 的帶刺開場白：",[
  O("「這是工作。先看設計稿。」","c2_05a",{personality:{gentle:1},trust:{jiangyan:3},set:["adrian_work"]}),
  O("「不滿意可以請主辦方換人。」","c2_05b",{personality:{ice:1},aff:{jiangyan:3},set:["adrian_push"]}),
  O("「兩年不見，你還是把分手說得像行程安排。」","c2_05c",{personality:{flirt:1},aff:{jiangyan:3},trust:{jiangyan:-1},set:["adrian_bite"]})]),
 N("c2_05a","jiangyan","你倒是學會公私分明了。",{sprites:S(["jiangyan","center"])}),N("c2_05b","jiangyan","脾氣變大了。",{sprites:S(["jiangyan","center"])}),N("c2_05c","jiangyan","閉嘴，看你的稿。",{sprites:S(["jiangyan","center"])}),
 T("c2_06","他把未完成的曲子《潮聲》交給我。旋律停在一個沒有解決的和弦。"),N("c2_07","jiangyan","我以前以為替你做決定是保護。其實只是我害怕你看見我失敗。",{sprites:S(["jiangyan","center"])}),
 C("c2_08","你如何回應他的道歉？",[
  O("「你不該替我決定。但我願意聽你把話說完。」","c2_09a",{personality:{gentle:1},aff:{jiangyan:4},trust:{jiangyan:5},set:["adrian_growth","adrian_trust"]}),
  O("「道歉我收下。以後看你的行動。」","c2_09b",{personality:{ice:1},trust:{jiangyan:6},set:["adrian_growth","adrian_boundary"]}),
  O("「把《潮聲》寫完，再談追回前任。」","c2_09c",{personality:{flirt:1},aff:{jiangyan:4},trust:{jiangyan:-1},set:["adrian_growth"]})]),
 N("c2_09a","jiangyan","好。我會把選擇還給你。",{sprites:S(["jiangyan","center"])}),N("c2_09b","jiangyan","信任不是一句對不起就能恢復。",{sprites:S(["jiangyan","center"])}),N("c2_09c","jiangyan","我會寫完給你聽。",{sprites:S(["jiangyan","center"])}),
 T("c2_10","他在最後一個音留下空白。那不是結束，而是允許我決定要不要留下。",{effects:{set:["adrian_done"]}}),CARD("c2_end","第三章","曾遺忘的童年","c3_01")
];
