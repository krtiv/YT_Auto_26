// Generates index.html (the HyperFrames composition) and cues.json (sound-effect times).
import fs from "node:fs";

const W = 1080, H = 1920;
const WORD = 0.36; // seconds per highlighted word
const HOLD = 1.5; // reading time after the last word
const OVERLAP = 0.6; // scene transition

// Script text. [brackets] mark phrases that get the gold marker.
const scenes = [
  { id: "title", dark: true, photo: "p31788102", zoom: "in", custom: "title", lines: [
    ["mid", "একশতে"], ["num", "৯৯"], ["big", "জন [জাহান্নামিকে]"], ["big", "বের করতে বলবেন"], ["mid", "আল্লাহ সুবহানুওয়াতালা"]] },
  { id: "narrator", lines: [
    ["big", "[আবূ হুরায়রা (রাঃ)]"], ["mid", "থেকে বর্ণিত:"], ["gap", ""],
    ["mid", "নবী (সাল্লাল্লাহু ‘আলাইহি ওয়া সাল্লাম) বলেছেনঃ"]] },
  { id: "qiyamah", dark: true, photo: "p28746732", zoom: "out", lines: [
    ["mid", "ক্বিয়ামাতের দিন"], ["big", "সর্বপ্রথম"], ["big", "[আদাম (আঃ)]-কে"], ["big", "ডাকা হবে।"]] },
  { id: "children", lines: [
    ["mid", "তিনি তাঁর সন্তানদের দেখতে পাবেন।"], ["gap", ""], ["mid", "তখন তাদেরকে বলা হবে,"],
    ["big", "ইনি তোমাদের পিতা"], ["big", "[আদাম (আঃ)]।"]] },
  { id: "labbayk", lines: [
    ["mid", "তখন তিনি বলবেন"], ["ar", "لَبَّيْكَ وَسَعْدَيْكَ"], ["big", "আমরা তোমার"], ["big", "[খিদমাতে হাযির!]"]] },
  { id: "command", dark: true, photo: "p31788102", zoom: "out", lines: [
    ["mid", "এরপর তাঁকে আল্লাহ্‌ বলবেন,"], ["gap", ""], ["big", "তোমার"], ["big", "[জাহান্নামী বংশধরকে]"], ["big", "বের কর।"]] },
  { id: "howmany", lines: [
    ["mid", "তখন আদাম (আঃ) বলবেন,"], ["gap", ""], ["big", "হে আমার প্রতিপালক!"], ["big", "[কী পরিমাণ] বের করব?"]] },
  { id: "ninetynine", custom: "dots", lines: [
    ["mid", "আল্লাহ্‌ বলবেনঃ"], ["big", "প্রতি একশ’ তে"], ["big", "[নিরানব্বই জনকে]"], ["big", "বের কর।"]] },
  { id: "sahaba", dark: true, photo: "p11377053", zoom: "in", lines: [
    ["mid", "তখন সাহাবীগণ বলে উঠলেন,"], ["big", "হে আল্লাহ্‌র রাসূল!"], ["gap", ""],
    ["mid", "প্রতি একশ’ থেকে নিরানব্বই জনকে বের করা হবে"], ["big", "তখন আর আমাদের"], ["big", "[কে বাকী থাকবে?]"]] },
  { id: "answer", lines: [
    ["mid", "তিনি (সাল্লাল্লাহু ‘আলাইহি ওয়া সাল্লাম) বললেনঃ"], ["gap", ""], ["mid", "নিশ্চয়ই অন্যান্য সকল উম্মাতের তুলনায়"],
    ["big", "[আমার উম্মাত]"], ["big", "হল"]] },
  { id: "hair", dark: true, photo: "p18055209", zoom: "in", custom: "hair", lines: [
    ["big", "কাল ষাঁড়ের গায়ে"], ["big", "[একটি সাদা চুলের] মত।"]] },
  { id: "source", custom: "source", lines: [
    ["big", "সহীহ বুখারী,"], ["big", "[হাদিস নং ৬৫২৯]"], ["gap", ""], ["mid", "হাদিসের মান: সহিহ হাদিস"],
    ["small", "সোর্স: আল হাদিস অ্যাপ, irdfoundation.com"]] },
];
const END = 6.5;

const tl = [], cues = [];
const add = (s) => tl.push(s);
const n = (x) => +x.toFixed(3);

