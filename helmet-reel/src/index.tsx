import React, {useEffect, useState} from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { art, scenes } from "./scenes";
import { C } from "./theme";

const faces = ["bengali","latin"].flatMap(s => ["500","700"].map(w =>
  new FontFace("Hind", `url(${staticFile(`hind-siliguri-${s}-${w}-normal.woff2`)})`, {weight: w,
    unicodeRange: s === "latin" ? "U+0000-00FF" : "U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC,U+2713"})));

/** storyboard frame: the settled look of one scene (animation is added after approval) */
const Board: React.FC<{id:string}> = ({id}) => {
  const [h] = useState(() => delayRender());
  useEffect(() => { Promise.all(faces.map(f => f.load())).then(fs => { fs.forEach(f => document.fonts.add(f)); continueRender(h); }); }, [h]);
  const s = scenes.find(x => x.id === id)!;
  return (<AbsoluteFill style={{fontFamily:"Hind", color:C.text, textAlign:"center"}}>
    <svg width="1080" height="1920">{art[id]()}</svg>
    <div style={{position:"absolute", top:190, width:"100%", textShadow:"0 6px 24px #000"}}>
      <div style={{fontSize:62, fontWeight:500}}>{s.kicker}</div>
      <div style={{fontSize:s.hero.length > 14 ? 92 : 140, fontWeight:700, color:s.accent, lineHeight:1.35}}>{s.hero}</div>
    </div>
    <div style={{position:"absolute", bottom:230, left:70, right:70, textWrap:"balance"}}>
      <span style={{fontSize:50, fontWeight:700, lineHeight:1.95, background:"rgba(5,8,16,.82)", padding:"8px 20px", borderRadius:16, boxDecorationBreak:"clone", WebkitBoxDecorationBreak:"clone"}}>{s.sub}</span>
    </div>
  </AbsoluteFill>);
};

registerRoot(() => <Composition id="Board" component={Board} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{id:"night"}}/>);
