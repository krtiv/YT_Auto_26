import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C } from "../theme";
import { art, Sky } from "./art";
import { Time } from "./motion";
import { p, pop, wave } from "../anim";
import timeline from "./timeline.json";

const colors: Record<string,string> = {a: C.amber, g: C.green, r: C.red, w: C.warm};
export const Frame: React.FC<{id:string; t?:number; sub?:string}> = ({id, t = 99, sub}) => {
  if (id === "intro") { const k = pop(t, 0.3); return (<AbsoluteFill><Time.Provider value={{t, id}}><svg width="1920" height="1080"><Sky/><circle cx="960" cy="540" r={400*p(t,0,1.2)+wave(t,6)} fill={C.blue} opacity="0.25"/></svg></Time.Provider>
    <Img src={staticFile("logo.svg")} style={{position:"absolute", left:510, top:290, width:900, opacity:p(t,0.3,0.5), transform:`scale(${0.8+0.2*k+0.01*t})`}}/></AbsoluteFill>); }
  const s = timeline.find(x => x.id === id)!;
  const first = s.say.split(/(?<=[।?])\s/)[0];
  const end = id === "thanks";
  return (<AbsoluteFill style={{fontFamily:"Hind", color:C.text, textAlign:"center"}}>
    <Time.Provider value={{t, id}}><svg width="1920" height="1080">{art[id]()}</svg></Time.Provider>
    <div style={{position:"absolute", top:48, width:"100%", textShadow:"0 6px 24px #000"}}>
      <div style={{fontSize:46, fontWeight:500, opacity:p(t,0,0.3), transform:`translateY(${24*(1-p(t,0,0.4))}px)`}}>{s.kicker} · {s.mid}</div>
      <div style={{fontSize:104, fontWeight:700, color:colors[s.accent], lineHeight:1.4, opacity:p(t,0.1,0.2), transform:`scale(${0.7+0.3*pop(t,0.12)})`}}>{s.hero}</div>
    </div>
    {end
      ? <Img src={staticFile("logo.svg")} style={{position:"absolute", left:600, top:380, width:720, opacity:p(t,0.4,0.6), transform:`scale(${0.75+0.25*pop(t,0.4)})`}}/>
      : <Img src={staticFile("logo.svg")} style={{position:"absolute", right:44, top:30, width:230}}/>}
    {(t >= 99 || sub) && <div style={{position:"absolute", bottom:38, left:180, right:180, textWrap:"balance"}}>
      <span style={{fontSize:42, fontWeight:700, lineHeight:1.85, background:"rgba(5,8,16,.82)", padding:"6px 18px", borderRadius:14, boxDecorationBreak:"clone", WebkitBoxDecorationBreak:"clone"}}>{t >= 99 ? first : sub}</span>
    </div>}
  </AbsoluteFill>);
};