// Seeded random so every render is identical.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function wordsHtml(text) {
  let marked = false;
  return text.split(" ").map((raw) => {
    const open = raw.includes("["), close = raw.includes("]");
    if (open) marked = true;
    const inMark = marked;
    if (close) marked = false;
    const word = raw.replace(/[[\]]/g, "");
    return `<span class="w${inMark ? " k" : ""}${inMark && close ? " kend" : ""}">${inMark ? '<i class="mk"></i>' : ""}<b>${word}</b></span>`;
  }).join(" ");
}

let t = 0, html = "";
scenes.forEach((sc, i) => {
  const words = sc.lines.filter((l) => l[0] !== "gap" && l[0] !== "num").flatMap((l) => l[1].split(" "));
  const pauses = words.filter((w) => /[,।?!:ঃ]$/.test(w)).length;
  const lead = sc.custom === "title" ? 2.0 : 0.9;
  const extra = sc.custom === "dots" ? 2.2 : sc.custom === "hair" ? 1.8 : sc.custom === "source" ? 0.3 : 0;
  const dur = n(lead + words.length * WORD + pauses * 0.22 + HOLD + extra);
  const start = n(t);

  const body = sc.lines.map(([cls, text]) => {
    if (cls === "gap") return `<div class="gap"></div>`;
    if (cls === "num") return `<div class="num" id="num">১</div>`;
    if (cls === "ar") return `<div class="line ar" dir="rtl"><span class="w k kend"><b>${text}</b></span></div>`;
    return `<div class="line ${cls}">${wordsHtml(text)}</div>`;
  }).join("");

  let deco = "";
  if (sc.custom === "dots") {
    deco = `<div class="dots">${Array.from({ length: 100 }, (_, d) => `<i class="d${d === 44 ? " one" : ""}"></i>`).join("")}<span class="ring"></span></div>`;
  }
  if (sc.custom === "hair") {
    let hairs = "";
    for (let h = 0; h < 2600; h++) {
      const x = rnd() * 760 - 30, y = rnd() * 760 - 30, len = 28 + rnd() * 34, bend = rnd() * 16 - 4;
      const c = ["#0b0a09", "#171412", "#221d19", "#2b2520"][h % 4];
      hairs += `<path d="M${x | 0} ${y | 0}q${bend | 0} ${(len / 2) | 0} ${(bend * 0.4 + 9) | 0} ${len | 0}" stroke="${c}" stroke-width="${(2 + rnd() * 2.4).toFixed(1)}"/>`;
    }
    deco = `<div class="lens"><svg viewBox="0 0 700 700" width="700" height="700" fill="none" stroke-linecap="round"><rect width="700" height="700" fill="#14110f"/>${hairs}<path id="white" d="M322 270q34 82 52 168" stroke="#fffdf6" stroke-width="5.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg></div>`;
  }

  html += `<section class="scene ${sc.dark ? "dark" : "light"} s-${sc.id}" id="s-${sc.id}">
  ${sc.photo ? `<img class="photo" src="assets/${sc.photo}.jpg" alt="">` : ""}
  <div class="gridbg"></div>
  <div class="content">${deco}${body}</div>
</section>\n`;

  const S = `#s-${sc.id}`;
  // Transition in: blur-push.
  if (i === 0) add(`tl.set("${S}",{autoAlpha:1},0);`);
  else {
    add(`tl.fromTo("${S}",{autoAlpha:0,y:110,filter:"blur(22px)"},{autoAlpha:1,y:0,filter:"blur(0px)",duration:${OVERLAP},ease:"power3.out",immediateRender:false},${start});`);
    add(`tl.to("#s-${scenes[i - 1].id}",{autoAlpha:0,y:-110,filter:"blur(22px)",duration:${OVERLAP * 0.75},ease:"power2.in"},${start});`);
    cues.push({ t: start, type: "whoosh" });
  }
  // Slow drift so nothing is ever frozen.
  add(`tl.fromTo("${S} .content",{scale:1},{scale:1.035,duration:${n(dur + OVERLAP)},ease:"none"},${start});`);
  if (sc.photo) {
    const [a, b] = sc.zoom === "in" ? [1.04, 1.2] : [1.2, 1.04];
    add(`tl.fromTo("${S} .photo",{scale:${a}},{scale:${b},duration:${n(dur + OVERLAP)},ease:"sine.inOut"},${start});`);
  }
  // Words rise in faintly, then light up one by one.
  add(`tl.fromTo("${S} .w",{opacity:0,y:46,filter:"blur(12px)"},{opacity:0.2,y:0,filter:"blur(0px)",duration:0.55,stagger:0.035,ease:"power3.out",immediateRender:false},${n(start + 0.2)});`);
  tl.push(`tl.set("${S} .w",{opacity:0},0);`);
  let at = start + lead, k = 0;
  sc.lines.filter((l) => l[0] !== "gap" && l[0] !== "num").forEach(([cls, text]) => {
    const list = cls === "ar" ? [text] : text.split(" ");
    list.forEach((w) => {
      const sel = `document.querySelectorAll("${S} .w")[${k}]`;
      add(`tl.to(${sel},{opacity:1,duration:0.32,ease:"power2.out"},${n(at)});`);
      add(`tl.fromTo(${sel}.querySelector("b"),{y:0,scale:1},{y:-7,scale:1.04,duration:0.17,yoyo:true,repeat:1,ease:"sine.inOut",immediateRender:false},${n(at)});`);
      add(`if(${sel}.querySelector(".mk"))tl.fromTo(${sel}.querySelector(".mk"),{scaleX:0},{scaleX:1,duration:${WORD},ease:"power1.inOut"},${n(at)});`);
      if (/[\]]/.test(w)) cues.push({ t: n(at), type: "swipe" });
      at += (cls === "ar" ? WORD * 3 : WORD) + (/[,।?!:ঃ]$/.test(w.replace("]", "")) ? 0.22 : 0);
      k++;
    });
  });

  if (sc.custom === "title") {
    add(`tl.fromTo("#num",{opacity:0,scale:0.6},{opacity:1,scale:1,duration:0.6,ease:"back.out(1.6)",immediateRender:false},0.25);`);
    add(`tl.set("#num",{opacity:0},0);`);
    add(`const c={v:1};tl.to(c,{v:99,duration:1.7,ease:"power2.out",onUpdate:()=>{document.getElementById("num").textContent=String(Math.round(c.v)).replace(/\\d/g,d=>"০১২৩৪৫৬৭৮৯"[d])}},0.25);`);
    cues.push({ t: 0.25, type: "whoosh" }, { t: 1.9, type: "pop" });
  }
  if (sc.custom === "dots") {
    add(`tl.fromTo("${S} .d",{scale:0},{scale:1,duration:0.4,stagger:{each:0.006,from:"center"},ease:"back.out(2)",immediateRender:false},${n(start + 0.3)});`);
    add(`tl.set("${S} .d",{scale:0},0);`);
    const when = n(start + lead + words.length * WORD + 0.3);
    add(`tl.to("${S} .d:not(.one)",{backgroundColor:"#a63a2b",opacity:0.55,duration:0.25,stagger:{each:0.012,from:"random"},ease:"none"},${when});`);
    add(`tl.to("${S} .one",{backgroundColor:"#D69F32",scale:2.1,duration:0.7,ease:"back.out(2.5)"},${n(when + 1.4)});`);
    add(`tl.fromTo("${S} .ring",{opacity:0,scale:2.4},{opacity:1,scale:1,duration:0.7,ease:"power3.out",immediateRender:false},${n(when + 1.4)});`);
    add(`tl.set("${S} .ring",{opacity:0},0);`);
    cues.push({ t: when, type: "swipe" }, { t: n(when + 1.4), type: "pop" });
  }
  if (sc.custom === "hair") {
    add(`tl.fromTo("${S} .lens",{opacity:0,scale:0.7},{opacity:1,scale:1,duration:0.9,ease:"power3.out",immediateRender:false},${n(start + 0.2)});`);
    add(`tl.set("${S} .lens",{opacity:0},0);`);
    const when = n(start + lead + words.length * WORD - 0.6);
    add(`tl.to("#white",{attr:{"stroke-dashoffset":0},duration:1.1,ease:"power2.inOut"},${when});`);
    add(`tl.to("${S} .lens svg",{scale:1.45,transformOrigin:"50% 50%",duration:2.6,ease:"sine.inOut"},${when});`);
    cues.push({ t: when, type: "shimmer" });
  }
  t = start + dur;
});

