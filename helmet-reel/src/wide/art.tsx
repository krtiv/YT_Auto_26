import React from "react";
import { C } from "../theme";
import { Rider as R0, Person, Helmet } from "../art";
import { In, useT, useAt, Time } from "./motion";
import { p, pop, wave } from "../anim";

const G = 860; // road line
const Rider = (a: React.ComponentProps<typeof R0> & {at?:number}) => { const {t} = useT(); const k = p(t, a.at ?? 0, 1.3);
  return <R0 {...a} x={a.x + (a.flip ? 500 : -500)*(1-k)*(a.s && a.s < 0.7 ? 0.2 : 1)} y={a.y + (t < 99 ? wave(t + a.x, 3, 2.2) : 0)}/>; };
export const Sky = () => { const {t} = useT(); return (<g>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.ink}/><stop offset="1" stopColor={C.sky}/></linearGradient>
    <radialGradient id="glare"><stop offset="0" stopColor="#fff"/><stop offset="0.18" stopColor="#fff6d5" stopOpacity="0.95"/><stop offset="0.5" stopColor={C.warm} stopOpacity="0.35"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></radialGradient>
    <linearGradient id="beamR" x1="0" x2="1"><stop offset="0" stopColor={C.warm} stopOpacity="0.85"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></linearGradient>
    <linearGradient id="beamL" x1="1" x2="0"><stop offset="0" stopColor={C.warm} stopOpacity="0.85"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#sky)"/>
  {Array.from({length: 60}).map((_, i) => <circle key={i} cx={(i*331)%1920} cy={(i*83)%420} r={1.5+(i%3)} fill="#fff" opacity={Math.max(0.05, 0.2+(i%4)*0.12 + (t < 99 ? wave(t+i*0.37, 0.12, 0.4) : 0))}/>)}
  <circle cx="130" cy="130" r="46" fill="#e8eefc"/><circle cx="150" cy="115" r="42" fill={C.ink}/>
</g>); };
const Road = () => (<g><rect y={G} width="1920" height={1080-G} fill={C.road}/><rect y={G} width="1920" height="8" fill={C.steel} opacity="0.5"/>
  {Array.from({length: 9}).map((_, i) => <rect key={i} x={40+i*220} y={G+90} width="110" height="14" rx="7" fill={C.line} opacity="0.45"/>)}</g>);
const Night = ({children}: {children: React.ReactNode}) => <><Sky/><Road/>{children}</>;

const Glare = ({x,y,r,o=1}:{x:number;y:number;r:number;o?:number}) => { const {t} = useT(); const k = p(t, 0.3, 1.4);
  return <circle cx={x} cy={y} r={r*(0.5+0.5*k) + (t < 99 ? wave(t, r*0.03, 2) : 0)} opacity={o*(0.25+0.75*k)} fill="url(#glare)"/>; };
const T = ({x,y,s=56,c=C.text,children}:{x:number;y:number;s?:number;c?:string;children:React.ReactNode}) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="700" fill={c} fontFamily="Hind">{children}</text>;
const Tick = ({x,y,r=80,at=1.0}:{x:number;y:number;r?:number;at?:number}) => <In at={at} x={x} y={y} s={0.2}><g transform={`translate(${x} ${y}) scale(${r/80})`}><circle r="80" fill={C.green}/><path d="M-40 0 L-10 30 L44 -28" stroke="#fff" strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g></In>;
const Cross = ({x,y,r=70,at=1.0}:{x:number;y:number;r?:number;at?:number}) => <In at={at} x={x} y={y} s={1.8} dy={0}><g transform={`translate(${x} ${y}) scale(${r/70})`}><circle r="70" fill={C.red}/><path d="M-28 -28 L28 28 M28 -28 L-28 28" stroke="#fff" strokeWidth="18" strokeLinecap="round"/></g></In>;
const Warn = ({x,y,s=1,at=0.4}:{x:number;y:number;s?:number;at?:number}) => <In at={at} x={x} y={y} s={0.2}><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -110 L120 100 L-120 100Z" fill={C.red}/><rect x="-11" y="-40" width="22" height="80" rx="8" fill="#fff"/><circle cy="68" r="13" fill="#fff"/></g></In>;
const Heart = ({x,y,s=1,at=1.0}:{x:number;y:number;s?:number;at?:number}) => { const {t} = useT(); const beat = t < 99 ? 1 + 0.07*Math.max(0, Math.sin(t*6)) : 1;
  return <In at={at} x={x} y={y} s={0.1}><path transform={`translate(${x} ${y}) scale(${s*beat})`} d="M0 60 C-110 -10 -80 -100 0 -40 C80 -100 110 -10 0 60Z" fill={C.red}/></In>; };
