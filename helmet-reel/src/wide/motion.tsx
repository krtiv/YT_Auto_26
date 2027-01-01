import React, { createContext, useContext } from "react";
import { pop, p, wave } from "../anim";
import timeline from "./timeline.json";
import words from "./words.json";

/** local time of the current scene; a large value gives the settled storyboard look */
export const Time = createContext({t: 99, id: ""});
export const useT = () => useContext(Time);

/** seconds (scene-local) at which a word is spoken; fallback if the word is not found */
export const useAt = () => {
  const {id} = useT();
  return (word: string, fallback = 0.5) => {
    const s = timeline.find(x => x.id === id);
    if (!s) return fallback;
    const w = (words as [number,number,string][]).find(w => w[0] >= s.from - 0.05 && w[0] < s.to && w[2].includes(word));
    return w ? Math.max(0, w[0] - s.from) : fallback;
  };
};

/** entrance: scale + fade + slide, around (x, y) */
export const In: React.FC<{at?:number; x?:number; y?:number; dx?:number; dy?:number; s?:number; float?:number; children:React.ReactNode}> =
({at = 0, x = 960, y = 640, dx = 0, dy = 40, s = 0.7, float = 0, children}) => {
  const {t} = useT();
  const k = pop(t, at), o = p(t, at, 0.25), m = p(t, at, 0.7);
  return (<g opacity={o} transform={`translate(${dx*(1-m)} ${dy*(1-m) + (float ? wave(t + at, float, 0.6) : 0)}) translate(${x} ${y}) scale(${s+(1-s)*k}) translate(${-x} ${-y})`}>{children}</g>);
};
