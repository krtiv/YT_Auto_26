// renders one still per scene, then lays them out as storyboard sheets
import {bundle} from "@remotion/bundler";
import {selectComposition, renderStill} from "@remotion/renderer";
import {createRequire} from "module";
import fs from "fs"; import path from "path";
const HS = "/opt/pw-browsers/chromium_headless_shell-1243";
const exe = fs.readdirSync(HS, {recursive: true}).map(f => path.join(HS, f)).find(f => /\/(chrome-headless-shell|headless_shell)$/.test(f));
const src = fs.readFileSync("src/scenes.tsx", "utf8");
const scenes = [...src.matchAll(/\{id:"(\w+)", from:([\d.]+), to:([\d.]+),.*?sub:"(.*?)", motion:"(.*?)"\}/g)].map(m => ({id:m[1], from:+m[2], to:+m[3], sub:m[4], motion:m[5]}));
const serveUrl = await bundle({entryPoint: path.resolve("src/index.tsx"), publicDir: path.resolve("public")});
fs.mkdirSync("out", {recursive: true});
for (const s of scenes) {
  const inputProps = {id: s.id};
  const composition = await selectComposition({serveUrl, id: "Board", inputProps, browserExecutable: exe});
  await renderStill({serveUrl, composition, inputProps, output: `out/${s.id}.png`, browserExecutable: exe});
}
const {chromium} = createRequire(import.meta.url)("playwright");
const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 2000, height: 1000}});
const font = fs.readFileSync("public/hind-siliguri-bengali-500-normal.woff2").toString("base64");
for (let n = 0; n * 5 < scenes.length; n++) {
  const cells = scenes.slice(n*5, n*5+5).map((s, i) => `<div style="width:372px"><h2>দৃশ্য ${n*5+i+1} · ${s.from}–${s.to} সে.</h2><img width="372" src="data:image/png;base64,${fs.readFileSync(`out/${s.id}.png`).toString("base64")}"><p><b>ভয়েস:</b> ${s.sub}</p><p style="color:#ffd35a"><b>মোশন:</b> ${s.motion}</p></div>`).join("");
  await p.setContent(`<style>@font-face{font-family:H;src:url(data:font/woff2;base64,${font})}body{margin:0;background:#05070d;color:#fff;font:22px/1.5 H,sans-serif;display:flex;gap:18px;padding:20px}h2{font-size:26px;margin:0 0 10px}</style>${cells}`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({path: `out/storyboard_${n+1}.png`, fullPage: true});
}
await b.close();
