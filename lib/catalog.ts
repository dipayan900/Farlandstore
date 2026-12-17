export type Product = { id:string; name:string; category:"Ranks"|"Crate Keys"|"Bundles"|"Claim Blocks"; price:number; cadence?:string; badge?:string; description:string; perks:string[] };
const crateRows = [
 ["vote-5","Vote Crate · 5 Keys",29],["vote-12","Vote Crate · 12 Keys",59],["vote-25","Vote Crate · 25 Keys",99],["vote-60","Vote Crate · 60 Keys",199],
 ["common-3","Common Crate · 3 Keys",39],["common-8","Common Crate · 8 Keys",89],["common-20","Common Crate · 20 Keys",199],["common-50","Common Crate · 50 Keys",449],
 ["premium-2","Premium Crate · 2 Keys",59],["premium-5","Premium Crate · 5 Keys",139],["premium-12","Premium Crate · 12 Keys",299],["premium-30","Premium Crate · 30 Keys",699],
 ["mythic-1","Mythic Crate · 1 Key",99],["mythic-3","Mythic Crate · 3 Keys",249],["mythic-8","Mythic Crate · 8 Keys",599],["mythic-20","Mythic Crate · 20 Keys",1299],
 ["farland-1","Farland Crate · 1 Key",149],["farland-3","Farland Crate · 3 Keys",399],["farland-7","Farland Crate · 7 Keys",899],["farland-15","Farland Crate · 15 Keys",1799]
] as const;
export const products:Product[] = [
 {id:"vortex",name:"Vortex",category:"Ranks",price:149,cadence:"/ month",description:"A confident first step into Farland.",perks:["Exclusive prefix","Extra homes","More vaults","Monthly kit"]},
 {id:"titan",name:"Titan",category:"Ranks",price:299,cadence:"/ month",description:"More room to build your legacy.",perks:["All Vortex perks","More homes and vaults","Economy boosts","Enhanced monthly kit"]},
 {id:"eclipse",name:"Eclipse",category:"Ranks",price:499,cadence:"/ month",description:"A premium identity with exclusive cosmetics.",perks:["All Titan perks","Premium prefix","Extra homes and vaults","Exclusive cosmetics"]},
 {id:"overlord",name:"Overlord",category:"Ranks",price:799,cadence:"/ month",badge:"BEST VALUE",description:"Priority and prestige for dedicated players.",perks:["All Eclipse perks","Elite prefix","Economy boost","Exclusive kit","Priority queue"]},
 {id:"immortal",name:"Immortal",category:"Ranks",price:1299,cadence:"/ month",badge:"MOST POPULAR",description:"The ultimate Farland rank experience.",perks:["All Overlord perks","Legendary prefix","Exclusive name color","Ultimate rank perks","Ultimate monthly kit"]},
 ...crateRows.map(([id,name,price])=>({id,name,category:"Crate Keys" as const,price,description:"Reward contents and drop odds must be published before live sales.",perks:["Digital key package","Odds and rewards shown before purchase","Delivered after verified payment"]})),
 {id:"starter-bundle",name:"Starter Bundle",category:"Bundles",price:199,description:"A curated pack for a fresh adventure.",perks:["15 Vote Keys","5 Common Keys","2 Premium Keys"]},
 {id:"premium-bundle",name:"Premium Bundle",category:"Bundles",price:499,badge:"POPULAR",description:"A bigger reward pack for your next chapter.",perks:["30 Vote Keys","12 Common Keys","5 Premium Keys","2 Mythic Keys"]},
 {id:"ultimate-bundle",name:"Ultimate Bundle",category:"Bundles",price:999,description:"The complete Farland key collection.",perks:["60 Vote Keys","25 Common Keys","10 Premium Keys","5 Mythic Keys","2 Farland Keys"]},
 ...([
 ["starter-claims","Starter Pack",5000,49],["builder","Builder Pack",10000,89],["village","Village Pack",25000,199],["kingdom","Kingdom Pack",50000,349],["empire","Empire Pack",100000,599],["legendary","Legendary Pack",250000,1199]
 ] as const).map(([id,name,blocks,price])=>({id,name,category:"Claim Blocks" as const,price,badge:id==="builder"?"POPULAR":id==="kingdom"?"BEST VALUE":undefined,description:blocks.toLocaleString("en-IN")+" permanent claim blocks.",perks:[blocks.toLocaleString("en-IN")+" claim blocks","Permanent entitlement","Delivered after verified payment"]}))
];