const Q = ({x,y,s=150,c=C.amber,at=1.0}:{x:number;y:number;s?:number;c?:string;at?:number}) => <In at={at} x={x} y={y} s={0.2} float={10}><T x={x} y={y} s={s} c={c}>?</T></In>;
const P = ({at = 0.1, ...a}: React.ComponentProps<typeof Person> & {at?:number}) => <In at={at} x={a.x} y={a.y} s={0.85} dy={60}><Person eyes={false} {...a}/></In>;
const Bubble = ({x,y,w,text,tail=0}:{x:number;y:number;w:number;text:string;tail?:number}) => { const {t} = useT(); const at = 0.8; return (<In at={at} x={x} y={y} s={0.3}><g transform={`translate(${x} ${y})`}>
  <rect x={-w/2} y="-70" width={w} height="130" rx="40" fill="#fff"/><path d={`M${tail-30} 55 L${tail} 115 L${tail+30} 55Z`} fill="#fff"/><T x={0} y={14} s={44} c={C.ink}>{Array.from(new Intl.Segmenter("bn").segment(text)).slice(0, Math.floor(Math.max(0, t-at-0.15)*18)).map(g => g.segment).join("")}</T></g></In>); };
const Card = ({x,y,label,color=C.green,at=0.2,children}:{x:number;y:number;label:string;color?:string;at?:number;children:React.ReactNode}) => (<In at={at} x={x+210} y={y+220} s={0.4}><g transform={`translate(${x} ${y})`}>
  <rect width="420" height="440" rx="36" fill="#1b2c52" stroke={color} strokeWidth="5"/><svg width="420" height="340" viewBox="0 0 420 340">{children}</svg><T x={210} y={400} s={48}>{label}</T></g></In>);
const Car = ({x,y}:{x:number;y:number}) => <g transform={`translate(${x} ${y})`}><path d="M0 40 L30 -20 L110 -20 L150 40 L170 45 L170 90 L0 90Z" fill={C.red}/><circle cx="40" cy="95" r="24" fill={C.ink}/><circle cx="135" cy="95" r="24" fill={C.ink}/></g>;
const Lamp = ({x,y}:{x:number;y:number}) => <g transform={`translate(${x} ${y})`}><path d="M-120 -130 Q90 -150 90 0 Q90 150 -120 130Z" fill={C.steel}/><ellipse cx="90" rx="45" ry="120" fill="#fff6d5"/></g>;
const Fog = ({x,y,w}:{x:number;y:number;w:number}) => { const {t} = useT(); return <g>{[0,70,140,210,280].map((d,i) => <rect key={d} x={x+(i%2)*60 + (t < 99 ? wave(t+i*0.5, 30, 0.25) : 0)} y={y+d} width={w} height="34" rx="17" fill="#dfe7f5" opacity="0.28"/>)}</g>; };
const Fox = ({x,y}:{x:number;y:number}) => (<g transform={`translate(${x} ${y})`}>
  <path d="M-150 -90 Q-290 -200 -250 -60 Q-230 -20 -140 -50Z" fill="#c8702f"/><path d="M-250 -60 Q-285 -140 -255 -140 Q-235 -100 -225 -75Z" fill="#fff"/>
  <ellipse cx="-40" cy="-90" rx="130" ry="62" fill="#c8702f"/>
  <path d="M-120 -60 L-150 0 M-60 -40 L-55 0 M30 -45 L60 0 M60 -70 L120 -20" stroke="#8a4a1f" strokeWidth="24" strokeLinecap="round"/>
  <path d="M55 -180 L70 -250 L105 -195 L140 -250 L155 -175 Q220 -140 225 -115 L150 -85 Q70 -80 55 -180Z" fill="#d97c36"/><circle cx="222" cy="-118" r="13" fill={C.ink}/></g>);
