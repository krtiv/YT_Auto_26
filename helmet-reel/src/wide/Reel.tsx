import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import timeline from "./timeline.json";
import cues from "./cues.json";
import { FPS, p } from "../anim";

const INTRO = 3, OUTRO = 2.5, OVERLAP = 8;
const f = (s:number) => Math.round(s * FPS);
export const WIDE_TOTAL = f(INTRO + timeline[timeline.length-1].to + OUTRO);

const Layer: React.FC<{id:string; start:number; len:number}> = ({id, start, len}) => {
  const fr = useCurrentFrame(), t = fr / FPS, inK = p(t, 0, OVERLAP / FPS);
  const voice = start + t; // seconds on the voice track
  const sub = (cues as [number,number,string][]).find(c => voice >= c[0] - 0.05 && voice < c[1])?.[2];
  const shake = id === "glare" ? 8 * p(t, 0.3, 1.5) : 0;
  return (<AbsoluteFill style={{opacity: inK, transform:`translate(${Math.sin(fr*2.3)*shake}px, ${Math.cos(fr*1.7)*shake}px) scale(${1.05 - 0.05*inK + 0.015*(fr/len)})`}}>
    <Frame id={id} t={t} sub={sub ?? ""}/>
  </AbsoluteFill>);
};

// [scene id, seconds after scene start, sound, volume]
const HITS: [string, number, string, number][] = [
  ["police",1.0,"pop",0.35], ["love",2.0,"ding",0.18], ["strap",2.4,"click",0.7], ["question",2.0,"pop",0.4],
  ["highway",1.0,"ding",0.22], ["myth",4.0,"pop",0.4], ["night",1.2,"click",0.4], ["crash",2.4,"boom",0.4],
  ["dim",2.6,"ding",0.22], ["mechanic",3.0,"pop",0.35], ["remember",1.0,"pop",0.35], ["remember",2.5,"pop",0.35], ["remember",3.6,"pop",0.35],
];

export const WideReel: React.FC = () => {
  const fr = useCurrentFrame();
  return (<AbsoluteFill style={{background:"#05070d"}}>
    <Sequence durationInFrames={f(INTRO) + OVERLAP}><Layer id="intro" start={-INTRO} len={f(INTRO)}/></Sequence>
    {timeline.map((s, i) => {
      const from = f(INTRO + s.from), end = i === timeline.length-1 ? WIDE_TOTAL : f(INTRO + timeline[i+1].from) + OVERLAP;
      return <Sequence key={s.id} from={from} durationInFrames={end-from}><Layer id={s.id} start={s.from} len={end-from}/></Sequence>;
    })}
    <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(0,0,0,.4) 100%)"}}/>
    <Img src={staticFile("grain_wide.png")} style={{position:"absolute", left:-(fr*37%120), top:-(fr*53%120), width:2040, height:1200, opacity:0.06, mixBlendMode:"overlay"}}/>
    <AbsoluteFill style={{background:"#000", opacity: p(fr/FPS, WIDE_TOTAL/FPS - 0.8, 0.8)}}/>
    <Sequence from={f(0.4)}><Audio src={staticFile("sfx/ding.wav")} volume={0.35}/></Sequence>
    <Sequence from={f(INTRO)}><Audio src={staticFile("voice_full.mp3")}/></Sequence>
    {timeline.map(s => <Sequence key={"w"+s.id} from={f(INTRO + s.from - 0.15)}><Audio src={staticFile("sfx/whoosh.wav")} volume={0.16}/></Sequence>)}
    {HITS.map(([id, dt, name, volume], i) => <Sequence key={i} from={f(INTRO + timeline.find(s => s.id === id)!.from + dt)}><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume}/></Sequence>)}
  </AbsoluteFill>);
};
