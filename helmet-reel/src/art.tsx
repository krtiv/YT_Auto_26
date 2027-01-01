import React from "react";
import { C } from "./theme";

export const Sky = () => (<g>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.ink}/><stop offset="1" stopColor={C.sky}/></linearGradient>
    <radialGradient id="glare"><stop offset="0" stopColor="#fff"/><stop offset="0.18" stopColor="#fff6d5" stopOpacity="0.95"/><stop offset="0.5" stopColor={C.warm} stopOpacity="0.35"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></radialGradient>
    <linearGradient id="beamR" x1="0" x2="1"><stop offset="0" stopColor={C.warm} stopOpacity="0.8"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></linearGradient>
    <linearGradient id="beamL" x1="1" x2="0"><stop offset="0" stopColor={C.warm} stopOpacity="0.8"/><stop offset="1" stopColor={C.warm} stopOpacity="0"/></linearGradient>
  </defs>
  <rect width="1080" height="1920" fill="url(#sky)"/>
  {Array.from({length: 45}).map((_, i) => <circle key={i} cx={(i*233)%1080} cy={(i*97)%620} r={1.5+(i%3)} fill="#fff" opacity={0.25+(i%4)*0.12}/>)}
  <circle cx="900" cy="150" r="46" fill="#e8eefc"/><circle cx="920" cy="135" r="42" fill={C.ink}/>
</g>);

export const Ground = ({y = 1330}: {y?: number}) => (<g>
  <rect y={y} width="1080" height={1920-y} fill={C.road}/>
  <rect y={y} width="1080" height="8" fill={C.steel} opacity="0.5"/>
  {[0,1,2,3,4].map(i => <rect key={i} x={40+i*230} y={y+130} width="110" height="14" rx="7" fill={C.line} opacity="0.55"/>)}
</g>);

export const Helmet = ({x, y, s = 1, color = C.amber, strap = false}: {x:number;y:number;s?:number;color?:string;strap?:boolean}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-52 18 C-62 -70 58 -82 58 2 L58 26 Q20 42 -46 34 Z" fill={color}/>
    <path d="M6 -30 Q58 -30 58 6 L14 8 Q0 -12 6 -30Z" fill={C.ink} opacity="0.85"/>
    <path d="M-44 -30 Q-10 -62 30 -48" stroke="#fff" strokeWidth="7" fill="none" opacity="0.55" strokeLinecap="round"/>
    {strap && <path d="M-20 32 Q0 74 36 36" stroke={C.ink} strokeWidth="9" fill="none"/>}
  </g>);

/** side view, faces right; flip for left. origin = between wheels on ground */
export const Rider = ({x, y, s = 1, flip = false, shirt = C.blue, empty = false}: {x:number;y:number;s?:number;flip?:boolean;shirt?:string;empty?:boolean}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-120,125].map(w => <g key={w}><circle cx={w} cy="-60" r="62" fill={C.ink} stroke={C.steel} strokeWidth="12"/><circle cx={w} cy="-60" r="16" fill={C.steel}/></g>)}
    <path d="M-120 -60 L-60 -130 L60 -140 L125 -60" stroke={C.steel} strokeWidth="18" fill="none"/>
    <path d="M-135 -150 L-20 -150 Q20 -190 80 -170 L95 -110 L-40 -90 Z" fill={C.red}/>
    <path d="M125 -60 L85 -200 L60 -215" stroke={C.steel} strokeWidth="14" fill="none" strokeLinecap="round"/>
    <circle cx="103" cy="-172" r="22" fill="#fff6d5"/>
    {!empty && <>
    <path d="M-60 -165 L30 -150 L40 -70" stroke="#2b3450" strokeWidth="34" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M-55 -175 L-5 -285" stroke={shirt} strokeWidth="66" strokeLinecap="round"/>
    <path d="M-8 -270 L30 -225 L70 -215" stroke={shirt} strokeWidth="28" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="-5" y="-325" width="28" height="30" fill={C.skin}/>
    <Helmet x={10} y={-345} strap/></>}
  </g>);

export const Person = ({x, y, s = 1, shirt = C.green, helmet = false, bag = false, eyes = true, helmetDrop = 0}: {x:number;y:number;s?:number;shirt?:string;helmet?:boolean;bag?:boolean;eyes?:boolean;helmetDrop?:number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-22 -130 L-38 0 M22 -130 L40 0" stroke="#2b3450" strokeWidth="30" strokeLinecap="round"/>
    <path d="M0 -255 L0 -130" stroke={shirt} strokeWidth="80" strokeLinecap="round"/>
    <path d="M-36 -245 L-68 -150 M36 -245 L68 -150" stroke={shirt} strokeWidth="24" strokeLinecap="round"/>
    {bag && <rect x="50" y="-158" width="50" height="62" rx="10" fill={C.amber}/>}
    <circle cx="0" cy="-330" r="44" fill={C.skin}/>
    {helmet ? <Helmet x={0} y={-345+helmetDrop} s={0.95} strap/> : <path d="M-44 -340 Q0 -405 44 -340 Q20 -362 -44 -340Z" fill={C.ink}/>}
    {eyes && <><circle cx="-14" cy="-326" r="5" fill={C.ink}/><circle cx="16" cy="-326" r="5" fill={C.ink}/></>}
    <path d="M-14 -306 Q0 -296 16 -306" stroke={C.ink} strokeWidth="4" fill="none"/>
  </g>);
