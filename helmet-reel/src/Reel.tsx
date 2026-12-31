import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { scenes } from "./scenes";
import { FPS, p } from "./anim";

export const TOTAL = Math.round(42.8 * FPS);
const OVERLAP = 8;
const f = (s:number) => Math.round(s * FPS);

const SceneLayer: React.FC<{id:string; len:number; first:boolean; shake:boolean}> = ({id, len, first, shake}) => {
  const fr = useCurrentFrame(), t = fr / FPS;
  const inK = first ? 1 : p(t, 0, OVERLAP / FPS);
  const amp = shake ? 9 * p(t, 0.3, 1.5) : 0;
  return (<AbsoluteFill style={{opacity: inK, transform: `translate(${Math.sin(fr*2.3)*amp}px, ${Math.cos(fr*1.7)*amp}px) scale(${1.06 - 0.06*inK + 0.02*(fr/len)})`}}>
    <Frame id={id} t={t}/>
  </AbsoluteFill>);
};

// sound effects: [seconds, file, volume]
const SFX: [number, string, number][] = [
  ...scenes.slice(1).map(s => [s.from - 0.15, "whoosh", 0.22] as [number,string,number]),
  [2.1,"click",0.5], [7.3,"boom",0.35], [11.2,"ding",0.35],
  [15.55,"pop",0.4], [16.95,"pop",0.4], [18.1,"pop",0.4], [19.5,"pop",0.4],
  [22.55,"ding",0.25], [33.0,"click",0.8], [33.5,"ding",0.25], [40.1,"pop",0.45],
];

export const Reel: React.FC = () => {
  const fr = useCurrentFrame();
  return (<AbsoluteFill style={{background:"#05070d"}}>
    {scenes.map((s, i) => {
      const end = i === scenes.length - 1 ? TOTAL : f(scenes[i+1].from) + OVERLAP;
      const from = f(s.from);
      return (<Sequence key={s.id} from={from} durationInFrames={end - from}>
        <SceneLayer id={s.id} len={end - from} first={i === 0} shake={s.id === "glare"}/>
      </Sequence>);
    })}
    <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.45) 100%)"}}/>
    <Img src={staticFile("grain.png")} style={{position:"absolute", left:-(fr*37%120), top:-(fr*53%120), width:1200, height:2040, opacity:0.07, mixBlendMode:"overlay"}}/>
    <AbsoluteFill style={{background:"#000", opacity: p(fr/FPS, TOTAL/FPS - 0.5, 0.5)}}/>
    <Audio src={staticFile("voice.mp3")}/>
    {SFX.map(([at, name, volume], i) => <Sequence key={i} from={f(at)}><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume}/></Sequence>)}
  </AbsoluteFill>);
};
