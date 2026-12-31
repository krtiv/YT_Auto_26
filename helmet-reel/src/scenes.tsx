import React from "react";
import { C } from "./theme";
import { Sky, Ground, Rider, Person } from "./art";
import { p, pop, wave } from "./anim";

const Glare = ({x,y,r,o=1}:{x:number;y:number;r:number;o?:number}) => <circle cx={x} cy={y} r={Math.max(0,r)} opacity={o} fill="url(#glare)"/>;

/** scale + fade an svg group around a point */
const Pop = ({k,x,y,children}:{k:number;x:number;y:number;children:React.ReactNode}) => (
  <g transform={`translate(${x} ${y}) scale(${0.4+0.6*k}) translate(${-x} ${-y})`} opacity={Math.min(1,Math.max(0,k))}>{children}</g>);

/** top view road */
const TopBike = ({x,y,color,down=false}:{x:number;y:number;color:string;down?:boolean}) => (
  <g transform={`translate(${x} ${y}) rotate(${down?180:0})`}>
    <path d="M-30 -110 L-110 -420 L110 -420 L30 -110Z" fill={C.warm} opacity="0.18"/>
    <rect x="-20" y="-120" width="40" height="240" rx="20" fill={C.ink}/>
    <rect x="-70" y="-75" width="140" height="18" rx="9" fill={C.steel}/>
    <ellipse cx="0" cy="0" rx="62" ry="50" fill={color}/>
    <circle cx="0" cy="-8" r="38" fill={C.amber}/>
  </g>);

const Card = ({x,y,k,label,children}:{x:number;y:number;k:number;label:string;children:React.ReactNode}) => (
  <Pop k={k} x={x+220} y={y+215}><g transform={`translate(${x} ${y})`}>
    <rect width="440" height="430" rx="36" fill="#1b2c52" stroke={C.green} strokeWidth="5"/>
    <svg x="0" y="0" width="440" height="330" viewBox="0 0 440 330">{children}</svg>
    <text x="220" y="393" textAnchor="middle" fontSize="54" fontWeight="700" fill={C.text} fontFamily="Hind">{label}</text>
  </g></Pop>);

