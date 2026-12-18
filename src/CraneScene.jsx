import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OrigamiCrane, articulate } from './OrigamiCrane';

gsap.registerPlugin(ScrollTrigger);
const clamp = gsap.utils.clamp(0,1);
const smooth = t => t*t*(3-2*t);

export function CraneScene(){
 const mount=useRef(null);
 useLayoutEffect(()=>{
  const host=mount.current;
  const rig=host.querySelector('.journey-rig');
  const bird=articulate(host.querySelector('svg'));
  const sections=[...document.querySelectorAll('main > section')];
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   let width,height,end,turns,opening;
   const facing={sign:1};
   let last=scrollY,reverse;
   function measure(){
    width=document.documentElement.clientWidth;
    height=innerHeight;
    end=ScrollTrigger.maxScroll(window);
    const lines=sections.slice(1).map(el=>el.getBoundingClientRect().top+scrollY-height/2);
    const stage=host.parentNode.querySelector('.hero-stage').getBoundingClientRect();
    opening={
     y:stage.top+scrollY+stage.height*(width<=760 ? .404 : .45),
     scale:Math.min(width*(width<=760?1.01:.93),stage.height*1.52,1530)/host.offsetWidth
    };
    const room=height/2-host.offsetWidth*.33-10;
    turns=lines.map((line,i)=>({
     line,r:Math.max(1,Math.min(room,height*.21,(line-(lines[i-1]??0))*.45,((lines[i+1]??end)-line)*.48))
    }));
   }
   function paint(){
    const s=scrollY;
    let x,y,heading,bank;
    // Join broad side arcs to diagonal crossings at each change of background.
    for(let i=0;i<=turns.length;i++){
     const turn=turns[i],prev=turns[i-1],dir=i%2?-1:1;
     const a=prev?prev.line+prev.r:0,b=turn?turn.line-turn.r:end;
     if(s<=b||!turn){
      const t=clamp((s-a)/Math.max(1,b-a));
      const arc=prev&&turn?t:prev?t*.5:.5+t*.5;
      const bend=Math.sin(Math.PI*arc);
      x=.5-dir*(.207+.069*bend);
      const rise=prev?-prev.r:0,fall=turn?turn.r:0;
      y=rise+(fall-rise)*smooth(t);
      heading=prev&&turn?Math.tanh((t-.5)*6)/Math.tanh(3)*dir:prev?-dir:dir;
      bank=dir*bend;
      break;
     }
     if(s<=turn.line+turn.r){
      const t=(s-b)/(2*turn.r);
      x=.5+dir*.207*(2*(.22*t+.78*smooth(t))-1);
      y=turn.line-s;
      const edge=Math.min(t,1-t);
      if(edge<.12)y+=Math.sign(.5-t)*2*turn.r*edge*(1-edge/.12)**2;
      heading=dir;
      bank=-dir*.55*Math.sin(2*Math.PI*t);
      break;
     }
    }
    // Exit the poster through the right side, above the registration copy.
    const exit=turns[0].line+turns[0].r;
    const intro=1-smooth(clamp(s/(width<=760 ? exit*.64 : exit)));
    if(s<exit){
     const clearance=width<=760 ? .055*Math.sin(Math.PI*clamp(s/exit)) : 0;
     x=.707+clearance-(width<=760 ? .192 : .155)*intro;
     y=(opening.y-height/2)*intro-turns[0].r*(1-intro);
     heading=1;
     bank=(width<=760 ? 1.5 : 2.2)*intro;
    }
    const look=heading*(intro+(1-intro)*facing.sign);
    const beat=s/104;
    gsap.set(host,{x:width*x,y:height/2+y});
    gsap.set(rig,{scale:1+(opening.scale-1)*intro});
    bird.draw(look,beat,bank);
   }
   function update(){
    const delta=scrollY-last;
    if(Math.abs(delta)>=3||scrollY===0){
     last=scrollY;
     const sign=scrollY<=3?1:Math.sign(delta);
     if(sign!==reverse){
      reverse=sign;
      gsap.to(facing,{sign,duration:.42,ease:'sine.inOut',overwrite:true,onUpdate:paint});
     }
    }
    paint();
   }
   const refresh=()=>{measure();paint();};
   refresh();
   const trigger=ScrollTrigger.create({start:0,end:'max',onRefresh:refresh,onUpdate:update});
   const observer=new ResizeObserver(()=>ScrollTrigger.refresh());
   sections.forEach(el=>observer.observe(el));
   return()=>{observer.disconnect();trigger.kill();gsap.killTweensOf(facing);bird.reset();};
  });
  return()=>media.revert();
 },[]);
 return <div className="crane-journey" ref={mount} aria-hidden="true"><div className="journey-center"><div className="journey-rig"><OrigamiCrane/></div></div></div>;
}
