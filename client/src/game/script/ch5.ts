import type { ScriptNode } from "../types";
import { B,C,CARD,N,O,S,T,EMPTY } from "./helpers";
export const ch5:ScriptNode[]=[
 CARD("c5_card","第五章","海的對面有什麼","c5_01"),T("c5_01","Greyhaven 的最後幾日，三個人各自完成一件成長：Oliver 不再把喜歡變成等待，Adrian 完成《潮聲》，Theodore 交還所有童年線索。",{bg:"dawn",sprites:EMPTY,chapter:"ch5",chapterTitle:"第五章・海的對面有什麼"}),
 T("c5_02","我打開鐵盒，在新的紙條上寫下：「希望未來的我，能勇敢選擇自己想要的幸福。」"),
 C("c5_03","回到小劇場，四個人把感情說清楚。",[
  O("「我對你們都有感情，但不要求任何人接受同一種關係。」","c5_04a",{personality:{gentle:1},aff:{luzhao:3,jiangyan:3,jitang:3},trust:{luzhao:4,jiangyan:4,jitang:4},set:["evan_honest","four_conversation","final_commit"]}),
  O("「我珍惜你們，但想先獨自完成作品。」","c5_04b",{personality:{ice:1},creation:6,set:["evan_honest","final_open"]}),
  O("「我還不想回答。你們可以等我嗎？」","c5_04c",{personality:{flirt:1},aff:{luzhao:-5,jiangyan:-5,jitang:-5},trust:{luzhao:-6,jiangyan:-6,jitang:-6},set:["evan_avoidance"]})]),
 N("c5_04a","luzhao","我想聽完每一個人的答案，再決定自己能不能走進去。",{sprites:S(["luzhao","left","jiangyan","center","jitang","right"])}),N("c5_04b","jiangyan","這不是拒絕自己，而是先選擇自己的生活。",{sprites:S(["luzhao","left","jiangyan","center","jitang","right"])}),N("c5_04c","jitang","反覆讓人等待，也會成為一種傷害。",{sprites:S(["luzhao","left","jiangyan","center","jitang","right"])}),
 B("c5_check",[{when:s=>Boolean(s.flags.evan_honest&&s.flags.four_conversation&&s.flags.final_commit&&s.affection.luzhao>=30&&s.affection.jiangyan>=30&&s.affection.jitang>=30&&s.trust.luzhao>=15&&s.trust.jiangyan>=15&&s.trust.jitang>=15),to:"c5_hidden"},{when:s=>Boolean(s.flags.evan_avoidance)||Math.min(s.trust.luzhao,s.trust.jiangyan,s.trust.jitang)<18,to:"c5_be"},{when:s=>Boolean(s.flags.evan_honest&&s.flags.final_commit&&Math.max(s.affection.luzhao,s.affection.jiangyan,s.affection.jitang)>=38),to:"c5_he"}],"c5_oe"),
 T("c5_hidden","四個自由的人逐一確認願意，也說明可以重新協商與退出的界線。這不是海王人格的獎品，而是四方明確同意。"),{kind:"ending",id:"end_hidden",ending:"hidden_all"},
 B("c5_he",[{when:s=>s.affection.luzhao>=s.affection.jiangyan&&s.affection.luzhao>=s.affection.jitang,to:"c5_he_l"},{when:s=>s.affection.jiangyan>=s.affection.jitang,to:"c5_he_a"}],"c5_he_t"),
 T("c5_he_l","Oliver 牽住我的手。我們不把未來說成保證，而是說成每天都能重新確認的選擇。"),{kind:"ending",id:"end_he_l",ending:"luzhao_he"},
 T("c5_he_a","Adrian 把《潮聲》的新譜放進我手裡，問我願不願意一起商量明天。"),{kind:"ending",id:"end_he_a",ending:"jiangyan_he"},
 T("c5_he_t","Theodore 沒有把童年的約定當成答案。我們為現在寫下新的相處方式。"),{kind:"ending",id:"end_he_t",ending:"jitang_he"},
 T("c5_oe","我回到倫敦完成海岸作品。三個名字仍在聯絡簿裡，但我不必立刻選擇。"),{kind:"ending",id:"end_oe",ending:"oe_tides"},
 T("c5_be","沒有人死亡，也沒有人欠我一個原諒；只是我一次次把門關上，最後沒有人再敲。"),{kind:"ending",id:"end_be",ending:"be_tide"}
];