/** t = seconds since the scene started (a large t gives the settled storyboard frame) */
export const art: Record<string, (t:number) => React.ReactNode> = {
  night: (t) => { const k = p(t,0,1.6), lit = p(t,2.0,0.35), bob = wave(t,4,2.5); return (<><Sky/><Ground/>
    <path d="M300 1158 L800 1040 L800 1270Z" fill="url(#beamR)" opacity={lit}/><path d="M780 1158 L280 1040 L280 1270Z" fill="url(#beamL)" opacity={lit}/>
    <Rider x={-200+400*k} y={1330+bob}/><Rider x={1280-400*k} y={1330-bob} flip shirt={C.green}/>
    <Glare x={-100+400*k} y={1158} r={60+60*lit+wave(t,6,3)} o={0.3+0.7*lit}/><Glare x={1180-400*k} y={1158} r={60+60*lit+wave(t,6,3)} o={0.3+0.7*lit}/></>); },

  glare: (t) => { const k = p(t,0,2.3); return (<><Sky/>
    <path d="M330 620 L750 620 L1080 1450 L0 1450Z" fill={C.road}/>
    <Glare x={540} y={850} r={300+380*k+wave(t,18,4)}/>
    <g opacity={p(t,0.1,0.4)} transform={`translate(540 ${1250+60*(1-p(t,0.1,0.5))}) scale(${0.9+0.1*p(t,0.1,0.5)})`}>
      <path d="M-360 -90 Q0 -210 360 -90 Q340 140 120 110 Q0 40 -120 110 Q-340 140 -360 -90Z" fill={C.ink} stroke={C.amber} strokeWidth="18"/>
    </g></>); },

  hidden: (t) => { const walk = p(t,0,3.8), lost = p(t,2.2,1.2); return (<><Sky/><Ground/>
    <g opacity={1-0.75*lost}><Person x={250+290*walk} y={1330+wave(t,6,2)*(1-walk)} s={1.35} bag eyes={false}/></g>
    <Glare x={120} y={1100} r={360+220*p(t,0.3,2.2)+wave(t,10,3)}/><Glare x={960} y={1100} r={360+220*p(t,0.3,2.2)+wave(t,10,3)}/>
    <Pop k={pop(t,2.6)} x={540} y={650}><g transform={`translate(540 ${650+wave(t,6,1.5)})`}><path d="M0 -110 L120 100 L-120 100Z" fill={C.red}/><rect x="-11" y="-40" width="22" height="80" rx="8" fill="#fff"/><circle cy="68" r="13" fill="#fff"/></g></Pop></>); },

  salam: (t) => { const k = p(t,0,0.9); return (<><Sky/><Ground/>
    <circle cx="540" cy="930" r={300+60*k+wave(t,8)} fill={C.blue} opacity="0.25"/>
    <g opacity={k}><Rider x={-100+640*k} y={1330+wave(t,4,2)} s={1.45}/></g>
    <path d="M700 760 Q760 700 800 640 M730 800 Q800 760 860 720" stroke={C.amber} strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray="260" strokeDashoffset={260*(1-p(t,0.7,0.5))}/></>); },

  low: (t) => (<><Sky/>
    <Card x={80} y={520} k={pop(t,0.05)} label="গাড়ি এলে">
      <rect y="250" width="440" height="80" fill={C.road}/><g transform={`translate(${330-80*p(t,0.2,2)} 150)`}><path d="M0 40 L30 -20 L110 -20 L150 40 L170 45 L170 90 L0 90Z" fill={C.red}/><circle cx="40" cy="95" r="24" fill={C.ink}/><circle cx="135" cy="95" r="24" fill={C.ink}/></g>
      <path d="M140 185 L250 250 L140 250Z" fill={C.warm} opacity="0.75"/><Rider x={90} y={255} s={0.5}/></Card>
    <Card x={560} y={520} k={pop(t,1.45)} label="শহরে">
      <rect y="250" width="440" height="80" fill={C.road}/>{[20,110,230,330].map((b,i)=><g key={b}><rect x={b} y={60+(i%2)*50} width="80" height={190-(i%2)*50} fill="#2f416b"/>{[0,1,2].map(r=><rect key={r} x={b+18} y={85+(i%2)*50+r*40} width="44" height="16" fill={C.warm} opacity={0.75+wave(t+i+r,0.25,0.7)}/>)}</g>)}
      <path d="M270 185 L400 250 L270 250Z" fill={C.warm} opacity="0.75"/><Rider x={220} y={270+wave(t,2,2)} s={0.5}/></Card>
    <Card x={80} y={990} k={pop(t,2.6)} label="পেছনে চালালে">
      <rect y="250" width="440" height="80" fill={C.road}/><path d="M170 185 L265 250 L170 250Z" fill={C.warm} opacity="0.75"/>
      <Rider x={120} y={260+wave(t,2,2)} s={0.5}/><Rider x={340} y={260-wave(t,2,2)} s={0.5} shirt={C.green}/></Card>
    <Card x={560} y={990} k={pop(t,4.0)} label="কুয়াশায়">
      <rect y="250" width="440" height="80" fill={C.road}/><path d="M160 180 L380 270 L160 270Z" fill={C.warm} opacity="0.75"/><Rider x={110} y={265} s={0.55}/>
      {[90,140,190,240].map((h,i)=><rect key={h} x={-40+i*25+wave(t+i*0.4,22,0.4)} y={h} width="460" height="26" rx="13" fill="#dfe7f5" opacity="0.35"/>)}</Card></>),

  high: (t) => (<><Sky/><Ground/>
    <path d="M0 1330 L250 1060 L430 1330Z M560 1330 L820 990 L1080 1330Z" fill="#101c38"/>
    <path d={`M400 1145 L${500+580*p(t,0.2,1.4)} ${1100-250*p(t,0.2,1.4)} L${500+580*p(t,0.2,1.4)} ${1170+30*p(t,0.2,1.4)}Z`} fill="url(#beamR)"/>
    <Rider x={220+80*p(t,0,2.5)} y={1330+wave(t,4,2.5)} s={1.15}/>
    <Pop k={pop(t,0.9)} x={840} y={640}><g transform="translate(840 640)"><circle r="95" fill={C.green}/><path d="M-45 0 L-12 34 L48 -30" stroke="#fff" strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round"/></g></Pop></>),

  left: (t) => { const move = p(t,3.5,1.6), slow = p(t,3.5,1.2); const scroll = (Math.min(t,3.5)*520 + Math.max(0,t-3.5)*230) % 170;
    return (<><rect width="1080" height="1920" fill="#17301f"/>
    <rect x="170" width="740" height="1920" fill={C.road}/>
    {Array.from({length:13}).map((_,i)=><rect key={i} x="530" y={(i-1)*170+20+scroll} width="20" height="100" fill={C.line} opacity="0.7"/>)}
    <TopBike x={420-100*move} y={1150+wave(t,5,1.5)} color={C.blue}/><TopBike x={760} y={560+200*p(t,0,5)} color={C.green} down/>
    <g opacity={p(t,3.5,0.5)}><path d="M320 1000 L320 640" stroke={C.green} strokeWidth="26" strokeDasharray="50 30" strokeDashoffset={-t*80}/><path d="M265 690 L320 610 L375 690" stroke={C.green} strokeWidth="26" fill="none"/></g>
    <Pop k={pop(t,3.3)} x={770} y={1270}><g transform="translate(770 1270)"><circle r="120" fill={C.ink} stroke={C.line} strokeWidth="10"/><path d="M-75 35 A85 85 0 0 1 75 35" stroke={C.steel} strokeWidth="18" fill="none"/><path d="M0 30 L-62 -12" stroke={C.red} strokeWidth="14" strokeLinecap="round" transform={`rotate(${110*(1-slow)} 0 30)`}/><circle cy="30" r="16" fill={C.line}/></g></Pop></>); },

  strap: (t) => { const drop = p(t,0.25,0.55), snap = p(t,1.25,0.3); return (<><Sky/>
    <circle cx="540" cy="960" r={430+wave(t,10)} fill={C.blue} opacity="0.22"/>
    <path d="M300 1500 Q540 1230 780 1500Z" fill={C.blue}/><rect x="485" y="1150" width="110" height="160" fill={C.skin}/>
    <ellipse cx="540" cy="990" rx="185" ry="215" fill={C.skin}/>
    <path d="M400 1070 Q540 1270 680 1070 Q680 1210 540 1225 Q400 1210 400 1070Z" fill={C.ink} opacity="0.85"/>
    <path d="M490 1090 Q540 1125 590 1090" stroke="#fff" strokeWidth="11" fill="none"/>
    <g transform={`translate(0 ${-420*(1-drop)})`} opacity={drop}><path d="M300 930 C280 560 800 560 780 930 Q540 850 300 930Z" fill={C.amber}/>
      <path d="M370 760 Q480 650 640 690" stroke="#fff" strokeWidth="28" fill="none" opacity="0.5" strokeLinecap="round"/></g>
    <path d="M335 915 Q370 1230 540 1250 Q710 1230 745 915" stroke="#111" strokeWidth="30" fill="none" opacity={drop > 0.95 ? 1 : 0} strokeDasharray="800" strokeDashoffset={800*(1-snap)}/>
    <Pop k={pop(t,1.45)} x={540} y={1250}><rect x="505" y="1222" width="70" height="56" rx="12" fill={C.red}/></Pop>
    <Pop k={pop(t,1.75)} x={830} y={1250}><g transform="translate(830 1250)"><circle r="85" fill={C.green}/><path d="M-40 0 L-10 30 L44 -28" stroke={C.ink} strokeWidth="18" fill="none" strokeLinecap="round"/></g></Pop></>); },

  family: (t) => { const lit = p(t,0.2,0.9), z = 1+0.09*p(t,0,4); return (<><Sky/><Ground y={1400}/>
    <g transform={`translate(540 1070) scale(${z}) translate(-540 -1070)`}>
      <path d="M110 760 L540 500 L970 760Z" fill="#6b3f4a"/><rect x="170" y="750" width="740" height="650" fill={C.wall}/>
      <rect x="260" y="850" width="560" height="440" rx="20" fill="#2a2338"/>
      <g opacity={lit}><rect x="260" y="850" width="560" height="440" rx="20" fill={C.warm}/>
        <svg x="260" y="850" width="560" height="440" viewBox="0 0 560 440"><Person x={190} y={520+wave(t,3,0.6)} s={1.15} shirt="#b4466f" eyes={false}/><Person x={390} y={520-wave(t,3,0.8)} s={0.82} shirt={C.blue} eyes={false}/></svg></g>
      <path d="M540 850 V1290 M260 1070 H820" stroke={C.wall} strokeWidth="14" opacity="0.55"/>
      <rect x="240" y="1290" width="600" height="28" fill="#2d2234"/></g></>); },

  child: (t) => { const k = p(t,0,0.7), drop = pop(t,0.9); return (<><Sky/><Ground/>
    <circle cx="540" cy="950" r={420+40*p(t,0,3)+wave(t,8)} fill={C.amber} opacity="0.12"/>
    <g opacity={k}><Person x={240+100*k} y={1360} s={1.7} shirt={C.blue} helmet eyes={false}/><Person x={850-100*k} y={1360} s={1.05} shirt={C.amber} helmet={t >= 0.9} helmetDrop={-160*(1-drop)} eyes={false}/></g></>); },
};

export type Scene = {id:string; from:number; to:number; kicker:string; hero:string; accent:string; sub:string; motion:string};
export const scenes: Scene[] = [
  {id:"night", from:0, to:5.95, kicker:"রাতের রাস্তা", hero:"হাই বিম!", accent:C.red, sub:"আপনি হাই বিম দিয়ে আসছেন, উল্টো দিক থেকে আরেকজনও", motion:"দুই বাইক দুই পাশ থেকে ঢোকে, লাইট জ্বলে ওঠে"},
  {id:"glare", from:5.95, to:8.6, kicker:"দুজনের আলো", hero:"দুজনের চোখে", accent:C.amber, sub:"দুজনের আলো দুজনের চোখে", motion:"আলো বড় হতে হতে স্ক্রিন প্রায় সাদা, ক্যামেরা কাঁপে"},
  {id:"hidden", from:8.6, to:13.3, kicker:"মাঝখানে মানুষ", hero:"দেখা যায়নি", accent:C.red, sub:"মাঝখানে একজন মানুষ রাস্তা পার হচ্ছেন, কেউ দেখতে পেলেন না", motion:"মানুষটি হাঁটেন, আলোতে মিলিয়ে যান, সতর্ক চিহ্ন পপ করে (সংঘর্ষ দেখানো হবে না)"},
  {id:"salam", from:13.3, to:15.5, kicker:"ভাই ও বোনেরা", hero:"আসসালামু আলাইকুম", accent:C.amber, sub:"আসসালামু আলাইকুম", motion:"শান্ত ট্রানজিশন, রাইডার স্লাইড করে আসে"},
  {id:"low", from:15.5, to:21.65, kicker:"এসব সময়ে দিন", hero:"লো বিম", accent:C.green, sub:"সামনে গাড়ি এলে, শহরে, কারো পেছনে চালালে, আর কুয়াশায় লো বিম দিন", motion:"কথার সাথে সাথে চারটি কার্ড একে একে পপ করে"},
  {id:"high", from:21.65, to:25, kicker:"শুধু ফাঁকা হাইওয়েতে", hero:"হাই বিম", accent:C.amber, sub:"হাই বিম শুধু ফাঁকা অন্ধকার হাইওয়েতে", motion:"আলো দূর পর্যন্ত ছড়ায়, টিক চিহ্ন বসে"},
  {id:"left", from:25, to:31.75, kicker:"জেদ নয়", hero:"গতি কমান", accent:C.green, sub:"অন্যজন না নামালেও জেদ করে হাই দেবেন না। গতি কমান, বাম পাশ ধরে চালান", motion:"উপর থেকে দেখা: নীল বাইক বামে সরে, স্পিডের কাঁটা নামে"},
  {id:"strap", from:31.75, to:35.05, kicker:"হেলমেট পরুন", hero:"ফিতা লাগান", accent:C.amber, sub:"আর হেলমেট পরুন, ফিতাটাও লাগান", motion:"হেলমেট উপর থেকে বসে, ক্লিক শব্দে ফিতা লাগে"},
  {id:"family", from:35.05, to:39.2, kicker:"পুলিশের ভয়ে না", hero:"অপেক্ষায় আছে", accent:C.warm, sub:"পুলিশের ভয়ে না, বাসায় কেউ আপনার অপেক্ষায় আছে", motion:"জানালার আলো জ্বলে, ধীরে জুম ইন"},
  {id:"child", from:39.2, to:41.9, kicker:"আপনাকে দেখেই", hero:"ছোটরা শিখবে", accent:C.green, sub:"আপনাকে দেখেই ছোটরা শিখবে", motion:"বাবার পরে শিশুর মাথায় হেলমেট বসে, শেষ কার্ড"},
];