// End card with logo and handles.
const endStart = n(t);
const last = scenes[scenes.length - 1].id;
const fb = `<svg viewBox="0 0 24 24" width="54" height="54"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M13.4 24v-8.6h2.9l.45-3.5h-3.35V9.7c0-1 .3-1.7 1.75-1.7h1.75V4.85c-.3-.05-1.35-.13-2.55-.13-2.55 0-4.25 1.55-4.25 4.4v2.8H7.2v3.5h2.9V24z"/></svg>`;
const yt = `<svg viewBox="0 0 24 24" width="54" height="54"><rect y="3.6" width="24" height="16.8" rx="4.6" fill="#f00"/><path d="M9.6 8.4v7.2l6.3-3.6z" fill="#fff"/></svg>`;
html += `<section class="scene dark s-end" id="s-end">
  <div class="gridbg"></div>
  <div class="content">
    <img id="logo" src="assets/logo.svg" alt="The Inspired Shelf">
    <div class="handle">${fb}<span>@theinspiredshelf</span></div>
    <div class="handle">${yt}<span>@theinspiredshelf</span></div>
  </div>
</section>\n`;
add(`tl.fromTo("#s-end",{autoAlpha:0},{autoAlpha:1,duration:0.7,ease:"power2.out",immediateRender:false},${endStart});`);
add(`tl.to("#s-${last}",{autoAlpha:0,y:-110,filter:"blur(22px)",duration:0.45,ease:"power2.in"},${endStart});`);
add(`tl.fromTo("#logo",{opacity:0,scale:0.82,filter:"blur(18px)"},{opacity:1,scale:1,filter:"blur(0px)",duration:1.1,ease:"power3.out",immediateRender:false},${n(endStart + 0.25)});`);
add(`tl.fromTo("#s-end .handle",{opacity:0,y:60},{opacity:1,y:0,duration:0.7,stagger:0.25,ease:"power3.out",immediateRender:false},${n(endStart + 1.1)});`);
add(`tl.set(["#logo","#s-end .handle"],{opacity:0},0);`);
add(`tl.fromTo("#s-end .content",{scale:1},{scale:1.04,duration:${END},ease:"none"},${endStart});`);
cues.push({ t: endStart, type: "whoosh" }, { t: n(endStart + 1.1), type: "pop" }, { t: n(endStart + 1.35), type: "pop" });
const total = n(endStart + END);

