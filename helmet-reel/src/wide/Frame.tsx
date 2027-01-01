import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C } from "../theme";
import { art, Sky } from "./art";
import timeline from "./timeline.json";

const colors: Record<string,string> = {a: C.amber, g: C.green, r: C.red, w: C.warm};
export const Frame: React.FC<{id:string}> = ({id}) => {
  if (id === "intro") return (<AbsoluteFill><svg width="1920" height="1080"><Sky/><circle cx="960" cy="540" r="400" fill={C.blue} opacity="0.25"/></svg>
    <Img src={staticFile("logo.svg")} style={{position:"absolute", left:510, top:290, width:900}}/></AbsoluteFill>);
  const s = timeline.find(x => x.id === id)!;
  const first = s.say.split(/(?<=[।?])\s/)[0];
  const end = id === "thanks";
  return (<AbsoluteFill style={{fontFamily:"Hind", color:C.text, textAlign:"center"}}>
    <svg width="1920" height="1080">{art[id]()}</svg>
    <div style={{position:"absolute", top:48, width:"100%", textShadow:"0 6px 24px #000"}}>
      <div style={{fontSize:46, fontWeight:500}}>{s.kicker} · {s.mid}</div>
      <div style={{fontSize:104, fontWeight:700, color:colors[s.accent], lineHeight:1.4}}>{s.hero}</div>
    </div>
    {end
      ? <Img src={staticFile("logo.svg")} style={{position:"absolute", left:600, top:380, width:720}}/>
      : <Img src={staticFile("logo.svg")} style={{position:"absolute", right:44, top:30, width:230}}/>}
    <div style={{position:"absolute", bottom:38, left:180, right:180, textWrap:"balance"}}>
      <span style={{fontSize:42, fontWeight:700, lineHeight:1.85, background:"rgba(5,8,16,.82)", padding:"6px 18px", borderRadius:14, boxDecorationBreak:"clone", WebkitBoxDecorationBreak:"clone"}}>{first}</span>
    </div>
  </AbsoluteFill>);
};
