import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OrigamiCrane } from './OrigamiCrane';

gsap.registerPlugin(ScrollTrigger);
const clamp = gsap.utils.clamp(0,1);
const smooth = t => t*t*(3-2*t);

// Front view of the same creases. Shared points stay welded as the bird turns.
const frontView = {
 '650 500':[690,490], '1040 20':[1550,245], '945 440':[1170,555],
 '845 565':[805,595], '805 465':[1050,465], '920 600':[720,620],
 '1240 270':[800,140], '1560 360':[800,340], '1305 325':[873,215],
 '1110 590':[890,620], '1100 540':[950,550], '520 565':[630,550],
 '845 435':[800,435], '900 650':[820,690], '400 955':[800,900],
 '550 710':[722,650], '845 540':[800,540], '50 345':[50,245], '385 565':[430,555]
};

function articulate(svg){
 const paths=[...svg.querySelectorAll('path')].map(path=>{
  const d=path.getAttribute('d');
  const points=d.split(/(\d+ \d+)/g).map(token=>{
   if(!frontView[token])return token;
   const [x,y]=token.split(' ').map(Number);
   const [u,v]=frontView[token];
   const near=path.parentNode.classList.contains('vector-wing-front');
   const far=path.parentNode.classList.contains('vector-wing-back');
   const reach=near?(845-x)/795:far?(500-y)/480:0;
   // The near wing becomes the far wing as the view passes through head-on.
   const opposite={
    '50 345':[1040,20],'385 565':[945,440],'845 540':[650,500],'550 710':[845,565],
    '1040 20':[50,345],'945 440':[385,565],'650 500':[845,540],'845 565':[550,710],'805 465':[660,540]
   };
   const [rx,ry]=(near||far)&&opposite[token]||[x,y];
   return {x,y,u,v,rx,ry,reach,far};
  });
  return {path,d,points};
 });
 const lights=[...svg.querySelectorAll('linearGradient')];
 return {
  draw(heading,beat){
   const profile=Math.abs(heading);
   const depth=1-profile;
   const nearLift=105*Math.sin(beat),farLift=92*Math.sin(beat-.34);
   for(const {path,points} of paths){
    path.setAttribute('d',points.map(p=>{
     if(typeof p==='string')return p;
     const x=800+((heading<0?p.rx:p.x)-800)*heading+(p.u-800)*depth;
     const y=(heading<0?p.ry:p.y)*profile+p.v*depth-p.reach*(p.far?farLift:nearLift);
     return x.toFixed(1)+' '+y.toFixed(1);
    }).join(''));
   }
   lights.forEach(g=>g.setAttribute('gradientTransform','rotate('+(45-42*heading+12*Math.sin(beat))+' .5 .5)'));
  },
  reset(){
   paths.forEach(({path,d})=>path.setAttribute('d',d));
   lights.forEach(g=>g.removeAttribute('gradientTransform'));
  }
 };
}

export function CraneScene(){
 const mount=useRef(null);
 useLayoutEffect(()=>{
  const host=mount.current;
  const rig=host.querySelector('.journey-rig');
  const bird=articulate(host.querySelector('svg'));
  const sections=[...document.querySelectorAll('main > section')];
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   let width,height,end,turns;
   const facing={sign:1};
   let last=scrollY,reverse;
   function measure(){
    width=document.documentElement.clientWidth;
    height=innerHeight;
    end=ScrollTrigger.maxScroll(window);
    const lines=sections.slice(1).map(el=>el.getBoundingClientRect().top+scrollY-height/2);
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
    const look=heading*facing.sign;
    const beat=s/104;
    gsap.set(host,{x:width*x,y:height/2+y});
    gsap.set(rig,{rotationZ:bank*14+look*5,rotationX:12*Math.cos(beat*.48),rotationY:bank*16+look*6});
    bird.draw(look,beat);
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
