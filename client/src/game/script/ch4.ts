import type { ScriptNode } from "../types";
import { B,C,CARD,N,O,S,T,EMPTY } from "./helpers";
export const ch4:ScriptNode[]=[
 CARD("c4_card","第四章","潮與汐的秘密","c4_01"),T("c4_01","Greyhaven 的海風比照片裡更冷。四個人各自因工作、學業與家族修復案來到小鎮。",{bg:"seawall",sprites:EMPTY,chapter:"ch4",chapterTitle:"第四章・潮與汐的秘密"}),
 N("c4_02","luzhao","我可以陪你找照片的位置，但不會逼你說。",{sprites:S(["luzhao","left"])}),N("c4_03","jiangyan","我也不會替你決定。",{sprites:S(["jiangyan","right"])}),N("c4_04","jitang","老樹在哪裡，由你決定要不要走。",{sprites:S(["jitang","center"])}),
 C("c4_05","退潮後，你決定先與誰同行。",[
  O("與 Oliver 走舊街，談談未來。","c4_06o",{aff:{luzhao:5},trust:{luzhao:4},set:["four_interaction","future_talk"]}),
  O("與 Adrian 走海岸步道，聽《潮聲》。","c4_06a",{aff:{jiangyan:5},trust:{jiangyan:4},set:["four_interaction","regret_talk"]}),
  O("與 Theodore 對照照片和舊地圖。","c4_06t",{aff:{jitang:5},trust:{jitang:4},set:["four_interaction","past_talk"]})]),
 T("c4_06o","Oliver 說喜歡不該成為任何人停下來的理由。",{bg:"record",sprites:S(["luzhao","center"])}),T("c4_06a","Adrian 寫下《潮聲》的新結尾，不再把決定交給別人。",{bg:"seawall",sprites:S(["jiangyan","center"])}),T("c4_06t","Theodore 把地圖遞給我，沒有搶著帶路。",{bg:"record",sprites:S(["jitang","center"])}),
 T("c4_07","三條路回到同一棵老樹。土裡露出一角生鏽鐵盒。裡面只有 Evan 與 Theodore 童年寫下的兩張紙，沒有其他人的名字。",{sprites:S(["luzhao","left","jitang","center","jiangyan","right"])}),
 C("c4_08","Theodore 承認當年看見霸凌卻沒有站出去，你怎麼回應？",[
  O("「我很憤怒，但我願意聽完。」","c4_10",{personality:{gentle:1},trust:{jitang:6},creation:4,set:["box_open","memory_truth","theodore_accountability"]}),
  O("「我不原諒你，也會保留自己的界線。」","c4_10",{personality:{ice:1},trust:{jitang:3},creation:3,set:["box_open","memory_truth","theodore_boundary"]}),
  O("「那就用現在的行動負責，不是向我索取獎勵。」","c4_10",{personality:{flirt:1},trust:{jitang:-1},set:["box_open","memory_truth","theodore_accountability"]})]),
 T("c4_10","照片、日期、老樹與鐵盒拼出真相：不是超自然，也不是失憶，而是我把被拋下的恐懼藏得太深。",{effects:{set:["oliver_growth","adrian_growth","theodore_growth","four_interaction"],creation:8}}),CARD("c4_end","第五章","海的對面有什麼","c5_01")
];
