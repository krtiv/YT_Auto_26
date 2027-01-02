import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C } from "../theme";
import { Rider } from "../art";
import { Sky } from "./art";

/** YouTube thumbnail, designed on 1920x1080 */
export const Thumb: React.FC = () => (<AbsoluteFill style={{fontFamily:"Hind", color:C.text}}>
  <svg width="1920" height="1080"><Sky/><rect y="900" width="1920" height="180" fill={C.road}/>
    <path d="M1300 640 L120 420 L120 900Z" fill="url(#beamL)"/><Rider x={1470} y={910} s={1.75} flip/>
    <circle cx="1290" cy="608" r="330" fill="url(#glare)"/></svg>
  <div style={{position:"absolute", left:80, top:150, fontWeight:700, lineHeight:1.2, textShadow:"0 10px 30px #000, 0 0 8px #000"}}>
    <div style={{fontSize:250, color:C.red}}>হাই বিম?</div>
    <div style={{fontSize:210, color:C.green}}>লো বিম?</div>
    <div style={{fontSize:96, marginTop:20}}>জানা না থাকলে বিপদ!</div>
  </div>
  <Img src={staticFile("logo.svg")} style={{position:"absolute", right:60, top:46, width:360}}/>
</AbsoluteFill>);
