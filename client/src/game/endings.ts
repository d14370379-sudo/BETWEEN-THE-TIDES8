import type { EndingDef } from "./types";
export const ENDINGS: EndingDef[]=[
 {id:"luzhao_he",index:1,name:"與你共赴未來",type:"HE",target:"luzhao",tagline:"Oliver 願意與你一起生活，也保留彼此的選擇。",bg:"dawn",paragraphs:["你們約定一起看海，卻不要求任何人為愛停下自己的路。"]},
 {id:"jiangyan_he",index:2,name:"與你共赴未來",type:"HE",target:"jiangyan",tagline:"Adrian 把明天交給你共同商量。",bg:"stage",paragraphs:["《潮聲》的最後一個音落下，你們決定從今天開始重新學習信任。"]},
 {id:"jitang_he",index:3,name:"與你共赴未來",type:"HE",target:"jitang",tagline:"Theodore 不再用童年的約定替你決定未來。",bg:"dawn",paragraphs:["你們把鐵盒交給過去，為現在寫下新的相處方式。"]},
 {id:"be_tide",index:4,name:"沉入海底的約定",type:"BE",target:"none",tagline:"沒有人死亡，只是關係在一次次逃避裡退潮。",bg:"rain",paragraphs:["你回到倫敦，承認界線不是錯，卻也承認自己沒有誠實面對每個人的感情。"]},
 {id:"oe_tides",index:5,name:"潮與汐之下",type:"OE",target:"solo",tagline:"你先選擇完成自己的作品。",bg:"dawn",paragraphs:["三個名字仍在聯絡簿裡，但你不必立刻選擇。"]},
 {id:"hidden_all",index:6,name:"為什麼我們不能一起？",type:"HIDDEN",target:"all",tagline:"四個自由的人，在充分討論後明確同意一起試著走下去。",bg:"stage",paragraphs:["你們逐一確認願意，也說明界線、重新協商與退出的方式。這不是海王人格的獎品，而是四方自由而誠實的同意。"]},
 {id:"luzhao_ne",index:7,name:"潮聲仍在遠方",type:"OE",target:"luzhao",tagline:"你和 Oliver 沒有走到戀人，卻學會在沉默之前把話說完。",bg:"dawn",paragraphs:["他仍會在海堤邊替你留一個位置。你們沒有許下永遠，只把下一次見面交給真實的生活。"]},
 {id:"luzhao_be",index:8,name:"沒有回頭的浪",type:"BE",target:"luzhao",tagline:"Oliver 把最後一句挽留收回，讓你們停在來不及說清楚的那一天。",bg:"rain",paragraphs:["潮水退去後，沙灘上只剩被沖淡的腳印。你知道他曾經等過，而你沒有回頭。"]},
 {id:"jiangyan_ne",index:9,name:"未完成的樂章",type:"OE",target:"jiangyan",tagline:"Adrian 完成了演出，卻沒有把未說出口的心意寫進最後一個音。",bg:"stage",paragraphs:["散場後他向你點頭，像對一位重要的合作者致意。掌聲很遠，你們都明白有些旋律只能停在這裡。"]},
 {id:"jiangyan_be",index:10,name:"靜音之後",type:"BE",target:"jiangyan",tagline:"你們用冷淡保護自己，最後連真相也失去了被聽見的機會。",bg:"rain",paragraphs:["劇場的燈一盞盞熄滅。Adrian 沒有責怪你，你也沒有再追問；這段關係就這樣安靜地落幕。"]},
 {id:"jitang_ne",index:11,name:"各自的航線",type:"OE",target:"jitang",tagline:"Theodore 願意放手，讓你們把喜歡留在不必承諾的距離。",bg:"dawn",paragraphs:["你們仍偶爾交換近況，卻不再把明天綁在同一張船票上。這不是失敗，只是兩條航線選了不同的方向。"]},
 {id:"jitang_be",index:12,name:"碎裂的鐵盒",type:"BE",target:"jitang",tagline:"童年的約定成了枷鎖，直到最後也沒有人真正說出想要什麼。",bg:"rain",paragraphs:["鐵盒在抽屜深處合上。你們都曾經伸手，卻在最需要坦白的時候選擇了逃開。"]}
];
export const ENDING_MAP=Object.fromEntries(ENDINGS.map(e=>[e.id,e]));
export const ENDING_TYPE_LABEL={HE:"HE・與你共赴未來",BE:"BE・沉入海底的約定",OE:"OE・潮與汐之下",HIDDEN:"HIDDEN・為什麼我們不能一起？"} as const;