const House = ({x}:{x:number}) => (<g transform={`translate(${x} 0)`}><path d="M-380 480 L0 310 L380 480Z" fill="#6b3f4a"/><rect x="-320" y="470" width="640" height="390" fill={C.wall}/>
  <rect x="-230" y="530" width="460" height="290" rx="18" fill={C.warm}/>
  <svg x="-230" y="530" width="460" height="290" viewBox="0 0 460 290"><P x={150} y={350} s={0.85} shirt="#b4466f"/><P x={320} y={350} s={0.62} shirt={C.blue}/></svg>
  <path d="M0 530 V820 M-230 675 H230" stroke={C.wall} strokeWidth="12" opacity="0.5"/></g>);
const TopBike = ({x,y,color,down=false}:{x:number;y:number;color:string;down?:boolean}) => (<g transform={`translate(${x} ${y}) rotate(${down?90:-90})`}>
  <path d="M-25 -100 L-90 -330 L90 -330 L25 -100Z" fill={C.warm} opacity="0.2"/><rect x="-18" y="-105" width="36" height="210" rx="18" fill={C.ink}/><rect x="-60" y="-66" width="120" height="16" rx="8" fill={C.steel}/><ellipse rx="55" ry="45" fill={color}/><circle cy="-6" r="34" fill={C.amber}/></g>);
const FaceHelmet = ({x,y,snap=1}:{x:number;y:number;snap?:number}) => (<g transform={`translate(${x} ${y}) scale(0.72) translate(-540 -990)`}>
  <path d="M300 1440 Q540 1200 780 1440Z" fill={C.blue}/><rect x="485" y="1150" width="110" height="160" fill={C.skin}/><ellipse cx="540" cy="990" rx="185" ry="215" fill={C.skin}/>
  <path d="M400 1070 Q540 1270 680 1070 Q680 1210 540 1225 Q400 1210 400 1070Z" fill={C.ink} opacity="0.85"/><path d="M490 1090 Q540 1125 590 1090" stroke="#fff" strokeWidth="11" fill="none"/>
  <path d="M300 930 C280 560 800 560 780 930 Q540 850 300 930Z" fill={C.amber}/><path d="M335 915 Q370 1230 540 1250 Q710 1230 745 915" stroke="#111" strokeWidth="30" fill="none" strokeDasharray="800" strokeDashoffset={800*(1-snap)}/><rect x="505" y="1222" width="70" height="56" rx="12" fill={C.red} opacity={snap >= 0.99 ? 1 : 0}/></g>);
const Beam = ({x,y,x2,top,bottom,at=1.0}:{x:number;y:number;x2:number;top:number;bottom:number;at?:number}) => { const {t} = useT(); const k = p(t, at, 0.9); const m = (v:number) => y + (v-y)*k;
  return <path d={`M${x} ${y} L${x + (x2-x)*k} ${m(top)} L${x + (x2-x)*k} ${m(bottom)}Z`} opacity={p(t, at, 0.3)} fill={x2 > x ? "url(#beamR)" : "url(#beamL)"}/>; };
const Duel = () => (<><Beam x={560} y={711} x2={1300} top={570} bottom={830}/><Beam x={1360} y={711} x2={620} top={570} bottom={830}/>
  <Rider x={460} y={G} s={0.98}/><Rider x={1460} y={G} s={0.98} flip shirt={C.green}/><Glare x={562} y={692} r={130}/><Glare x={1358} y={692} r={130}/></>);

const TimedBubble = ({at}:{at:number}) => { const v = useT(); return <Time.Provider value={{...v, t: v.t >= 99 ? 99 : v.t - at + 0.8}}><Bubble x={300} y={360} w={500} tail={180} text="ভাই, বিমটা একটু দেখে দেন"/></Time.Provider>; };
const ScPolice = () => { const {t} = useT(); const at = useAt(); return (<Night><Card x={480} y={380} label="আইন" color={C.red} at={at("আইনের")}><rect x="130" y="60" width="160" height="220" rx="14" fill="#fff"/>{[100,140,180,220].map(y => <rect key={y} x="155" y={y} width="110" height="14" rx="7" fill={C.steel}/>)}<Cross x={300} y={270} r={50} at={at("না")}/></Card>
    <Card x={1020} y={380} label="পুলিশের ভয়" color={C.red} at={at("পুলিশের")}><P x={210} y={330} s={0.72} shirt="#5b7a3a"/><path d="M168 78 Q210 40 252 78 L252 96 L168 96Z" fill="#223"/><Cross x={310} y={270} r={50} at={at("ভয়েও") + 0.6}/></Card></Night>); };
