"use client";
import {useRef,type PointerEvent} from "react";
export default function HeroSculpture(){
 const root=useRef<HTMLDivElement>(null);
 function move(event:PointerEvent<HTMLDivElement>){
  if(event.pointerType!=="mouse"||!root.current)return;
  const rect=root.current.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width-.5;const y=(event.clientY-rect.top)/rect.height-.5;
  const scene=root.current.querySelector<HTMLElement>(".art-scene");
  scene?.style.setProperty("--tilt-x",String(x*8)+"deg");scene?.style.setProperty("--tilt-y",String(-y*6)+"deg");
 }
 function reset(){const scene=root.current?.querySelector<HTMLElement>(".art-scene");scene?.style.setProperty("--tilt-x","0deg");scene?.style.setProperty("--tilt-y","0deg");}
 return <div ref={root} className="hero-art" onPointerMove={move} onPointerLeave={reset} aria-label="Abstract three-dimensional representation of connected digital systems">
 <div className="art-scene" aria-hidden="true"><div className="art-halo"/><div className="art-halo halo-two"/><div className="art-ring"/><div className="art-ring ring-two"/><div className="art-block"/><div className="art-core"/><span className="art-node node-a"/><span className="art-node node-b"/><span className="art-node node-c"/><span className="art-node node-d"/></div>
 <div className="art-label label-a"><small>Intelligence</small><strong>AI, applied with purpose</strong></div><div className="art-label label-b"><small>Connected systems</small><strong>Workflows that move</strong></div><div className="art-label label-c"><small>Engineering</small><strong>Built to evolve</strong></div>
 <div className="art-caption"><span>WhiteSea Labs / 001</span><span>Move with intention</span></div>
 </div>;
}
