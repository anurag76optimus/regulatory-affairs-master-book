import React, {useEffect, useMemo, useRef, useState} from "react";
import {createRoot} from "react-dom/client";
import {AnimatePresence, motion} from "framer-motion";
import gsap from "gsap";
import {BookOpen, Search, Moon, Sun, ChevronDown, ArrowUp, Sparkles, Menu, X} from "lucide-react";
import {chapters} from "./chapters";
import "./style.css";

function App(){
  const [query,setQuery]=useState("");
  const [dark,setDark]=useState(false);
  const [active,setActive]=useState(0);
  const [opened,setOpened]=useState({});
  const [mobileNav,setMobileNav]=useState(false);
  const hero=useRef(null);
  const progress=useMemo(()=>Object.values(opened).filter(Boolean).length,[opened]);

  useEffect(()=>{
    gsap.fromTo(".hero-copy",{y:34,opacity:0},{y:0,opacity:1,duration:1,ease:"power3.out",delay:.12});
    gsap.fromTo(".hero-orb",{scale:.72,opacity:0},{scale:1,opacity:.45,duration:1.5,ease:"power2.out",stagger:.2});
    gsap.fromTo(".side-panel",{x:-24,opacity:0},{x:0,opacity:1,duration:.8,ease:"power3.out",delay:.35});
    gsap.fromTo(".intro-card",{y:28,opacity:0},{y:0,opacity:1,duration:.8,ease:"power3.out",delay:.4});
  },[]);

  const filtered=chapters.map((c,i)=>({c,i,topics:c[3].map((t,j)=>({t,j})).filter(({t})=>
    !query || (c[0]+" "+c[1]+" "+t[0]+" "+t[1]).toLowerCase().includes(query.toLowerCase())
  )})).filter(x=>!query || x.topics.length);
  const jump=(i)=>{setActive(i);setMobileNav(false);document.getElementById("chapter-"+(i+1))?.scrollIntoView({behavior:"smooth",block:"start"});};
  const toggle=(key)=>setOpened(p=>({...p,[key]:!p[key]}));

  return <div className={dark?"app dark":"app"} ref={hero}>
    <header className="hero">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/><div className="hero-grid"/>
      <button className="mobile-menu" onClick={()=>setMobileNav(!mobileNav)}>{mobileNav?<X/>:<Menu/>}</button>
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/> PROFESSIONAL LEARNING REFERENCE · INDIA + GLOBAL</div>
        <h1>Regulatory Affairs<br/><span>Master Book</span></h1>
        <p>A structured beginner-to-advanced learning reference for Regulatory Affairs in CRO and pharmaceutical organisations. Explore regulations, submissions, clinical-trial documentation, quality systems, safety, technology and practical workflows.</p>
        <div className="hero-pills"><span><BookOpen size={15}/> 26 Chapters</span><span>Interactive topics</span><span>Searchable learning library</span></div>
      </div>
      <div className="hero-decoration"><div className="book-visual"><div className="book-spine"/><BookOpen size={72}/><b>RA</b><small>MASTER BOOK</small></div></div>
    </header>

    <div className="workspace">
      <AnimatePresence>{mobileNav&&<motion.div className="mobile-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setMobileNav(false)}/>}</AnimatePresence>
      <aside className={`side-panel ${mobileNav?"show":""}`}>
        <div className="search-wrap"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search topic, term, definition…"/><kbd>⌕</kbd></div>
        <div className="side-heading">READING PROGRESS <span>{progress}/26</span></div>
        <div className="progress-track"><motion.div className="progress-fill" animate={{width:`${progress/26*100}%`}} transition={{duration:.6,ease:"easeOut"}}/></div>
        <div className="progress-caption">{progress} of 26 chapters opened</div>
        <div className="side-heading contents-heading">CONTENTS</div>
        <nav>{chapters.map((c,i)=><button key={i} className={active===i?"nav-item active":"nav-item"} onClick={()=>jump(i)}><span>{String(i+1).padStart(2,"0")}</span>{c[0]}</button>)}</nav>
      </aside>

      <main className="content">
        <div className="topbar"><div className="crumb"><span>LIBRARY</span><i>/</i> REGULATORY AFFAIRS</div><button className="theme-btn" onClick={()=>setDark(!dark)}>{dark?<Sun size={17}/>:<Moon size={17}/>} {dark?"Light mode":"Dark mode"}</button></div>
        <motion.section className="intro-card" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
          <div className="intro-kicker">YOUR LEARNING SPACE</div><h2>How to use this book</h2>
          <p>Click any topic heading to expand its definition and explanation. Click it again to close. Use the search box to filter matching chapters and topic panels. The navigation list jumps directly to a chapter.</p>
          <div className="notice"><b>Important learning note:</b> Regulatory requirements change by country, product type and date. This book is an educational foundation, not a substitute for the current official regulation, authority portal, approved SOP or legal advice. Always verify the latest version before making a submission or compliance decision.</div>
          <div className="lifecycle"><b>Core regulatory lifecycle</b><p>Discovery and development <span>→</span> nonclinical studies <span>→</span> clinical trial authorisation <span>→</span> clinical conduct and safety oversight <span>→</span> marketing application <span>→</span> review and approval <span>→</span> manufacturing / distribution controls <span>→</span> pharmacovigilance <span>→</span> variations and lifecycle maintenance.</p></div>
        </motion.section>

        <div className="chapter-list">
          {filtered.map(({c,i,topics})=><motion.section id={`chapter-${i+1}`} key={i} className="chapter-card" onViewportEnter={()=>setActive(i)} viewport={{amount:.16,once:false}} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} transition={{duration:.55,ease:[.2,.7,.2,1]}}>
            <div className="chapter-meta"><span>CHAPTER {String(i+1).padStart(2,"0")} / 26</span><span className="chapter-line"/></div>
            <h2>{c[0]}</h2><p className="chapter-lead">{c[1]}</p>
            <div className="topic-list">{topics.map(({t,j})=>{const key=`${i}-${j}`,isOpen=!!opened[key];return <div className={`topic-card ${isOpen?"is-open":""}`} key={key}>
              <button className="topic-trigger" onClick={()=>toggle(key)} aria-expanded={isOpen}><span className="topic-index">{String(j+1).padStart(2,"0")}</span><span>{t[0]}</span><motion.span className="topic-chevron" animate={{rotate:isOpen?180:0}} transition={{duration:.25}}><ChevronDown size={19}/></motion.span></button>
              <AnimatePresence initial={false}>{isOpen&&<motion.div className="topic-body" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.35,ease:[.22,1,.36,1]}}><div className="topic-inner"><div className="definition-label">DEFINITION & EXPLANATION</div><p>{t[1]}</p></div></motion.div>}</AnimatePresence>
            </div>})}</div>
            <div className="chapter-foot">END OF CHAPTER {i+1} <span>·</span> Review the concepts and verify current local requirements.</div>
          </motion.section>)}
          {!filtered.length&&<div className="empty-state"><Search size={28}/><h3>No matching topics found</h3><p>Try another regulatory term or chapter name.</p></div>}
        </div>
        <footer>REGULATORY AFFAIRS MASTER BOOK <span>·</span> LEARNING EDITION <span>·</span> VERIFY CURRENT OFFICIAL REQUIREMENTS BEFORE OPERATIONAL USE.</footer>
      </main>
    </div>
    <motion.button className="back-top" initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} whileHover={{y:-4,scale:1.05}} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowUp size={18}/></motion.button>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);