const ScLove = () => { const {t} = useT(); const at = useAt(); const m = p(t, at("পরিবারকে", 1), 1.2); return (<Night><P x={560+80*m} y={G} s={1.15} shirt={C.blue} helmet/><P x={1270-100*m} y={G} s={1.05} shirt="#b4466f" at={at("পরিবারকে", 1)}/><P x={1430-100*m} y={G} s={0.75} shirt={C.amber} at={at("পরিবারকে", 1)+0.25}/><Heart x={900} y={560} s={1.7} at={at("ভালোবাসেন", 2)}/></Night>); };
const ScHome = () => { const {t} = useT(); const at = useAt(); const z = 1 + 0.1*p(t, 0, 4); return (<Night><In at={0.1} x={960} y={G} s={0.9}><g transform={`translate(960 700) scale(${z}) translate(-960 -700)`}><House x={960}/></g></In></Night>); };
const ScStrap = () => { const {t} = useT(); const at = useAt(); return (<><Sky/><circle cx="960" cy="640" r={320+wave(t,8)} fill={C.blue} opacity="0.22"/><In at={0.1} x={960} y={640} dy={-220}><FaceHelmet x={960} y={640} snap={p(t, at("ফিতাটাও", 2), 0.35)}/></In><Tick x={1300} y={780} at={at("লাগাবেন", 3)}/></>); };
const ScQuestion = () => { const {t} = useT(); const at = useAt(); return (<Night><Beam x={760} y={610} x2={1700} top={420+(t<99?wave(t,70,0.35):0)} bottom={800+(t<99?wave(t,70,0.35):0)} at={0.4}/><In at={0.1} x={650} y={610} dx={-300}><Lamp x={650} y={610}/></In><Q x={1130} y={690} s={230} at={at("প্রশ্ন", 2)}/><In at={at("হাই", 5)} x={1500} y={540}><T x={1500} y={560} s={70} c={C.amber}>হাই?</T></In><In at={at("লো", 7)} x={1500} y={720}><T x={1500} y={740} s={70} c={C.green}>লো?</T></In></Night>); };
const ScCurious = () => { const {t} = useT(); const at = useAt(); const blink = t < 99 ? 0.65 + 0.35*Math.max(0, Math.sin(t*5)) : 1; return (<><Sky/><In at={0.1}><g transform="translate(960 650)"><rect x="-430" y="-230" width="860" height="460" rx="230" fill={C.ink} stroke={C.steel} strokeWidth="14"/><circle cx="-180" r="150" fill="none" stroke={C.steel} strokeWidth="20"/><path d="M-180 0 L-90 -80" stroke={C.red} strokeWidth="18" strokeLinecap="round" transform={`rotate(${t<99?wave(t,30,0.3):0} -180 0)`}/>
    <g transform="translate(200 0)" opacity={blink}><circle r="130" fill="#17409a"/><path d="M0 -60 Q75 0 0 60Z" fill="#fff"/>{[-40,0,40].map(y => <path key={y} d={`M-80 ${y} H-20`} stroke="#fff" strokeWidth="14" strokeLinecap="round"/>)}</g></g></In><Q x={1540} y={600} s={200} at={at("কোনটা", 3)}/></>); };
