import React from "react";
import { AbsoluteFill } from "remotion";
import { art, scenes } from "./scenes";
import { C } from "./theme";
import { p, pop, wave } from "./anim";

/** one scene at local time t: illustration, headline, subtitle */
export const Frame: React.FC<{id:string; t:number}> = ({id, t}) => {
  const s = scenes.find(x => x.id === id)!;
  const k = pop(t, 0.12), sub = p(t, 0.05, 0.3);
  return (<AbsoluteFill style={{fontFamily:"Hind", color:C.text, textAlign:"center"}}>
    <svg width="1080" height="1920">{art[id](t)}</svg>
    <div style={{position:"absolute", top:190, width:"100%", textShadow:"0 6px 24px #000"}}>
      <div style={{fontSize:62, fontWeight:500, opacity:p(t,0,0.3), transform:`translateY(${30*(1-p(t,0,0.4))}px)`}}>{s.kicker}</div>
      <div style={{fontSize:s.hero.length > 14 ? 92 : 140, fontWeight:700, color:s.accent, lineHeight:1.35, opacity:Math.min(1,k), transform:`translateY(${40*(1-k)+wave(t,4,0.4)}px) scale(${0.7+0.3*k})`}}>{s.hero}</div>
    </div>
    <div style={{position:"absolute", bottom:230, left:70, right:70, textWrap:"balance", opacity:sub, transform:`translateY(${24*(1-sub)}px)`}}>
      <span style={{fontSize:50, fontWeight:700, lineHeight:1.95, background:"rgba(5,8,16,.82)", padding:"8px 20px", borderRadius:16, boxDecorationBreak:"clone", WebkitBoxDecorationBreak:"clone"}}>{s.sub}</span>
    </div>
  </AbsoluteFill>);
};