// Persistent logo (top right) and handles (bottom corners), from scene 2 to the one before the end card.
const icon = (svg) => svg.replace('width="54" height="54"', 'width="38" height="38"');
const chrome = (mode, logo) => `<div class="chrome c-${mode}"><img class="corner" src="assets/${logo}.svg" alt="">
  <div class="foot l">${icon(fb)}<span>@theinspiredshelf</span></div><div class="foot r">${icon(yt)}<span>@theinspiredshelf</span></div></div>`;
const chromeHtml = chrome("light", "logo-dark") + chrome("dark", "logo");
let shown = null;
scenes.forEach((sc, i) => {
  if (i === 0) return;
  const at = tl.join("\n").match(new RegExp(`fromTo\\("#s-${sc.id}",\\{autoAlpha:0.*?immediateRender:false\\},([\\d.]+)\\)`))[1];
  const mode = sc.dark ? "dark" : "light";
  if (mode === shown) return;
  add(`tl.to(".c-${mode}",{autoAlpha:1,duration:0.4,ease:"none"},${at});`);
  if (shown) add(`tl.to(".c-${shown}",{autoAlpha:0,duration:0.4,ease:"none"},${at});`);
  shown = mode;
});
add(`tl.to(".c-${shown}",{autoAlpha:0,duration:0.4,ease:"none"},${endStart});`);


const face = (fam, file, w, range) =>
  `@font-face{font-family:${fam};font-weight:${w};src:url(assets/${file}.woff2) format("woff2");unicode-range:${range}}`;
const BN = "U+0964-0965,U+0980-09FF,U+200C-200D,U+25CC", LA = "U+0000-00FF,U+2018-201D";
const fonts = [["hind-siliguri", "Body", 500], ["hind-siliguri", "Body", 700], ["anek-bangla", "Head", 800]]
  .map(([f, fam, w]) => face(fam, `${f}-bengali-${w}-normal`, w, BN) + face(fam, `${f}-latin-${w}-normal`, w, LA)).join("\n")
  + face("Arabic", "amiri-arabic-700-normal", 700, "U+0600-06FF,U+200C-200E");