const ScHibeam = () => { const {t} = useT(); const at = useAt(); const a = at("আলো", 0.8), k = p(t, at("উঁচুতে", 2), 1.5); return (<Night><Beam x={533} y={690} x2={1900} top={390} bottom={700} at={a}/><Rider x={420} y={G} s={1.05}/><path d={`M700 640 L${700+1000*k} ${640-160*k}`} stroke={C.amber} strokeWidth="12" strokeDasharray="36 24" opacity={k>0?1:0}/><In at={at("দূরে", 3)+0.3} x={1700} y={480}><path d="M1650 450 L1720 476 L1665 525" stroke={C.amber} strokeWidth="12" fill="none"/></In></Night>); };
const ScLobeam = () => { const {t} = useT(); const at = useAt(); const k = p(t, at("নিচে", 1.2), 1.0); return (<Night><path d={`M533 690 L${1500-350*k} ${600+260*k} L${620} ${600+260*k}Z`} fill={C.warm} opacity={0.6*p(t,0.6,0.5)}/><Rider x={420} y={G} s={1.05}/><In at={at("নিচে", 1.2)+0.5} x={900} y={780}><path d="M760 690 L1060 830" stroke={C.green} strokeWidth="12" strokeDasharray="36 24"/><path d="M1000 845 L1075 838 L1050 770" stroke={C.green} strokeWidth="12" fill="none"/></In></Night>); };
const ScWhen = () => { const {t} = useT(); const at = useAt(); return (<><Sky/>
    <Card x={75} y={390} label="গাড়ি / ট্রাক এলে" at={at("সামনে", 1)}><rect y="250" width="420" height="90" fill={C.road}/><Car x={230} y={150}/><path d="M140 190 L240 250 L140 250Z" fill={C.warm} opacity="0.75"/><Rider x={90} y={260} s={0.5}/></Card>
    <Card x={525} y={390} label="শহরে" at={at("শহরে", 0.1)}><rect y="250" width="420" height="90" fill={C.road}/>{[20,110,220,320].map((b,i) => <g key={b}><rect x={b} y={60+(i%2)*50} width="80" height={190-(i%2)*50} fill="#2f416b"/>{[0,1,2].map(r => <rect key={r} x={b+18} y={85+(i%2)*50+r*40} width="44" height="16" fill={C.warm} opacity={0.75+(t<99?wave(t+i+r,0.25,0.7):0)}/>)}</g>)}<Rider x={210} y={270} s={0.5}/></Card>
    <Card x={975} y={390} label="পেছনে চালালে" at={at("পেছনে", 3)}><rect y="250" width="420" height="90" fill={C.road}/><path d="M170 190 L260 250 L170 250Z" fill={C.warm} opacity="0.75"/><Rider x={115} y={260} s={0.5}/><Rider x={320} y={260} s={0.5} shirt={C.green}/></Card>
    <Card x={1425} y={390} label="কুয়াশায়" at={at("কুয়াশা", 4.5)}><rect y="250" width="420" height="90" fill={C.road}/><path d="M160 185 L360 270 L160 270Z" fill={C.warm} opacity="0.75"/><Rider x={110} y={265} s={0.55}/><Fog x={-30} y={40} w={420}/></Card></>); };
const ScMyth = () => { const {t} = useT(); const at = useAt(); return (<Night><Beam x={533} y={690} x2={1500} top={470} bottom={760} at={at("হাই", 1)}/><Rider x={420} y={G} s={1.05}/><Fog x={900} y={450} w={760}/><Q x={1300} y={640} s={200} at={at("বেশি", 2)}/><Cross x={1600} y={480} r={90} at={at("উল্টো", 4)}/></Night>); };
const ScBounce = () => { const {t} = useT(); const at = useAt(); const k = p(t, at("ফেরত", 3) - 0.6, 1.2); return (<Night><Beam x={533} y={690} x2={1060} top={540} bottom={790} at={0.3}/><Rider x={420} y={G} s={1.05}/><Fog x={1050} y={450} w={700}/><Glare x={1080} y={660} r={230}/>
    {[520,590].map((y,i) => <g key={y} opacity={k>0?1:0}><path d={`M1010 ${y} Q830 ${y-70-i*10} 640 ${y-20}`} stroke={C.red} strokeWidth="14" fill="none" strokeDasharray="460" strokeDashoffset={460*(1-k)}/><path d={`M690 ${y-62} L635 ${y-18} L705 ${y+2}`} stroke={C.red} strokeWidth="14" fill="none" opacity={k>0.95?1:0}/></g>)}<Glare x={600} y={560} r={200} o={k}/></Night>); };
