import React, { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Compass, Download, Github, GraduationCap, Linkedin, Menu, MousePointer2, Orbit, RotateCcw, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectArt, RockyArt } from './Artwork';
import { projects, experience, achievements, skillGroups } from './content';
import './style.css';

const SpaceScene=lazy(()=>import('./SpaceScene'));
const RockyScene=lazy(()=>import('./RockyScene'));
gsap.registerPlugin(ScrollTrigger);
const navItems=[['overview','Overview'],['projects','Projects'],['about','About'],['experience','Experience'],['skills','Skills']];

function Mark() {
  return <svg viewBox="0 0 42 42" aria-hidden="true"><rect x="1" y="1" width="40" height="40" rx="11" fill="#171f2a" stroke="#69543e"/><path d="M10 11v20m0-10h11m0-10v20m8-20h5v14c0 5-3 7-7 7-3 0-5-1-6-3" fill="none" stroke="#ffb55d" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function Stars() {
  const points=Array.from({length:155},(_,i)=>{
    const a=(Math.sin(i*127.1+31.7)*43758.5453)%1;
    const b=(Math.sin(i*311.7+14.3)*24634.6345)%1;
    return {x:Math.abs(a)*1600,y:Math.abs(b)*800,r:i%19===0?1.7:i%5===0?1.1:.65,o:.18+(i%7)*.085};
  });
  return <svg className="stars" viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{points.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i%9===0?'#ffd29a':'#d5e6ff'} opacity={p.o}/>)}</svg>;
}
function OrbitLines() {
  return <svg className="orbit-lines" viewBox="0 0 700 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <linearGradient id="trajectory"><stop stopColor="#e26c45" stopOpacity="0"/><stop offset=".45" stopColor="#fb7952" stopOpacity=".85"/><stop offset="1" stopColor="#fbad60" stopOpacity=".25"/></linearGradient>
      <filter id="trajectory-glow" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <g fill="none" stroke="#8195aa" strokeWidth="1">
      <ellipse cx="357" cy="274" rx="266" ry="164" transform="rotate(-24 357 274)" opacity=".17"/>
      <ellipse cx="357" cy="274" rx="304" ry="191" transform="rotate(-24 357 274)" opacity=".11" strokeDasharray="3 7"/>
      <path d="M357 49v21m0 408v16M46 274h21m565 0h20" opacity=".3"/>
    </g>
    <path d="M18 435C159 468 291 393 398 299S586 98 695 74" fill="none" stroke="url(#trajectory)" strokeWidth="7" opacity=".55" filter="url(#trajectory-glow)"/>
    <path d="M18 435C159 468 291 393 398 299S586 98 695 74" fill="none" stroke="url(#trajectory)" strokeWidth="1.8"/>
    <path d="M18 439C159 472 291 397 398 303S586 102 695 78" fill="none" stroke="url(#trajectory)" strokeWidth=".7" opacity=".5"/>
    <g fill="#ffae67"><circle cx="125" cy="432" r="2.5"/><circle cx="574" cy="143" r="2"/></g>
  </svg>;
}
function Header({active}) {
  const [menu,setMenu]=useState(false);
  return <header className="site-header">
    <div className="header-inner wrap">
      <a className="brand" href="#overview" onClick={()=>setMenu(false)}><Mark/><span>Harshit Jaiswar<small>PORTFOLIO</small></span></a>
      <nav className={menu?'navigation open':'navigation'} aria-label="Main navigation">
        {navItems.map(([id,label])=><a key={id} href={'#'+id} className={active===id?'active':''} onClick={()=>setMenu(false)}>{label}</a>)}
        <a className="mobile-contact" href="#contact" onClick={()=>setMenu(false)}>Contact</a>
      </nav>
      <a href="#contact" className="header-contact">Get in touch <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X size={22}/>:<Menu size={22}/>}</button>
    </div>
  </header>;
}
function Hero({reduced}) {
  return <section className="hero" id="overview">
    <div className="hero-atmosphere"><Stars/></div>
    <div className="hero-main wrap">
      <div className="hero-copy">
        <div className="eyebrow hero-reveal"><span className="signal-dot"/> MISSION PORTFOLIO <span className="eyebrow-line"/> 2026</div>
        <h1 className="hero-reveal">Harshit<br/>Jaiswar<span className="title-dot">.</span></h1>
        <div className="hero-role hero-reveal">AI &amp; Data Science <span> / </span> Developer</div>
        <p className="hero-description hero-reveal">Third-year B.Tech student at VESIT, Mumbai. I build intelligent applications and immersive digital experiences.</p>
        <div className="hero-actions hero-reveal">
          <a className="button primary" href="#projects">Explore projects <ArrowDownRight size={19}/></a>
          <a className="button secondary" href="/Harshit-Jaiswar-Resume.pdf" download>Résumé <Download size={17}/></a>
        </div>
      </div>
      <div className="hero-stage">
        <div className="stage-top"><span><i/> OBJECT VIEW</span><span>HMV–01</span></div>
        <OrbitLines/>
        <Suspense fallback={null}><SpaceScene reduced={reduced}/></Suspense>
        <div className="stage-bottom"><span><MousePointer2 size={14}/> Drag to rotate</span><span className="stage-cross">✳</span></div>
      </div>
    </div>
    <div className="hero-stats wrap">
      <a href="#projects" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={17}/></span><span>Scroll to explore</span></a>
      <div className="stat"><span>ACADEMIC CGPA</span><strong>9.69 <small>/ 10</small></strong></div>
      <div className="stat"><span>WORKSHOP REACH</span><strong>125+ <small>live</small></strong></div>
      <div className="stat location"><span>BASE LOCATION</span><strong>Mumbai, IN</strong></div>
    </div>
  </section>;
}
function SectionTitle({index,label,title,desc}) {
  return <div className="section-heading" data-reveal>
    <div className="section-kicker"><span>{index}</span><i/> {label}</div>
    <h2>{title}</h2>{desc&&<p>{desc}</p>}
  </div>;
}
function ProjectDialog({project,onClose}) {
  const ref=useRef(null);
  useEffect(()=>{
    const dialog=ref.current;
    if(project && !dialog.open) dialog.showModal();
    if(!project && dialog.open) dialog.close();
  },[project]);
  return <dialog ref={ref} className="project-dialog" onClose={onClose} onClick={e=>{if(e.target===ref.current)ref.current.close();}}>
    {project&&<div className="dialog-content">
      <button className="close-dialog" aria-label="Close project details" onClick={()=>ref.current.close()}><X size={20}/></button>
      <ProjectArt type={project.id}/>
      <div className="dialog-body">
        <div className="section-kicker"><span>{project.number}</span><i/> PROJECT DETAILS</div>
        <h2>{project.name}</h2><p>{project.detail}</p>
        <div className="tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
        {project.link&&<a className="button primary" href={project.link} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={17}/></a>}
      </div>
    </div>}
  </dialog>;
}
function Projects() {
  const [selected,setSelected]=useState(null);
  return <section id="projects" className="content-section projects-section">
    <div className="wrap">
      <SectionTitle index="01" label="PROJECT ARCHIVE" title="Selected projects" desc="A closer look at the systems and applications I’ve built."/>
      <div className="project-grid">
        {projects.map(p=><motion.article key={p.id} className="project-card" whileHover={{y:-4}} transition={{duration:.2}}>
          <div className="art-wrap"><ProjectArt type={p.id}/><span className="project-index">/{p.number}</span></div>
          <div className="card-body">
            <div className="card-meta"><span>{p.kind}</span><span>{p.date}</span></div>
            <h3>{p.name}</h3><p>{p.summary}</p>
            <div className="tags">{p.stack.slice(0,3).map(s=><span key={s}>{s}</span>)}{p.stack.length>3&&<span>+{p.stack.length-3}</span>}</div>
            <button className="card-link" onClick={()=>setSelected(p)}>View project <ArrowUpRight size={17}/></button>
          </div>
        </motion.article>)}
      </div>
    </div>
    <ProjectDialog project={selected} onClose={()=>setSelected(null)}/>
  </section>;
}
function About() {
  return <section id="about" className="content-section about-section">
    <div className="wrap about-grid">
      <div>
        <SectionTitle index="02" label="CREW PROFILE" title="About me"/>
        <p className="about-lead">I’m Harshit Mangru Jaiswar, an AI &amp; Data Science student who enjoys turning ideas into working products.</p>
        <p className="body-copy">My work spans machine learning, full-stack development and interactive web experiences. I’ve built mobile and web applications, contributed to open source and taught 3D web development to fellow students.</p>
        <div className="social-links">
          <a href="https://github.com/codewithharshit17" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
          <a href="https://www.linkedin.com/in/harshit-m-jaiswar/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a>
        </div>
      </div>
      <div className="education-panel" data-reveal>
        <div className="panel-label"><GraduationCap size={20}/> EDUCATION RECORD</div>
        <h3>VESIT, Mumbai</h3><p>Vivekanand Education Society’s Institute of Technology</p>
        <div className="edu-line"><span>B.Tech · AI &amp; Data Science</span><span>Aug 2024 – Present</span></div>
        <div className="edu-score"><strong>9.69</strong><span>/ 10 CGPA<br/>Top 5% of cohort</span></div>
        <div className="edu-secondary"><strong>KJ Somaiya Junior College</strong><span>HSC · 88.5% · 2024</span></div>
      </div>
    </div>
  </section>;
}
function Experience() {
  return <section id="experience" className="content-section experience-section">
    <div className="wrap">
      <SectionTitle index="03" label="MISSION LOG" title="Experience & achievements" desc="Highlights from my college journey and professional work."/>
      <div className="experience-grid">
        <div className="timeline">
          {experience.map(e=><article className="timeline-item" key={e.title} data-reveal>
            <span className="timeline-dot"/><div className="timeline-date">{e.date}</div>
            <h3>{e.title}</h3><div className="org">{e.org}</div><p>{e.text}</p>
          </article>)}
        </div>
        <aside className="achievement-panel" data-reveal>
          <div className="panel-label"><Compass size={19}/> ACHIEVEMENTS</div>
          {achievements.map(a=><div className="achievement" key={a}><Check size={15}/><span>{a}</span></div>)}
        </aside>
      </div>
    </div>
  </section>;
}
function Skills() {
  const [group,setGroup]=useState(0);
  const [selected,setSelected]=useState(0);
  const items=skillGroups[group].items;
  const desktop=items.map((_,i)=>({x:9+(i%5)*20,y:25+Math.floor(i/5)*48}));
  const mobile=items.map((_,i)=>({x:12+(i%4)*25,y:15+Math.floor(i/4)*34}));
  const evidence={
    Flutter:['MapMyTree'],Dart:['MapMyTree'],Firebase:['MapMyTree'],PostgreSQL:['MapMyTree','J.A.R.V.I.S.'],
    'Next.js':['J.A.R.V.I.S.','PMS'],FastAPI:['J.A.R.V.I.S.'],'GPT-4o':['J.A.R.V.I.S.'],'Mistral 7B':['J.A.R.V.I.S.'],
    TypeScript:['PMS'],Supabase:['PMS'],'GSAP':['Design in Motion'],'Framer Motion':['Design in Motion']
  };
  const lines=(points,cls)=><svg className={'constellation-lines '+cls} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    {points.slice(1).map((p,i)=><line key={i} x1={points[i].x} y1={points[i].y} x2={p.x} y2={p.y} vectorEffect="non-scaling-stroke"/>)}
    {points.slice(5).map((p,i)=><line key={i} x1={points[i].x} y1={points[i].y} x2={p.x} y2={p.y} vectorEffect="non-scaling-stroke"/>)}
  </svg>;
  return <section id="skills" className="content-section skills-section">
    <div className="wrap">
      <SectionTitle index="04" label="SYSTEM CAPABILITIES" title="Skills constellation" desc="Explore the technologies behind my projects."/>
      <div className="skills-panel" data-reveal>
        <div className="skill-tabs" aria-label="Skill categories">
          {skillGroups.map((g,i)=><button key={g.name} className={group===i?'selected':''} aria-pressed={group===i} onClick={()=>{setGroup(i);setSelected(0);}}>{g.name}</button>)}
        </div>
        <motion.div key={group} className="constellation" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.25}}>
          {lines(desktop,'desktop-lines')}{lines(mobile,'mobile-lines')}
          {items.map((s,i)=><button key={s} className={'skill-star '+(selected===i?'chosen':'')} aria-pressed={selected===i}
            style={{'--x':desktop[i].x+'%','--y':desktop[i].y+'%','--mx':mobile[i].x+'%','--my':mobile[i].y+'%'}}
            onClick={()=>setSelected(i)}><i/><span>{s}</span></button>)}
        </motion.div>
        <div className="skill-detail" aria-live="polite"><strong>{items[selected]}</strong><span>{evidence[items[selected]]?'Used in '+evidence[items[selected]].join(' · '):'Part of my '+skillGroups[group].name+' toolkit'}</span></div>
      </div>
    </div>
  </section>;
}
function Contact() {
  return <footer id="contact" className="contact-section">
    <div className="wrap">
      <div className="contact-main">
        <div><div className="section-kicker"><span>05</span><i/> CONTACT TRANSMISSION</div><h2>Let’s connect<span className="title-dot">.</span></h2><p>Have a project, opportunity or idea? Send me a message.</p></div>
        <a className="button primary" href="mailto:artharshitj@gmail.com">Email me <ArrowUpRight size={18}/></a>
      </div>
      <div className="footer-bottom"><a className="brand" href="#overview"><Mark/><span>Harshit Jaiswar<small>PORTFOLIO</small></span></a>
        <div><a href="https://github.com/codewithharshit17" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/harshit-m-jaiswar/" target="_blank" rel="noreferrer">LinkedIn</a><a href="#overview">Back to top ↑</a></div>
      </div>
    </div>
  </footer>;
}
const rockyTips=[
  'Welcome aboard! I’m Rocky, your little mission companion.',
  'The project archive holds three of Harshit’s builds. Take a look!',
  'Explore the crew profile to learn more about Harshit’s studies.',
  'The skills constellation lets you switch between technology groups.'
];
function Rocky({reduced}) {
  const [open,setOpen]=useState(false);
  const [visible,setVisible]=useState(true);
  const [tip,setTip]=useState(0);
  const [pets,setPets]=useState(0);
  const go=(id)=>{document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setOpen(false);};
  if(!visible) return <button className="restore-rocky" onClick={()=>{setVisible(true);setOpen(true);}}><RotateCcw size={15}/> Show Rocky</button>;
  return <div className="rocky-widget">
    <AnimatePresence>{open&&<motion.div className="rocky-panel" initial={{opacity:0,y:10,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:8,scale:.96}} transition={{duration:.2}}>
      <div className="rocky-panel-head"><span><Orbit size={16}/> ROCKY COMPANION</span><button aria-label="Close Rocky panel" onClick={()=>setOpen(false)}><X size={17}/></button></div>
      <div className="rocky-stage"><Suspense fallback={null}><RockyScene petCount={pets} reduced={reduced}/></Suspense></div>
      <p>{rockyTips[tip]}</p>
      <div className="rocky-options"><button onClick={()=>{setPets(p=>p+1);setTip(0);}}>Pet Rocky ✦</button><button onClick={()=>go('projects')}>Projects <ArrowRight size={14}/></button><button onClick={()=>go('about')}>About <ArrowRight size={14}/></button></div>
      <div className="rocky-controls"><button onClick={()=>setTip((tip+1)%rockyTips.length)}>Next message</button><button onClick={()=>{setOpen(false);setVisible(false);}}>Hide Rocky</button></div>
    </motion.div>}</AnimatePresence>
    <button className="rocky-button" onClick={()=>setOpen(!open)} aria-label={open?'Close Rocky companion':'Meet Rocky, your portfolio companion'} aria-expanded={open}>
      <span className="rocky-label"><i/> Rocky <ChevronDown size={13}/></span>
      <span className="rocky-avatar"><RockyArt/></span>
    </button>
  </div>;
}
function App() {
  const [active,setActive]=useState('overview');
  const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const root=useRef(null);
  useEffect(()=>{
    const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setReduced(mq.matches);mq.addEventListener('change',update);
    const scroll=()=>{
      const y=window.scrollY+130;
      let current='overview';
      for(const [id] of navItems){const el=document.getElementById(id);if(el&&el.offsetTop<=y)current=id;}
      setActive(current);
    };
    window.addEventListener('scroll',scroll,{passive:true});scroll();
    return ()=>{mq.removeEventListener('change',update);window.removeEventListener('scroll',scroll);};
  },[]);
  useLayoutEffect(()=>{
    if(reduced)return;
    const ctx=gsap.context(()=>{
      gsap.from('.hero-reveal',{opacity:0,y:14,duration:.65,stagger:.085,ease:'power2.out',clearProps:'all'});
      gsap.utils.toArray('[data-reveal]').forEach(el=>{
        gsap.from(el,{opacity:0,y:18,duration:.55,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true},clearProps:'all'});
      });
    },root);
    return ()=>ctx.revert();
  },[reduced]);
  return <MotionConfig reducedMotion="user"><div ref={root}>
    <Header active={active}/><main><Hero reduced={reduced}/><Projects/><About/><Experience/><Skills/></main><Contact/><Rocky reduced={reduced}/>
  </div></MotionConfig>;
}
createRoot(document.getElementById('root')).render(<App/>);
