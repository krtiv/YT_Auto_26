// one still per scene of the horizontal video, laid out as storyboard sheets
import {bundle} from "@remotion/bundler";
import {selectComposition, renderStill} from "@remotion/renderer";
import {createRequire} from "module";
import fs from "fs"; import path from "path";
const HS = "/opt/pw-browsers/chromium_headless_shell-1243";
const exe = fs.readdirSync(HS, {recursive: true}).map(f => path.join(HS, f)).find(f => /\/(chrome-headless-shell|headless_shell)$/.test(f));
const INTRO = 3;
const scenes = [{id:"intro", from:-INTRO, to:0, say:"(ভয়েস নেই, ছোট মিউজিক-সদৃশ শব্দ)", motion:"লোগো ভেসে ওঠে, সোনালি আলো"},
  ...JSON.parse(fs.readFileSync("src/wide/timeline.json"))];
const serveUrl = await bundle({entryPoint: path.resolve("src/index.tsx"), publicDir: path.resolve("public")});
fs.mkdirSync("out/wide", {recursive: true});
for (const s of scenes) {
  const inputProps = {id: s.id};
  const composition = await selectComposition({serveUrl, id: "WideBoard", inputProps, browserExecutable: exe});
  await renderStill({serveUrl, composition, inputProps, output: `out/wide/${s.id}.png`, browserExecutable: exe});
}
const {chromium} = createRequire(import.meta.url)("playwright");
const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1980, height: 800}});
const font = fs.readFileSync("public/hind-siliguri-bengali-500-normal.woff2").toString("base64");
const mm = t => `${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;
const PER = 12;
for (let n = 0; n*PER < scenes.length; n++) {
  const cells = scenes.slice(n*PER, (n+1)*PER).map((s, i) => `<div><h2>দৃশ্য ${n*PER+i} · ${mm(s.from+INTRO)}–${mm(s.to+INTRO)}</h2><img width="640" src="data:image/png;base64,${fs.readFileSync(`out/wide/${s.id}.png`).toString("base64")}"><p><b>ভয়েস:</b> ${s.say}</p><p class="m"><b>মোশন:</b> ${s.motion}</p></div>`).join("");
  await p.setContent(`<style>@font-face{font-family:H;src:url(data:font/woff2;base64,${font})}body{margin:0;background:#05070d;color:#fff;font:19px/1.45 H,sans-serif;display:grid;grid-template-columns:repeat(3,640px);gap:16px;padding:14px}h2{font-size:24px;margin:0 0 6px}p{margin:6px 0}.m{color:#ffd35a}</style>${cells}`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({path: `out/wide_storyboard_${n+1}.png`, fullPage: true});
}
await b.close();
