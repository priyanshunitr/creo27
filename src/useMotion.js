import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
export function useMotion(){
 useLayoutEffect(()=>{
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.utils.toArray('.reveal').forEach(el=>gsap.fromTo(el,{y:25,opacity:.15},{y:0,opacity:1,duration:.75,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',toggleActions:'play none none reverse'}}));
  });
  const navigate=e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const target=document.querySelector(a.getAttribute('href'));if(!target)return;e.preventDefault();history.replaceState(null,'',a.getAttribute('href'));const mobile=innerWidth<=760;const offset=24;gsap.to(window,{scrollTo:{y:target.id==='top'?0:target,offsetY:target.id==='top'?0:offset,autoKill:true},duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:1,ease:'power2.inOut'});};
  document.addEventListener('click',navigate);return()=>{document.removeEventListener('click',navigate);mm.revert();};
 },[]);
}
