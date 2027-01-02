import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

/** YouTube thumbnail, designed on 1920x1080.
 *  Text colours are all above 7:1 (WCAG AAA) on the dark background. */
const K = { bg:"#05070d", white:"#ffffff", cyan:"#9be7ff", yellow:"#ffd21f", steel:"#d5deea", mid:"#8c9ab5" };

const gearPath = (r:number, teeth:number, depth:number) => Array.from({length:teeth*4}, (_,i) => {
  const a = (i/(teeth*4))*Math.PI*2, q = i%4 < 2 ? r : r-depth;
  return `${i ? "L" : "M"}${(Math.cos(a)*q).toFixed(1)} ${(Math.sin(a)*q).toFixed(1)}`;
}).join("") + "Z";

const Sprocket: React.FC<{x:number,y:number,r:number,rot?:number}> = ({x,y,r,rot=0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={gearPath(r, 22, r*0.13)} fill="url(#metal)"/>
    <circle r={r*0.68} fill="none" stroke={K.mid} strokeWidth={r*0.05}/>
    {[0,72,144,216,288].map(a => <ellipse key={a} transform={`rotate(${a}) translate(${r*0.46} 0)`} rx={r*0.13} ry={r*0.17} fill={K.bg}/>)}
    <circle r={r*0.17} fill={K.bg} stroke={K.steel} strokeWidth={r*0.07}/>
  </g>);

const Chain: React.FC<{d:[number,number][]}> = ({d:[a,b,c,e]}) => {
  const pt = (t:number) => [0,1].map(i => (1-t)**3*a[i] + 3*(1-t)**2*t*b[i] + 3*(1-t)*t*t*c[i] + t**3*e[i]);
  const n = 13;
  return <g>{Array.from({length:n}, (_,i) => {
    const [x1,y1] = pt(i/n), [x2,y2] = pt((i+1)/n);
    const len = Math.hypot(x2-x1,y2-y1), ang = Math.atan2(y2-y1,x2-x1)*180/Math.PI;
    return <g key={i} transform={`translate(${x1} ${y1}) rotate(${ang})`}>
      <rect x={-15} y={i%2 ? -15 : -21} width={len+30} height={i%2 ? 30 : 42} rx={i%2 ? 15 : 21} fill={i%2 ? K.mid : "url(#metal)"}/>
      <circle r={8} fill={K.bg}/><circle cx={len} r={8} fill={K.bg}/>
    </g>;
  })}</g>;
};

const Headlight: React.FC<{x:number,y:number,s:number}> = ({x,y,s}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-6)`}>
    <circle r="235" fill="url(#lamp)"/>
    {[-34,0,34].map(a => <rect key={a} transform={`rotate(${a}) translate(-215 -8)`} width="70" height="16" rx="8" fill={K.yellow}/>)}
    <path d="M10 -112 C150 -100 165 100 10 112 Z" fill="#46536e"/>
    <ellipse rx="92" ry="124" fill="url(#metal)"/>
    <ellipse rx="70" ry="102" fill="url(#lens)"/>
    {[-36,0,36].map(v => <path key={v} d={`M-56 ${v} Q0 ${v+14} 56 ${v}`} stroke="#e8b400" strokeWidth="4" fill="none" opacity="0.6"/>)}
    <ellipse cx="-24" cy="-48" rx="18" ry="32" fill="#fff" opacity="0.9"/>
  </g>);

const Plug: React.FC<{x:number,y:number,rot:number}> = ({x,y,rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="-9" y="-92" width="18" height="24" rx="4" fill="url(#metal)"/>
    <rect x="-18" y="-70" width="36" height="64" rx="12" fill={K.white}/>
    {[-56,-42,-28].map(v => <rect key={v} x="-21" y={v} width="42" height="6" rx="3" fill={K.steel}/>)}
    <rect x="-30" y="-8" width="60" height="32" rx="5" fill="url(#metal)"/>
    {[28,39,50].map(v => <rect key={v} x="-20" y={v} width="40" height="8" rx="3" fill={K.mid}/>)}
    <path d="M-12 60 V74 H10" stroke={K.steel} strokeWidth="7" fill="none"/>
  </g>);

const Nut: React.FC<{x:number,y:number,r:number}> = ({x,y,r}) => (
  <g transform={`translate(${x} ${y}) rotate(14)`}>
    <path d={[0,1,2,3,4,5].map(i => `${i?"L":"M"}${r*Math.cos(i*Math.PI/3)} ${r*Math.sin(i*Math.PI/3)}`).join("")+"Z"} fill="url(#metal)"/>
    <circle r={r*0.45} fill={K.bg} stroke={K.mid} strokeWidth={r*0.1}/>
  </g>);

const Mark: React.FC<{x:number,y:number,size:number,rot:number,blur:number}> = ({x,y,size,rot,blur}) => (
  <div style={{position:"absolute", left:x, top:y, fontSize:size, fontWeight:700, lineHeight:1, color:K.yellow, transform:`rotate(${rot}deg)`, filter:`blur(${blur}px)`, opacity:0.8}}>?</div>);

const Word: React.FC<{cx:number,color:string,top:string}> = ({cx,color,top}) => (
  <div style={{position:"absolute", left:cx-400, width:800, top:10, textAlign:"center", color, fontWeight:700, lineHeight:1.12, textShadow:"0 0 24px #05070d, 0 8px 20px #05070d"}}>
    <div style={{fontSize:300}}>{top}</div>
    <div style={{fontSize:270, marginTop:-40}}>বিম?</div>
  </div>);

export const Thumb: React.FC = () => (<AbsoluteFill style={{fontFamily:"Hind", background:K.bg, overflow:"hidden"}}>
  <AbsoluteFill style={{background:"radial-gradient(ellipse 760px 620px at 50% 58%, #26365e 0%, #05070d 100%)"}}/>
  <Word cx={410} color={K.cyan} top="হাই"/>
  <Word cx={1510} color={K.yellow} top="লো"/>
  <Mark x={18} y={420} size={250} rot={-18} blur={5}/>
  <Mark x={1790} y={470} size={230} rot={16} blur={5}/>
  <Img src={staticFile("rider.png")} style={{position:"absolute", left:0, top:0, width:1920, height:1083, filter:"drop-shadow(0 0 22px rgba(155,231,255,0.35))"}}/>
  <svg width="1920" height="1080" style={{position:"absolute", left:0, top:0}}>
    <defs>
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="0.5" stopColor="#c3cede"/><stop offset="1" stopColor="#8c9ab5"/></linearGradient>
      <radialGradient id="lens"><stop offset="0" stopColor="#ffffff"/><stop offset="0.55" stopColor="#fff3b0"/><stop offset="1" stopColor="#ffd21f"/></radialGradient>
      <radialGradient id="lamp"><stop offset="0" stopColor="#ffd21f" stopOpacity="0.75"/><stop offset="1" stopColor="#ffd21f" stopOpacity="0"/></radialGradient>
    </defs>
    <Chain d={[[-30,700],[230,560],[40,800],[300,760]]}/>
    <Sprocket x={150} y={930} r={150} rot={8}/>
    <Nut x={400} y={1000} r={44}/>
    <Headlight x={1720} y={770} s={1.05}/>
    <Plug x={1570} y={985} rot={38}/>
    <Nut x={1860} y={1010} r={36}/>
  </svg>
  <div style={{position:"absolute", left:0, right:0, bottom:26, display:"flex", justifyContent:"center"}}>
    <div style={{background:K.yellow, color:K.bg, fontSize:104, fontWeight:700, lineHeight:1.35, padding:"0 56px", borderRadius:24, border:`8px solid ${K.bg}`, boxShadow:"0 12px 40px #000"}}>ভুল করলেই বিপদ!</div>
  </div>
  <Img src={staticFile("logo.svg")} style={{position:"absolute", left:815, top:16, width:290}}/>
</AbsoluteFill>);
