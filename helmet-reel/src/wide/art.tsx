import React from "react";
import { C } from "../theme";
import { Rider, Person, Helmet } from "../art";

const G = 860; // road line
export const Sky = () => (<g>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.ink}/><stop offset="1" stopColor={C.sky}/></linearGradient>
    <radialGradient id="glare"><stop offset="0" stopColor="#fff"/><stop offset="0.18" stopColor="#fff6d5" stopOpacity="0.95"/><stop offset="0.5" stopColor={C.warm} stopOpacity="0.35"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></radialGradient>
    <linearGradient id="beamR" x1="0" x2="1"><stop offset="0" stopColor={C.warm} stopOpacity="0.85"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></linearGradient>
    <linearGradient id="beamL" x1="1" x2="0"><stop offset="0" stopColor={C.warm} stopOpacity="0.85"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#sky)"/>
  {Array.from({length: 60}).map((_, i) => <circle key={i} cx={(i*331)%1920} cy={(i*83)%420} r={1.5+(i%3)} fill="#fff" opacity={0.2+(i%4)*0.12}/>)}
  <circle cx="130" cy="130" r="46" fill="#e8eefc"/><circle cx="150" cy="115" r="42" fill={C.ink}/>
</g>);
const Road = () => (<g><rect y={G} width="1920" height={1080-G} fill={C.road}/><rect y={G} width="1920" height="8" fill={C.steel} opacity="0.5"/>
  {Array.from({length: 9}).map((_, i) => <rect key={i} x={40+i*220} y={G+90} width="110" height="14" rx="7" fill={C.line} opacity="0.45"/>)}</g>);
const Night = ({children}: {children: React.ReactNode}) => <><Sky/><Road/>{children}</>;