fs.writeFileSync("index.html", `<!doctype html>
<html lang="bn"><head><meta charset="UTF-8">
<script src="assets/gsap.min.js"></script>
<style>
${fonts}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:#100e0b}
#main{position:relative;width:${W}px;height:${H}px;overflow:hidden;font-family:Body,sans-serif}
.scene{position:absolute;inset:0;visibility:hidden;opacity:0;overflow:hidden}
.light{background:radial-gradient(circle at 50% 42%,#fdfbf5,#e9e4d8);color:#17140f}
.dark{background:radial-gradient(circle at 50% 42%,#24201a,#0e0c0a);color:#fbf7ee}
.photo{position:absolute;width:100%;height:100%;object-fit:cover;opacity:.2}
.gridbg{position:absolute;inset:0;background:linear-gradient(rgba(128,110,70,.13) 2px,transparent 2px) 0 0/66px 66px,linear-gradient(90deg,rgba(128,110,70,.13) 2px,transparent 2px) 0 0/66px 66px;-webkit-mask:radial-gradient(ellipse 60% 38% at 50% 48%,#000 20%,transparent 100%)}
.content{position:absolute;left:80px;right:80px;top:150px;bottom:230px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.line{line-height:1.42;margin:8px 0}
.big{font-family:Head;font-weight:800;font-size:96px}
.mid{font-weight:700;font-size:62px}
.small{font-weight:500;font-size:40px;opacity:.85;margin-top:26px}
.ar{font-family:Arabic;font-weight:700;font-size:128px;line-height:1.8;margin:26px 0}
.gap{height:52px}
.w{display:inline-block;position:relative}
.w b{display:inline-block;position:relative;font-weight:inherit}
.k b{color:#17140f;padding:0 4px}
.mk{position:absolute;left:-8px;right:-8px;top:14%;bottom:8%;background:#D69F32;transform-origin:left center;transform:scaleX(0)}
.k:not(.kend) .mk{right:-.34em}
.dark .k:not(:has(.mk)) b,.light .k:not(:has(.mk)) b{color:#D69F32}
.num{font-family:Head;font-weight:800;font-size:400px;line-height:1.1;color:#D69F32;text-shadow:0 24px 60px rgba(0,0,0,.5)}
.s-title .big{font-size:100px}
.s-ninetynine .big{font-size:84px}
.dots{position:relative;display:grid;grid-template-columns:repeat(10,44px);gap:18px;margin-bottom:56px}
.d{width:44px;height:44px;border-radius:50%;background:#2b261e;position:relative}
.d.one{z-index:2}
.ring{position:absolute;left:${4 * 62 - 40}px;top:${4 * 62 - 40}px;width:124px;height:124px;border-radius:50%;border:6px solid #D69F32;opacity:0}
.lens{width:700px;height:700px;border-radius:50%;overflow:hidden;border:8px solid #D69F32;margin-bottom:56px;box-shadow:0 30px 80px rgba(0,0,0,.6);flex:none}
#white{filter:drop-shadow(0 0 7px #fff)}
.s-sahaba .big{font-size:88px}
#logo{width:800px;margin-bottom:130px}
.handle{display:flex;align-items:center;gap:24px;font:500 42px Body;margin:20px 0}
.vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,transparent 66%,rgba(20,14,4,.13))}
.chrome{position:absolute;inset:0;pointer-events:none;opacity:0;visibility:hidden}
.corner{position:absolute;top:40px;right:30px;width:200px}
.foot{position:absolute;bottom:50px;display:flex;align-items:center;gap:12px;font:700 30px Body}
.foot.l{left:30px}.foot.r{right:30px}
.c-light{color:#17140f}.c-dark{color:#fbf7ee}
.grain{position:absolute;inset:-100px;pointer-events:none;opacity:.09;mix-blend-mode:overlay;background:url(assets/grain.png)}
.leak{position:absolute;inset:0;pointer-events:none;opacity:0;mix-blend-mode:screen;background:radial-gradient(circle at 90% 10%,#ffe3a1,rgba(230,140,40,.55) 30%,transparent 65%)}
</style></head>
<body>
<div id="main" data-composition-id="main" data-start="0" data-duration="${total}" data-width="${W}" data-height="${H}">
${html}<div class="leak"></div><div class="vig"></div><div class="grain"></div>${chromeHtml}
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
${tl.join("\n")}
${["qiyamah", "command", "sahaba", "end"].map((id) => {
  const at = id === "end" ? endStart : null;
  return `{const at=${at ?? `"${id}"`};const when=typeof at==="number"?at:tl.getTweensOf("#s-"+at)[0].startTime();tl.fromTo(".leak",{opacity:0},{opacity:.7,duration:.35,yoyo:true,repeat:1,ease:"sine.inOut",immediateRender:false},Math.max(0,when-.2));}`;
}).join("\n")}
for (let f = 0; f < ${total} * 10; f++) tl.set(".grain", { x: (f * 37) % 90, y: (f * 53) % 90 }, f / 10);
tl.set({}, {}, ${total});
window.__timelines["main"] = tl;
</script>
</body></html>
`);
fs.writeFileSync("cues.json", JSON.stringify({ total, cues }, null, 1));
console.log("duration", total, "cues", cues.length);
