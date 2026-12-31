import { Easing, interpolate, spring } from "remotion";
export const FPS = 30;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
/** 0→1 eased progress starting at second a, lasting d seconds */
export const p = (t:number, a:number, d = 0.6) => interpolate(t, [a, a+d], [0, 1], {easing: ease, extrapolateLeft: "clamp", extrapolateRight: "clamp"});
export const pop = (t:number, a:number) => t < a ? 0 : spring({frame: (t-a)*FPS, fps: FPS, config: {damping: 12}});
export const wave = (t:number, amp:number, hz = 0.5) => Math.sin(t*hz*Math.PI*2)*amp;
