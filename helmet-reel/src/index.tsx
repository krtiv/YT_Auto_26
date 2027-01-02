import React, {useEffect, useState} from "react";
import { AbsoluteFill, Composition, continueRender, delayRender, registerRoot, staticFile } from "remotion";
import { Reel, TOTAL } from "./Reel";
import { Frame } from "./Frame";
import { Frame as Wide } from "./wide/Frame";
import { Thumb } from "./wide/Thumb";
import { WideReel, WIDE_TOTAL } from "./wide/Reel";

const faces = ["bengali","latin"].flatMap(s => ["500","700"].map(w =>
  new FontFace("Hind", `url(${staticFile(`hind-siliguri-${s}-${w}-normal.woff2`)})`, {weight: w,
    unicodeRange: s === "latin" ? "U+0000-00FF" : "U+0951-0952,U+0964-0965,U+0980-09FE,U+200C-200D,U+25CC,U+2713"})));

/** storyboard frame: the settled look of one scene */
const useFonts = () => {
  const [h] = useState(() => delayRender());
  useEffect(() => { Promise.all(faces.map(f => f.load())).then(fs => { fs.forEach(f => document.fonts.add(f)); continueRender(h); }); }, [h]);
};
const Board: React.FC<{id:string}> = ({id}) => {
  useFonts();
  return <Frame id={id} t={99}/>;
};

const WideBoard: React.FC<{id:string}> = ({id}) => { useFonts(); return <Wide id={id}/>; };
const WideVideo: React.FC = () => { useFonts(); return <WideReel/>; };
const Thumbnail: React.FC = () => { useFonts(); return <Thumb/>; };
const Video: React.FC = () => { useFonts(); return <Reel/>; };

registerRoot(() => <>
  <Composition id="Board" component={Board} width={1080} height={1920} fps={30} durationInFrames={1} defaultProps={{id:"night"}}/>
  <Composition id="WideBoard" component={WideBoard} width={1920} height={1080} fps={30} durationInFrames={1} defaultProps={{id:"salam"}}/>
  <Composition id="Wide" component={WideVideo} width={1920} height={1080} fps={30} durationInFrames={WIDE_TOTAL}/>
  <Composition id="Thumb" component={Thumbnail} width={1920} height={1080} fps={30} durationInFrames={1}/>
  <Composition id="Reel" component={Video} width={1080} height={1920} fps={30} durationInFrames={TOTAL}/>
</>);