const Glare = ({x,y,r,o=1}:{x:number;y:number;r:number;o?:number}) => <circle cx={x} cy={y} r={r} opacity={o} fill="url(#glare)"/>;
const T = ({x,y,s=56,c=C.text,children}:{x:number;y:number;s?:number;c?:string;children:React.ReactNode}) => <text x={x} y={y} textAnchor="middle" fontSize={s} fontWeight="700" fill={c} fontFamily="Hind">{children}</text>;
const Tick = ({x,y,r=80}:{x:number;y:number;r?:number}) => <g transform={`translate(${x} ${y}) scale(${r/80})`}><circle r="80" fill={C.green}/><path d="M-40 0 L-10 30 L44 -28" stroke="#fff" strokeWidth="18" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>;
const Cross = ({x,y,r=70}:{x:number;y:number;r?:number}) => <g transform={`translate(${x} ${y}) scale(${r/70})`}><circle r="70" fill={C.red}/><path d="M-28 -28 L28 28 M28 -28 L-28 28" stroke="#fff" strokeWidth="18" strokeLinecap="round"/></g>;
const Warn = ({x,y,s=1}:{x:number;y:number;s?:number}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -110 L120 100 L-120 100Z" fill={C.red}/><rect x="-11" y="-40" width="22" height="80" rx="8" fill="#fff"/><circle cy="68" r="13" fill="#fff"/></g>;
const Heart = ({x,y,s=1}:{x:number;y:number;s?:number}) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 60 C-110 -10 -80 -100 0 -40 C80 -100 110 -10 0 60Z" fill={C.red}/>;
const Q = ({x,y,s=150,c=C.amber}:{x:number;y:number;s?:number;c?:string}) => <T x={x} y={y} s={s} c={c}>?</T>;
const P = (a: React.ComponentProps<typeof Person>) => <Person eyes={false} {...a}/>;
const Bubble = ({x,y,w,text,tail=0}:{x:number;y:number;w:number;text:string;tail?:number}) => (<g transform={`translate(${x} ${y})`}>
  <rect x={-w/2} y="-70" width={w} height="130" rx="40" fill="#fff"/><path d={`M${tail-30} 55 L${tail} 115 L${tail+30} 55Z`} fill="#fff"/><T x={0} y={14} s={44} c={C.ink}>{text}</T></g>);
const Card = ({x,y,label,color=C.green,children}:{x:number;y:number;label:string;color?:string;children:React.ReactNode}) => (<g transform={`translate(${x} ${y})`}>
  <rect width="420" height="440" rx="36" fill="#1b2c52" stroke={color} strokeWidth="5"/><svg width="420" height="340" viewBox="0 0 420 340">{children}</svg><T x={210} y={400} s={48}>{label}</T></g>);
const Car = ({x,y}:{x:number;y:number}) => <g transform={`translate(${x} ${y})`}><path d="M0 40 L30 -20 L110 -20 L150 40 L170 45 L170 90 L0 90Z" fill={C.red}/><circle cx="40" cy="95" r="24" fill={C.ink}/><circle cx="135" cy="95" r="24" fill={C.ink}/></g>;
const Lamp = ({x,y}:{x:number;y:number}) => <g transform={`translate(${x} ${y})`}><path d="M-120 -130 Q90 -150 90 0 Q90 150 -120 130Z" fill={C.steel}/><ellipse cx="90" rx="45" ry="120" fill="#fff6d5"/></g>;
const Fog = ({x,y,w}:{x:number;y:number;w:number}) => <g>{[0,70,140,210,280].map((d,i) => <rect key={d} x={x+(i%2)*60} y={y+d} width={w} height="34" rx="17" fill="#dfe7f5" opacity="0.28"/>)}</g>;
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
const FaceHelmet = ({x,y}:{x:number;y:number}) => (<g transform={`translate(${x} ${y}) scale(0.72) translate(-540 -990)`}>
  <path d="M300 1440 Q540 1200 780 1440Z" fill={C.blue}/><rect x="485" y="1150" width="110" height="160" fill={C.skin}/><ellipse cx="540" cy="990" rx="185" ry="215" fill={C.skin}/>
  <path d="M400 1070 Q540 1270 680 1070 Q680 1210 540 1225 Q400 1210 400 1070Z" fill={C.ink} opacity="0.85"/><path d="M490 1090 Q540 1125 590 1090" stroke="#fff" strokeWidth="11" fill="none"/>
  <path d="M300 930 C280 560 800 560 780 930 Q540 850 300 930Z" fill={C.amber}/><path d="M335 915 Q370 1230 540 1250 Q710 1230 745 915" stroke="#111" strokeWidth="30" fill="none"/><rect x="505" y="1222" width="70" height="56" rx="12" fill={C.red}/></g>);
const Beam = ({x,y,x2,top,bottom}:{x:number;y:number;x2:number;top:number;bottom:number}) => <path d={`M${x} ${y} L${x2} ${top} L${x2} ${bottom}Z`} fill={x2 > x ? "url(#beamR)" : "url(#beamL)"}/>;
const Duel = () => (<><Beam x={560} y={711} x2={1300} top={570} bottom={830}/><Beam x={1360} y={711} x2={620} top={570} bottom={830}/>
  <Rider x={460} y={G} s={0.98}/><Rider x={1460} y={G} s={0.98} flip shirt={C.green}/><Glare x={562} y={692} r={130}/><Glare x={1358} y={692} r={130}/></>);

export const art: Record<string, () => React.ReactNode> = {
  salam: () => (<Night><circle cx="960" cy="640" r="290" fill={C.blue} opacity="0.25"/><Rider x={960} y={G} s={1.25}/><path d="M1120 500 Q1170 450 1210 390 M1150 540 Q1220 500 1270 465" stroke={C.amber} strokeWidth="12" fill="none" strokeLinecap="round"/></Night>),
  topic: () => (<Night><Rider x={600} y={G} s={1.1}/><Rider x={1300} y={G} s={1.1} flip shirt={C.green}/><Heart x={960} y={520} s={1.4}/></Night>),
  ready: () => (<Night><Rider x={680} y={G} s={1.1}/><Helmet x={1240} y={600} s={2.4} strap/><Q x={1480} y={560} s={220}/></Night>),
  police: () => (<Night><Card x={480} y={380} label="আইন" color={C.red}><rect x="130" y="60" width="160" height="220" rx="14" fill="#fff"/>{[100,140,180,220].map(y => <rect key={y} x="155" y={y} width="110" height="14" rx="7" fill={C.steel}/>)}<Cross x={300} y={270} r={50}/></Card>
    <Card x={1020} y={380} label="পুলিশের ভয়" color={C.red}><P x={210} y={330} s={0.72} shirt="#5b7a3a"/><path d="M168 78 Q210 40 252 78 L252 96 L168 96Z" fill="#223" /><Cross x={310} y={270} r={50}/></Card></Night>),
  love: () => (<Night><P x={640} y={G} s={1.15} shirt={C.blue} helmet/><P x={1170} y={G} s={1.05} shirt="#b4466f"/><P x={1330} y={G} s={0.75} shirt={C.amber}/><Heart x={900} y={560} s={1.7}/></Night>),
  home: () => (<Night><House x={960}/></Night>),
  strap: () => (<><Sky/><circle cx="960" cy="640" r="320" fill={C.blue} opacity="0.22"/><FaceHelmet x={960} y={640}/><Tick x={1300} y={780}/></>),
  question: () => (<Night><Beam x={760} y={610} x2={1700} top={420} bottom={800}/><Lamp x={650} y={610}/><Q x={1130} y={690} s={230}/><T x={1500} y={560} s={70} c={C.amber}>হাই?</T><T x={1500} y={740} s={70} c={C.green}>লো?</T></Night>),
  curious: () => (<><Sky/><g transform="translate(960 650)"><rect x="-430" y="-230" width="860" height="460" rx="230" fill={C.ink} stroke={C.steel} strokeWidth="14"/><circle cx="-180" r="150" fill="none" stroke={C.steel} strokeWidth="20"/><path d="M-180 0 L-90 -80" stroke={C.red} strokeWidth="18" strokeLinecap="round"/>
    <g transform="translate(200 0)"><circle r="130" fill="#17409a"/><path d="M0 -60 Q75 0 0 60Z" fill="#fff"/>{[-40,0,40].map(y => <path key={y} d={`M-80 ${y} H-20`} stroke="#fff" strokeWidth="14" strokeLinecap="round"/>)}</g></g><Q x={1540} y={600} s={200}/></>),
  hibeam: () => (<Night><Beam x={533} y={690} x2={1900} top={390} bottom={700}/><Rider x={420} y={G} s={1.05}/><path d="M700 640 L1700 480" stroke={C.amber} strokeWidth="12" strokeDasharray="36 24"/><path d="M1650 450 L1720 476 L1665 525" stroke={C.amber} strokeWidth="12" fill="none"/></Night>),
  highway: () => (<><Sky/><path d={`M0 ${G} L300 620 L600 ${G}Z M1150 ${G} L1550 560 L1920 ${G}Z`} fill="#101c38"/><Road/><Beam x={643} y={690} x2={1800} top={500} bottom={800}/><Rider x={530} y={G} s={1.05}/><Tick x={1450} y={480}/></>),
  lobeam: () => (<Night><path d={`M533 690 L1150 ${G} L620 ${G}Z`} fill={C.warm} opacity="0.6"/><Rider x={420} y={G} s={1.05}/><path d="M760 690 L1060 830" stroke={C.green} strokeWidth="12" strokeDasharray="36 24"/><path d="M1000 845 L1075 838 L1050 770" stroke={C.green} strokeWidth="12" fill="none"/></Night>),
  when: () => (<><Sky/>
    <Card x={75} y={390} label="গাড়ি / ট্রাক এলে"><rect y="250" width="420" height="90" fill={C.road}/><Car x={230} y={150}/><path d="M140 190 L240 250 L140 250Z" fill={C.warm} opacity="0.75"/><Rider x={90} y={260} s={0.5}/></Card>
    <Card x={525} y={390} label="শহরে"><rect y="250" width="420" height="90" fill={C.road}/>{[20,110,220,320].map((b,i) => <g key={b}><rect x={b} y={60+(i%2)*50} width="80" height={190-(i%2)*50} fill="#2f416b"/>{[0,1,2].map(r => <rect key={r} x={b+18} y={85+(i%2)*50+r*40} width="44" height="16" fill={C.warm}/>)}</g>)}<Rider x={210} y={270} s={0.5}/></Card>
    <Card x={975} y={390} label="পেছনে চালালে"><rect y="250" width="420" height="90" fill={C.road}/><path d="M170 190 L260 250 L170 250Z" fill={C.warm} opacity="0.75"/><Rider x={115} y={260} s={0.5}/><Rider x={320} y={260} s={0.5} shirt={C.green}/></Card>
    <Card x={1425} y={390} label="কুয়াশায়"><rect y="250" width="420" height="90" fill={C.road}/><path d="M160 185 L360 270 L160 270Z" fill={C.warm} opacity="0.75"/><Rider x={110} y={265} s={0.55}/><Fog x={-30} y={40} w={420}/></Card></>),
  myth: () => (<Night><Beam x={533} y={690} x2={1500} top={470} bottom={760}/><Rider x={420} y={G} s={1.05}/><Fog x={900} y={450} w={760}/><Q x={1300} y={640} s={200}/><Cross x={1600} y={480} r={90}/></Night>),
  bounce: () => (<Night><Beam x={533} y={690} x2={1060} top={540} bottom={790}/><Rider x={420} y={G} s={1.05}/><Fog x={1050} y={450} w={700}/><Glare x={1080} y={660} r={230}/>
    {[520,590].map((y,i) => <g key={y}><path d={`M1010 ${y} Q830 ${y-70-i*10} 640 ${y-20}`} stroke={C.red} strokeWidth="14" fill="none"/><path d={`M690 ${y-62} L635 ${y-18} L705 ${y+2}`} stroke={C.red} strokeWidth="14" fill="none"/></g>)}</Night>),
  night: () => (<Night><Duel/></Night>),
  glare: () => (<><Sky/><path d="M760 420 L1160 420 L1760 1080 L160 1080Z" fill={C.road}/><Glare x={960} y={520} r={600}/>
    <g transform="translate(960 730) scale(0.95)"><path d="M-360 -90 Q0 -210 360 -90 Q340 140 120 110 Q0 40 -120 110 Q-340 140 -360 -90Z" fill={C.ink} stroke={C.amber} strokeWidth="18"/></g></>),
  van: () => (<Night><Duel/><g transform="translate(790 600)"><rect width="340" height="210" rx="30" fill="#6f7f9f"/><rect x="230" y="30" width="85" height="75" rx="10" fill={C.ink}/><circle cx="70" cy="220" r="45" fill={C.ink}/><circle cx="270" cy="220" r="45" fill={C.ink}/></g><Glare x={740} y={690} r={170} o={0.7}/><Glare x={1180} y={690} r={170} o={0.7}/></Night>),
  walker: () => (<Night><P x={960} y={G} s={1.25} bag/><Glare x={420} y={680} r={470}/><Glare x={1500} y={680} r={470}/></Night>),
  fox: () => (<Night><Glare x={200} y={680} r={420}/><Glare x={1720} y={680} r={420}/><Fox x={980} y={G}/><path d="M640 730 H720 M620 780 H710 M660 830 H720" stroke={C.line} strokeWidth="10" strokeLinecap="round" opacity="0.7"/></Night>),
  crash: () => (<><Sky/><Road/><Glare x={960} y={640} r={820}/><circle cx="960" cy="630" r="250" fill={C.ink} opacity="0.85"/><Warn x={960} y={630} s={1.5}/></>),
  dim: () => (<Night><path d={`M563 711 L990 ${G} L640 ${G}Z`} fill={C.warm} opacity="0.65"/><Beam x={1360} y={711} x2={620} top={560} bottom={820}/><Rider x={460} y={G} s={0.98}/><Rider x={1460} y={G} s={0.98} flip shirt={C.green}/><Glare x={1358} y={692} r={130}/><Tick x={230} y={470}/></Night>),
  left: () => (<><rect width="1920" height="1080" fill="#17301f"/><rect y="340" width="1920" height="560" fill={C.road}/>{Array.from({length: 11}).map((_,i) => <rect key={i} x={i*190+20} y="610" width="110" height="18" fill={C.line} opacity="0.7"/>)}
    <TopBike x={640} y={460} color={C.blue}/><TopBike x={1380} y={760} color={C.green} down/><path d="M780 460 H1100" stroke={C.green} strokeWidth="22" strokeDasharray="50 30"/><path d="M1060 415 L1130 460 L1060 505" stroke={C.green} strokeWidth="22" fill="none"/>
    <g transform="translate(1660 470)"><circle r="105" fill={C.ink} stroke={C.line} strokeWidth="10"/><path d="M-68 30 A76 76 0 0 1 68 30" stroke={C.steel} strokeWidth="16" fill="none"/><path d="M0 28 L-56 -10" stroke={C.red} strokeWidth="13" strokeLinecap="round"/></g></>),
  check: () => (<Night><Rider x={520} y={G} s={1.15}/><Glare x={644} y={662} r={150}/><g transform="translate(1000 420)"><rect width="640" height="380" rx="36" fill="#1b2c52" stroke={C.amber} strokeWidth="5"/>
    {["হাই বিম","লো বিম"].map((s,i) => <g key={s} transform={`translate(0 ${120+i*150})`}><Tick x={110} y={0} r={52}/><T x={380} y={24} s={70}>{s}</T></g>)}</g></Night>),
  mechanic: () => (<Night><P x={620} y={G} s={1.15} shirt={C.blue} helmet/><Rider x={1000} y={G} s={0.85} empty/><P x={1420} y={G} s={1.15} shirt="#6d7b8f"/><path d="M1500 700 L1600 600 M1578 570 A46 46 0 1 0 1630 622" stroke={C.steel} strokeWidth="26" fill="none" strokeLinecap="round"/>
    <Bubble x={300} y={360} w={500} tail={180} text="ভাই, বিমটা একটু দেখে দেন"/><g transform="translate(1660 400)"><circle r="95" fill={C.amber}/><T x={0} y={26} s={70} c={C.ink}>৳১০</T></g></Night>),
  notice: () => (<Night><Rider x={640} y={G} s={1.15}/><Rider x={1300} y={G} s={1.15} shirt={C.green}/><path d="M760 360 Q970 270 1180 360" stroke={C.green} strokeWidth="14" fill="none" strokeDasharray="30 22"/><path d="M1130 300 L1190 366 L1105 378" stroke={C.green} strokeWidth="14" fill="none"/></Night>),
  scold: () => (<Night><P x={700} y={G} s={1.3} shirt={C.blue}/><P x={1230} y={G} s={0.85} shirt={C.amber}/><Bubble x={320} y={360} w={500} tail={190} text="বাবা, এটা করো না!"/><Q x={1390} y={580} s={130}/><Q x={1090} y={640} s={90}/></Night>),
  memory: () => (<Night><P x={640} y={G} s={1.0} shirt={C.amber}/><circle cx="790" cy="560" r="22" fill="#fff"/><circle cx="860" cy="510" r="36" fill="#fff"/><ellipse cx="1150" cy="500" rx="270" ry="160" fill="#fff"/><Helmet x={1150} y={510} s={2} strap/><Heart x={1500} y={700} s={0.9}/></Night>),
  copy: () => (<Night><circle cx="960" cy="640" r="340" fill={C.amber} opacity="0.12"/><P x={780} y={G} s={1.35} shirt={C.blue} helmet/><P x={1180} y={G} s={0.9} shirt={C.amber} helmet/><Tick x={1440} y={520}/></Night>),
  citizen: () => (<Night><g transform="translate(1530 370)"><rect x="-8" y="0" width="12" height="490" fill={C.steel}/><rect x="4" y="0" width="240" height="145" fill="#006a4e"/><circle cx="112" cy="72" r="46" fill="#f42a41"/></g>
    <Rider x={560} y={G} s={1.1}/><P x={900} y={G} s={1.0} shirt={C.green}/><P x={1080} y={G} s={0.85} shirt="#b4466f"/><P x={1240} y={G} s={0.7} shirt={C.amber}/></Night>),
  remember: () => (<><Sky/><Card x={270} y={390} label="হেলমেট পরুন" color={C.amber}><Helmet x={210} y={190} s={2} strap/></Card>
    <Card x={750} y={390} label="লাইট চেক করুন" color={C.amber}><g transform="translate(180 170) scale(0.85)"><Lamp x={0} y={0}/></g><Tick x={330} y={260} r={50}/></Card>
    <Card x={1230} y={390} label="লো বিম দিন" color={C.green}><rect y="250" width="420" height="90" fill={C.road}/><path d="M150 180 L300 260 L150 260Z" fill={C.warm} opacity="0.75"/><Rider x={100} y={265} s={0.55}/><Car x={240} y={150}/></Card></>),
  bye: () => (<><Sky/><Road/><path d={`M760 ${G} L940 560 L980 560 L1160 ${G}Z`} fill={C.road}/><circle cx="960" cy="560" r="260" fill={C.amber} opacity="0.14"/><Rider x={1200} y={G} s={0.75}/><Beam x={1280} y={752} x2={1900} top={650} bottom={820}/></>),
  thanks: () => (<Night><circle cx="960" cy="600" r="330" fill={C.blue} opacity="0.25"/></Night>),
};