const ScWalker = () => { const {t} = useT(); const at = useAt(); const w = p(t, 0, 2.6), lost = p(t, 1.6, 1.0); return (<Night><g opacity={1-0.65*lost}><P x={640+360*w} y={G} s={1.25} bag/></g><Glare x={420} y={680} r={470}/><Glare x={1500} y={680} r={470}/></Night>); };
const ScFox = () => { const {t} = useT(); const at = useAt(); const k = p(t, 0.5, 1.4), hop = Math.abs(Math.sin(t*9))*40*(1-k); return (<Night><Glare x={200} y={680} r={420}/><Glare x={1720} y={680} r={420}/><Fox x={-100+1080*k} y={G - (t<99?hop:0)}/><g opacity={1-p(t,1.7,0.4)*(t<99?1:0)}><path d={`M${-460+1100*k} 730 h80 M${-480+1100*k} 780 h90 M${-440+1100*k} 830 h60`} stroke={C.line} strokeWidth="10" strokeLinecap="round" opacity="0.7"/></g></Night>); };
const ScCrash = () => { const {t} = useT(); const at = useAt(); const boom = at("ঘটে", 2.4), f = t < boom ? 0 : Math.max(0, 1 - (t-boom)/0.7); return (<><Sky/><Road/><Glare x={960} y={640} r={820}/><In at={boom} x={960} y={630} s={0.3}><circle cx="960" cy="630" r="250" fill={C.ink} opacity="0.85"/></In><Warn x={960} y={630} s={1.5} at={boom+0.1}/><rect width="1920" height="1080" fill="#fff" opacity={f*0.8}/></>); };
const ScDim = () => { const {t} = useT(); const at = useAt(); const k = p(t, at("নামান", 2), 0.8); return (<Night><path d={`M563 711 L${1300-310*k} ${600+260*k} L640 ${600+260*k}Z`} fill={C.warm} opacity="0.65"/><Beam x={1360} y={711} x2={620} top={560} bottom={820} at={0.6}/><Rider x={460} y={G} s={0.98}/><Rider x={1460} y={G} s={0.98} flip shirt={C.green}/><Glare x={1358} y={692} r={130}/><Tick x={230} y={470} at={at("নামান", 2)+0.5}/></Night>); };
const ScLeft = () => { const {t} = useT(); const at = useAt(); const k = p(t, at("বাম", 1.2), 1.4), road = (Math.min(t, 1.2)*520 + Math.max(0, t-1.2)*260) % 190; return (<><rect width="1920" height="1080" fill="#17301f"/><rect y="340" width="1920" height="560" fill={C.road}/>{Array.from({length: 12}).map((_,i) => <rect key={i} x={i*190+20-road} y="610" width="110" height="18" fill={C.line} opacity="0.7"/>)}
    <TopBike x={640} y={530-70*k} color={C.blue}/><TopBike x={1480-220*p(t,0,4)} y={760} color={C.green} down/><In at={at("বাম", 1.2)} x={950} y={460}><path d="M780 460 H1100" stroke={C.green} strokeWidth="22" strokeDasharray="50 30" strokeDashoffset={-t*90}/><path d="M1060 415 L1130 460 L1060 505" stroke={C.green} strokeWidth="22" fill="none"/></In>
    <In at={0.2} x={1660} y={470}><g transform="translate(1660 470)"><circle r="105" fill={C.ink} stroke={C.line} strokeWidth="10"/><path d="M-68 30 A76 76 0 0 1 68 30" stroke={C.steel} strokeWidth="16" fill="none"/><path d="M0 28 L-56 -10" stroke={C.red} strokeWidth="13" strokeLinecap="round" transform={`rotate(${110*(1-p(t,0.4,1.8))} 0 28)`}/></g></In></>); };
const ScCheck = () => { const {t} = useT(); const at = useAt(); return (<Night><Rider x={520} y={G} s={1.15}/><Glare x={644} y={662} r={150} o={t < 99 ? 0.6+0.4*Math.max(0,Math.sin(t*3)) : 1}/><In at={0.3} x={1320} y={610}><g transform="translate(1000 420)"><rect width="640" height="380" rx="36" fill="#1b2c52" stroke={C.amber} strokeWidth="5"/>
    {["হাই বিম","লো বিম"].map((s,i) => <g key={s} transform={`translate(0 ${120+i*150})`}><Tick x={110} y={0} r={52} at={at(i ? "লো" : "হাই", 2+i)}/><T x={380} y={24} s={70}>{s}</T></g>)}</g></In></Night>); };
