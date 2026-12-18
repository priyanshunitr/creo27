import { useRef, useState } from 'react';
import { CraneScene } from './CraneScene';
import { useMotion } from './useMotion';
import { ArrowDown, ArrowUpRight, Plus, X, Check } from '@phosphor-icons/react';
import '@fontsource/anton';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';

const questions = [
 ['What is Creo?', 'Creo is an origami-inspired designathon hosted by Design Tab. Participants explore ideas, work within constraints, and turn their sketches into finished designs.'],
 ['Do I need to know origami?', 'No. Origami is our creative starting point, not an entry requirement. Bring your curiosity and willingness to try something new.'],
 ['Can I participate as a beginner?', 'Absolutely. This experience is designed around exploration and learning. Designers, makers, and curious beginners are welcome.'],
 ['When and where is it happening?', 'The date, venue, and final schedule are to be announced. Registration details will be shared when they are confirmed.'],
 ['How do I register?', 'Registration is not open yet. The interest form on this preview demonstrates the sign-up experience; it does not send or save your details.'],
];

export function App() {
 const [menu, setMenu] = useState(false);
 const [submitted, setSubmitted] = useState(false);
 const dialog = useRef(null);
 const hero = useRef(null);
 const openRegister = () => { setSubmitted(false); setMenu(false); dialog.current.showModal(); };
 useMotion(hero);
 return <>
  <a className="skip-link" href="#challenge">Skip to content</a>
    <header>
     <a className="brand" href="#top" aria-label="Creo home">CREO</a><span className="tagline"><small>Hosted by</small>Design Tab</span>
     <nav aria-label="Main navigation" className={menu?'nav open':'nav'}>
      <a href="#challenge" onClick={()=>setMenu(false)}>CHALLENGE</a><a href="#schedule" onClick={()=>setMenu(false)}>SCHEDULE</a><a href="#faq" onClick={()=>setMenu(false)}>FAQ</a>
      <button className="button red" onClick={openRegister}>REGISTER</button>
     </nav>
     <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={menu?'Close navigation':'Open navigation'}>{menu?<X size={25}/>:<span>MENU</span>}</button>
    </header>
  <main>
   <section className="hero dark-paper" ref={hero} id="top">

    <div className="hero-stage">
     <p className="vertical-label">AN ORIGAMI-INSPIRED DESIGNATHON</p>
     <h1><span className="ideas">IDEAS TAKE</span><span className="shape">SHAPE.</span></h1>

     <div className="hero-flight-anchor" data-flight="hero"/>
     <div className="hero-copy"><p>Start with a blank sheet.<br/>Leave with a bold idea.</p><button className="button ivory" onClick={openRegister}>REGISTER INTEREST <ArrowUpRight size={21}/></button></div>
     <a className="scroll-cue" href="#challenge">KEEP SCROLLING <ArrowDown size={25} weight="light"/></a>
    </div>
   </section>
   <section id="challenge" className="challenge paper">
    <div className="manifesto"><h2 className="reveal">EVERY FOLD IS A POSSIBILITY.</h2></div>
    <div className="intro-grid"><div className="intro-art"><p className="eyebrow">01 / THE CHALLENGE</p><div className="intro-flight-anchor" data-flight="intro"/></div><div className="reveal"><h3>ONE SIMPLE START.<br/>INFINITE DIRECTIONS.</h3><p className="body-copy">A sheet of paper becomes something extraordinary when you see it differently. So does an idea.</p><p className="body-copy">Creo brings that spirit to design. Question the obvious. Work within constraints. Make unexpected connections—and give your ideas a form of their own.</p><a className="text-link" href="#schedule">EXPLORE CREO <ArrowDown size={20}/></a></div></div>
    <div className="flight-interlude" data-flight="principles" aria-hidden="true"/>
    <div className="principles reveal"><div><span>01</span><h4>THINK BEYOND <br/>THE FLAT.</h4><p>Look at a familiar problem from an unfamiliar angle.</p></div><div><span>02</span><h4>MAKE ROOM <br/>FOR THE UNEXPECTED.</h4><p>Experiment, collaborate, and let the process surprise you.</p></div><div><span>03</span><h4>MAKE EVERY <br/>FOLD COUNT.</h4><p>Turn your exploration into something purposeful.</p></div></div>
   </section>
   <section className="schedule dark-paper" id="schedule"><div className="section-top"><p className="eyebrow">02 / THE EXPERIENCE</p><span className="small-label">DATE & VENUE TO BE ANNOUNCED</span></div><div className="schedule-heading"><h2 className="reveal">FROM A SPARK.<br/><span>TO SOMETHING REAL.</span></h2><div className="schedule-art" data-flight="schedule"/></div><div className="schedule-list">{[['01','IMAGINE','Find your starting point.','Meet the challenge, explore possibilities, and choose the question you want to answer.'],['02','EXPERIMENT','Follow the unexpected.','Sketch, test, collaborate, and reshape your idea. The best direction may be the one you did not plan.'],['03','REVEAL','Let your idea take shape.','Refine your design, tell its story, and share what you have made.']].map(([n,title,sub,copy])=><article className="schedule-row reveal" key={n}><span className="stage-number">{n}</span><h3>{title}</h3><div><h4>{sub}</h4><p>{copy}</p></div><ArrowUpRight size={36} weight="thin"/></article>)}</div><div className="flight-interlude" data-flight="experience" aria-hidden="true"/><p className="schedule-note">A preview of the journey. Detailed timings will be announced with the event.</p></section>
   <section className="faq paper" id="faq"><div><p className="eyebrow">03 / BEFORE YOU FOLD</p><h2 className="reveal">A FEW <br/>LOOSE ENDS.</h2><p>Curiosity is a good place to start.</p><div className="faq-flight-anchor" data-flight="faq"/></div><div className="questions">{questions.map(([q,a])=><details key={q}><summary>{q}<Plus size={25} weight="light"/></summary><p>{a}</p></details>)}</div></section>
   <section className="closing"><div className="closing-flight-anchor" data-flight="closing"/><p className="eyebrow">THE NEXT GREAT IDEA COULD BE YOURS.</p><h2 className="reveal">MAKE YOUR<br/>FIRST FOLD.</h2><button className="button ivory" onClick={openRegister}>REGISTER INTEREST <ArrowUpRight size={22}/></button><p className="closing-note">Something new is taking shape.</p></section>
   <footer className="dark-paper"><a className="brand" href="#top">CREO</a><p>Hosted by Design Tab</p><a href="#top" className="text-link">BACK TO TOP <ArrowUpRight size={20}/></a></footer>
  </main>
  <CraneScene/>
  <dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close();}} className="registration paper" aria-labelledby="form-title"><button className="close-dialog" onClick={()=>dialog.current.close()} aria-label="Close registration"><X size={27}/></button>{submitted?<div className="success"><Check size={44}/><p className="eyebrow">PREVIEW COMPLETE</p><h2 id="form-title">THAT'S THE<br/>FIRST FOLD.</h2><p>You’ve tried the interest form. No details were saved or sent. Official registration is coming soon.</p><button className="button red" onClick={()=>dialog.current.close()}>BACK TO EXPLORING</button></div>:<><p className="eyebrow">MAKE YOUR FIRST FOLD</p><h2 id="form-title">STAY IN<br/>THE FOLD.</h2><p>Try the interest form. This is a demo; your details won’t be saved or sent.</p><form onSubmit={e=>{e.preventDefault();setSubmitted(true);}}><label>Your name<input name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={100}/></label><label>Email address<input type="email" name="email" autoComplete="email" placeholder="alex@example.com" required/></label><label>What brings you here?<select name="interest" defaultValue=""><option value="" disabled>Select your interest</option><option>I'm a designer</option><option>I'm a student</option><option>I'm curious to try</option><option>I'd like to collaborate</option></select></label><button className="button red" type="submit">TRY INTEREST FORM <ArrowUpRight size={20}/></button></form></>}</dialog>
 </>;
}