const ScMechanic = () => { const {t} = useT(); const at = useAt(); return (<Night><P x={620} y={G} s={1.15} shirt={C.blue} helmet/><Rider x={1000} y={G} s={0.85} empty/><P x={1420} y={G} s={1.15} shirt="#6d7b8f" at={0.5}/><g transform={`rotate(${t<99?wave(t,14,0.8):0} 1500 700)`}><path d="M1500 700 L1600 600 M1578 570 A46 46 0 1 0 1630 622" stroke={C.steel} strokeWidth="26" fill="none" strokeLinecap="round"/></g>
    <TimedBubble at={at("তাকে", 3)}/><In at={at("টাকাতেই", 8)-0.5} x={1660} y={400} s={0.1} float={8}><g transform="translate(1660 400)"><circle r="95" fill={C.amber}/><T x={0} y={26} s={70} c={C.ink}>৳১০</T></g></In></Night>); };
const ScNotice = () => { const {t} = useT(); const at = useAt(); const k = p(t, at("আরেকজনও", 2), 0.8); return (<Night><Rider x={640} y={G} s={1.15}/><Rider x={1300} y={G} s={1.15} shirt={C.green} at={0.4}/><g opacity={k>0?1:0}><path d="M760 360 Q970 270 1180 360" stroke={C.green} strokeWidth="14" fill="none" strokeDasharray="30 22" strokeDashoffset={-t*60}/><path d="M1130 300 L1190 366 L1105 378" stroke={C.green} strokeWidth="14" fill="none"/></g></Night>); };
const ScMemory = () => { const {t} = useT(); const at = useAt(); const a = at("মনের", 2.5); return (<Night><P x={640} y={G} s={1.0} shirt={C.amber}/><In at={a-0.6} x={790} y={560}><circle cx="790" cy="560" r="22" fill="#fff"/></In><In at={a-0.4} x={860} y={510}><circle cx="860" cy="510" r="36" fill="#fff"/></In><In at={a-0.2} x={1150} y={500} float={10}><ellipse cx="1150" cy="500" rx="270" ry="160" fill="#fff"/><Helmet x={1150} y={510} s={2} strap/></In><Heart x={1500} y={700} s={0.9} at={a+1}/></Night>); };
const ScCopy = () => { const {t} = useT(); const at = useAt(); const d = pop(t, at("ছোটরা", 7)); return (<Night><circle cx="960" cy="640" r={340+wave(t,8)} fill={C.amber} opacity="0.12"/><P x={780} y={G} s={1.35} shirt={C.blue} helmet/><P x={1180} y={G} s={0.9} shirt={C.amber} helmet={t >= at("ছোটরা", 7)} helmetDrop={-180*(1-d)} at={0.4}/><Tick x={1440} y={520} at={at("ছোটরা", 7)+1}/></Night>); };
const ScCitizen = () => { const {t} = useT(); const at = useAt(); return (<Night><In at={0.3} x={1530} y={G}><g transform="translate(1530 370)"><rect x="-8" y="0" width="12" height="490" fill={C.steel}/><path d={`M4 0 Q64 ${wave(t,12,0.8)} 124 0 T244 0 V145 Q184 ${145-wave(t,12,0.8)} 124 145 T4 145Z`} fill="#006a4e"/><circle cx="112" cy="72" r="46" fill="#f42a41"/></g></In>
    <Rider x={560} y={G} s={1.1}/><P x={900} y={G} s={1.0} shirt={C.green} at={at("ভাই", 5)}/><P x={1080} y={G} s={0.85} shirt="#b4466f" at={at("ভাতিজা", 6)}/><P x={1240} y={G} s={0.7} shirt={C.amber} at={at("আত্মীয়", 7)}/></Night>); };
const ScRemember = () => { const {t} = useT(); const at = useAt(); return (<><Sky/><Card x={270} y={390} label="হেলমেট পরুন" color={C.amber} at={at("হেলমেট", 1)}><Helmet x={210} y={190} s={2} strap/></Card>
    <Card x={750} y={390} label="লাইট চেক করুন" color={C.amber} at={at("লাইট", 2.5)}><g transform="translate(180 170) scale(0.85)"><Lamp x={0} y={0}/></g><Tick x={330} y={260} r={50} at={at("লাইট", 2.5)+0.5}/></Card>
    <Card x={1230} y={390} label="লো বিম দিন" color={C.green} at={at("সামনে", 3.5)}><rect y="250" width="420" height="90" fill={C.road}/><path d="M150 180 L300 260 L150 260Z" fill={C.warm} opacity="0.75"/><Rider x={100} y={265} s={0.55}/><Car x={240} y={150}/></Card></>); };
const ScBye = () => { const {t} = useT(); const at = useAt(); const k = p(t, 0.5, 7); return (<><Sky/><Road/><path d={`M760 ${G} L940 560 L980 560 L1160 ${G}Z`} fill={C.road}/><circle cx="960" cy="560" r={260+wave(t,10)} fill={C.amber} opacity="0.14"/><g transform={`translate(${-100+420*k} ${40*(1-k)})`}><Rider x={1000} y={G} s={0.95-0.35*k}/></g></>); };

export const art: Record<string, () => React.ReactNode> = {
  salam: () => (<Night><circle cx="960" cy="640" r="290" fill={C.blue} opacity="0.25"/><Rider x={960} y={G} s={1.25}/><path d="M1120 500 Q1170 450 1210 390 M1150 540 Q1220 500 1270 465" stroke={C.amber} strokeWidth="12" fill="none" strokeLinecap="round"/></Night>),
  topic: () => (<Night><Rider x={600} y={G} s={1.1}/><Rider x={1300} y={G} s={1.1} flip shirt={C.green}/><Heart x={960} y={520} s={1.4}/></Night>),
  ready: () => (<Night><Rider x={680} y={G} s={1.1}/><Helmet x={1240} y={600} s={2.4} strap/><Q x={1480} y={560} s={220}/></Night>),
  police: () => <ScPolice/>,
  love: () => <ScLove/>,
  home: () => <ScHome/>,
  strap: () => <ScStrap/>,
  question: () => <ScQuestion/>,
  curious: () => <ScCurious/>,
  hibeam: () => <ScHibeam/>,
  highway: () => (<><Sky/><path d={`M0 ${G} L300 620 L600 ${G}Z M1150 ${G} L1550 560 L1920 ${G}Z`} fill="#101c38"/><Road/><Beam x={643} y={690} x2={1800} top={500} bottom={800}/><Rider x={530} y={G} s={1.05}/><Tick x={1450} y={480}/></>),
  lobeam: () => <ScLobeam/>,
  when: () => <ScWhen/>,
  myth: () => <ScMyth/>,
  bounce: () => <ScBounce/>,
  night: () => (<Night><Duel/></Night>),
  glare: () => (<><Sky/><path d="M760 420 L1160 420 L1760 1080 L160 1080Z" fill={C.road}/><Glare x={960} y={520} r={600}/>
    <g transform="translate(960 730) scale(0.95)"><path d="M-360 -90 Q0 -210 360 -90 Q340 140 120 110 Q0 40 -120 110 Q-340 140 -360 -90Z" fill={C.ink} stroke={C.amber} strokeWidth="18"/></g></>),
  van: () => (<Night><Duel/><g transform="translate(790 600)"><rect width="340" height="210" rx="30" fill="#6f7f9f"/><rect x="230" y="30" width="85" height="75" rx="10" fill={C.ink}/><circle cx="70" cy="220" r="45" fill={C.ink}/><circle cx="270" cy="220" r="45" fill={C.ink}/></g><Glare x={740} y={690} r={170} o={0.7}/><Glare x={1180} y={690} r={170} o={0.7}/></Night>),
  walker: () => <ScWalker/>,
  fox: () => <ScFox/>,
  crash: () => <ScCrash/>,
  dim: () => <ScDim/>,
  left: () => <ScLeft/>,
  check: () => <ScCheck/>,
  mechanic: () => <ScMechanic/>,
  notice: () => <ScNotice/>,
  scold: () => (<Night><P x={700} y={G} s={1.3} shirt={C.blue}/><P x={1230} y={G} s={0.85} shirt={C.amber}/><Bubble x={320} y={360} w={500} tail={190} text="বাবা, এটা করো না!"/><Q x={1390} y={580} s={130}/><Q x={1090} y={640} s={90}/></Night>),
  memory: () => <ScMemory/>,
  copy: () => <ScCopy/>,
  citizen: () => <ScCitizen/>,
  remember: () => <ScRemember/>,
  bye: () => <ScBye/>,
  thanks: () => (<Night><circle cx="960" cy="600" r="330" fill={C.blue} opacity="0.25"/></Night>),
};
