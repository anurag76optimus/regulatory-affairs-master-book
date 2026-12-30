import React, {useEffect, useMemo, useRef, useState} from "react";
import {createRoot} from "react-dom/client";
import {AnimatePresence, motion} from "framer-motion";
import gsap from "gsap";
import {BookOpen, Search, Moon, Sun, ChevronDown, ArrowUp, Sparkles, Menu, X, Bookmark, BookmarkCheck, CheckCircle2, StickyNote, Network, Save, Trash2} from "lucide-react";
import {chapters} from "./chapters";
import "./style.css";

const readStore=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
function App(){
  const [query,setQuery]=useState("");
  const [completed,setCompleted]=useState(()=>readStore("ra-completed",{}));
  const [bookmarks,setBookmarks]=useState(()=>readStore("ra-bookmarks",{}));
  const [notes,setNotes]=useState(()=>readStore("ra-notes",{}));
  const [noteTarget,setNoteTarget]=useState(null);
  const [noteDraft,setNoteDraft]=useState("");
  const [diagramStep,setDiagramStep]=useState(0);
  const [dark,setDark]=useState(false);
  const [active,setActive]=useState(0);
  const [opened,setOpened]=useState({});
  const [mobileNav,setMobileNav]=useState(false);
  const hero=useRef(null);
  const progress=useMemo(()=>Object.values(completed).filter(Boolean).length,[completed]);
  const savedCount=Object.values(bookmarks).filter(Boolean).length;
  useEffect(()=>localStorage.setItem("ra-completed",JSON.stringify(completed)),[completed]);
  useEffect(()=>localStorage.setItem("ra-bookmarks",JSON.stringify(bookmarks)),[bookmarks]);
  useEffect(()=>localStorage.setItem("ra-notes",JSON.stringify(notes)),[notes]);
  const toggleBookmark=(key)=>setBookmarks(p=>({...p,[key]:!p[key]}));
  const openNote=(key)=>{setNoteTarget(key);setNoteDraft(notes[key]||"");};
  const saveNote=()=>{setNotes(p=>({...p,[noteTarget]:noteDraft}));setNoteTarget(null);};
  const flow=[["Discovery & development","Research teams identify and develop a potential medicine."],["Nonclinical studies","Laboratory and animal studies assess initial safety and activity."],["Clinical trial authorisation","Regulatory and ethics permissions are obtained before trial conduct."],["Clinical conduct & safety","The trial is conducted under GCP with ongoing safety oversight."],["Marketing application","The sponsor compiles quality, nonclinical and clinical evidence."],["Review & approval","The authority assesses evidence and makes a regulatory decision."],["Lifecycle management","Manufacturing controls, pharmacovigilance and variations continue."]];

  useEffect(()=>{
    gsap.fromTo(".hero-copy",{y:34,opacity:0},{y:0,opacity:1,duration:1,ease:"power3.out",delay:.12});
    gsap.fromTo(".hero-orb",{scale:.72,opacity:0},{scale:1,opacity:.45,duration:1.5,ease:"power2.out",stagger:.2});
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
      <div className="creator-badge" aria-label="Created by Anurag Patel">
        <span className="creator-badge-star">✦</span>
        <span><small>CREATED BY</small><strong>Anurag Patel</strong></span>
      </div>
      <button className="mobile-menu" aria-label={mobileNav?"Close chapter menu":"Open chapter menu"} aria-expanded={mobileNav} onClick={()=>setMobileNav(!mobileNav)}>{mobileNav?<X/>:<Menu/>}</button>
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/> PROFESSIONAL LEARNING REFERENCE · INDIA + GLOBAL</div>
        <h1>Regulatory Affairs<br/><span>Master Book</span></h1>
        <p>A structured beginner-to-advanced learning reference for Regulatory Affairs in CRO and pharmaceutical organisations. Explore regulations, submissions, clinical-trial documentation, quality systems, safety, technology and practical workflows.</p>
        <div className="hero-pills"><span><BookOpen size={15}/> 26 Chapters</span><span>Interactive topics</span><span>Bookmarks · Notes · Progress</span></div>
      </div>
      <div className="hero-decoration">
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
        <div className="book-visual"><div className="book-spine"/><BookOpen size={66}/><b>RA</b><small>MASTER BOOK</small><em>INDIA · GLOBAL</em></div>
        <div className="hero-float float-animal"><span className="float-icon">🐀</span><div><b>Nonclinical Studies</b><small>Animal safety models</small></div></div>
        <div className="hero-float float-safety"><span className="float-icon">🧪</span><div><b>Toxicology & Safety</b><small>Evidence-led assessment</small></div></div>
        <div className="hero-float float-globe"><span className="float-icon">🌐</span><div><b>Global Regulations</b><small>FDA · EMA · CDSCO</small></div></div>
      </div>
    </header>

    <div className="workspace">
      <AnimatePresence>{mobileNav&&<motion.div className="mobile-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setMobileNav(false)}/>}</AnimatePresence>
      <aside className={`side-panel ${mobileNav?"show":""}`}>
        <div className="search-wrap"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search topic, term, definition…"/><kbd>⌕</kbd></div>
        <div className="side-heading">CHAPTER COMPLETION <span>{progress}/26</span></div>
        <div className="progress-track"><motion.div className="progress-fill" animate={{width:`${progress/26*100}%`}} transition={{duration:.6,ease:"easeOut"}}/></div>
        <div className="progress-caption">{Math.round(progress/26*100)}% completed · saved on this device</div><div className="side-stats"><span><BookmarkCheck size={14}/>{savedCount} bookmarks</span><span><StickyNote size={14}/>{Object.values(notes).filter(x=>x?.trim()).length} notes</span></div>
        <div className="side-heading contents-heading">CONTENTS</div>
        <nav>{chapters.map((c,i)=><button key={i} className={active===i?"nav-item active":"nav-item"} onClick={()=>jump(i)}><span>{String(i+1).padStart(2,"0")}</span>{c[0]}{completed[i]&&<CheckCircle2 className="nav-check" size={14}/>}</button>)}</nav>
      </aside>

      <main className="content">
        <div className="topbar"><div className="crumb"><span>LIBRARY</span><i>/</i> REGULATORY AFFAIRS</div><button className="theme-btn" onClick={()=>setDark(!dark)}>{dark?<Sun size={17}/>:<Moon size={17}/>} {dark?"Light mode":"Dark mode"}</button></div>
        <motion.section className="intro-card" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
          <div className="intro-kicker">YOUR LEARNING SPACE</div><h2>How to use this book</h2>
          <p>Click any topic heading to expand its definition and explanation. Click it again to close. Use the search box to filter matching chapters and topic panels. The navigation list jumps directly to a chapter.</p>
          <div className="notice"><b>Important learning note:</b> Regulatory requirements change by country, product type and date. This book is an educational foundation, not a substitute for the current official regulation, authority portal, approved SOP or legal advice. Always verify the latest version before making a submission or compliance decision.</div>
          <div className="lifecycle"><b><Network size={16}/> Interactive regulatory lifecycle map</b><div className="flow-map">{flow.map(([title,desc],i)=><React.Fragment key={title}><button className={`flow-node ${diagramStep===i?"selected":""}`} onClick={()=>setDiagramStep(i)}><span>{String(i+1).padStart(2,"0")}</span>{title}</button>{i<flow.length-1&&<span className="flow-arrow">→</span>}</React.Fragment>)}</div><AnimatePresence mode="wait"><motion.div key={diagramStep} className="flow-detail" initial={{opacity:0,x:12}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-12}} transition={{duration:.2}}><b>{flow[diagramStep][0]}</b><p>{flow[diagramStep][1]}</p></motion.div></AnimatePresence></div>
        </motion.section>

        <section className="visual-lab">
          <div className="visual-lab-head"><div><span className="intro-kicker">VISUAL LEARNING STUDIO</span><h2>Explore the science behind regulation</h2><p>Understand key regulatory concepts through visual study cards and interactive learning cues.</p></div><span className="lab-badge"><Sparkles size={15}/> Learn visually</span></div>
          <div className="visual-grid">
            <article className="visual-tile animal-tile"><div className="tile-art"><div className="art-glow"/><span className="animal-emoji">🐀</span><span className="art-tag">NONCLINICAL</span></div><div className="tile-copy"><span>01 · PRECLINICAL</span><h3>Animal Studies</h3><p>Explore the role of relevant animal models in nonclinical safety and pharmacology studies.</p></div></article>
            <article className="visual-tile tox-tile"><div className="tile-art"><div className="tube-row"><i/><i/><i/></div><span className="art-tag">SAFETY SCIENCE</span></div><div className="tile-copy"><span>02 · TOXICOLOGY</span><h3>Toxicity Assessment</h3><p>Learn how toxicology evidence contributes to identifying potential risks before human exposure.</p></div></article>
            <article className="visual-tile shield-tile"><div className="tile-art"><div className="shield-art">✓</div><span className="art-tag">QUALITY & SAFETY</span></div><div className="tile-copy"><span>03 · RISK CONTROL</span><h3>Safety Evaluation</h3><p>Connect study findings, risk assessment and regulatory decisions across development.</p></div></article>
          </div>
        </section>

        <div className="chapter-list">
          {filtered.map(({c,i,topics})=><motion.section id={`chapter-${i+1}`} key={i} className="chapter-card" onViewportEnter={()=>setActive(i)} viewport={{amount:.16,once:false}} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} transition={{duration:.55,ease:[.2,.7,.2,1]}}>
            <div className="chapter-meta"><span>CHAPTER {String(i+1).padStart(2,"0")} / 26</span><span className="chapter-line"/></div>
            <div className="chapter-title-row"><div><h2>{c[0]}</h2><p className="chapter-lead">{c[1]}</p></div><button className={`complete-btn ${completed[i]?"done":""}`} onClick={()=>setCompleted(p=>({...p,[i]:!p[i]}))}>{completed[i]?<CheckCircle2 size={16}/>:<span className="empty-circle"/>}{completed[i]?"Completed":"Mark complete"}</button></div>
            <div className="topic-list">{topics.map(({t,j})=>{const key=`${i}-${j}`,isOpen=!!opened[key];return <div className={`topic-card ${isOpen?"is-open":""}`} key={key}>
              <div className="topic-trigger-wrap"><button className="topic-trigger" onClick={()=>toggle(key)} aria-expanded={isOpen}><span className="topic-index">{String(j+1).padStart(2,"0")}</span><span>{t[0]}</span><motion.span className="topic-chevron" animate={{rotate:isOpen?180:0}} transition={{duration:.25}}><ChevronDown size={19}/></motion.span></button><button title={bookmarks[key]?"Remove bookmark":"Bookmark topic"} className={`mini-action ${bookmarks[key]?"marked":""}`} onClick={()=>toggleBookmark(key)}>{bookmarks[key]?<BookmarkCheck size={17}/>:<Bookmark size={17}/>}</button><button title="Add or edit note" className={`mini-action ${notes[key]?.trim()?"has-note":""}`} onClick={()=>openNote(key)}><StickyNote size={17}/></button></div>
              <AnimatePresence initial={false}>{isOpen&&<motion.div className="topic-body" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.35,ease:[.22,1,.36,1]}}><div className="topic-inner"><div className="definition-label">DEFINITION & EXPLANATION</div><p>{t[1]}</p>{notes[key]?.trim()&&<div className="saved-note"><StickyNote size={14}/><span><b>Your note:</b> {notes[key]}</span></div>}</div></motion.div>}</AnimatePresence>
            </div>})}</div>
            <div className="chapter-foot">END OF CHAPTER {i+1} <span>·</span> Review the concepts and verify current local requirements.</div>
          </motion.section>)}
          {!filtered.length&&<div className="empty-state"><Search size={28}/><h3>No matching topics found</h3><p>Try another regulatory term or chapter name.</p></div>}
        </div>
        <section className="creator-signature" aria-label="About the creator">
          <div className="signature-glow"/>
          <div className="signature-kicker"><span/> CREATED &amp; DEVELOPED BY <span/></div>
          <h2>Anurag <em>Patel</em></h2>
          <div className="signature-tags">
            <span>⚕ Pharma</span><b>•</b><span>⌕ Research</span><b>•</b><span>✦ Innovation</span><b>•</b><span>⌘ Technology</span>
          </div>
          <p className="signature-note">Building Knowledge. Advancing Healthcare.</p>
        </section>
        <footer>REGULATORY AFFAIRS MASTER BOOK <span>·</span> LEARNING EDITION <span>·</span> VERIFY CURRENT OFFICIAL REQUIREMENTS BEFORE OPERATIONAL USE.</footer>
      </main>
    </div>
    <motion.button className="back-top" initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} whileHover={{y:-4,scale:1.05}} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}><ArrowUp size={18}/></motion.button>
    <AnimatePresence>{noteTarget!==null&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setNoteTarget(null)}><motion.div className="note-modal" onClick={e=>e.stopPropagation()} initial={{opacity:0,y:25,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:15,scale:.97}}><div className="modal-heading"><div><span>PERSONAL STUDY NOTE</span><h3>{chapters[Number(noteTarget.split("-")[0])]?.[3][Number(noteTarget.split("-")[1])]?.[0]}</h3></div><button onClick={()=>setNoteTarget(null)}><X size={18}/></button></div><textarea value={noteDraft} onChange={e=>setNoteDraft(e.target.value)} placeholder="Write your definition, example, question or revision note here..."/><div className="modal-actions"><button className="delete-note" onClick={()=>{setNotes(p=>({...p,[noteTarget]:""}));setNoteTarget(null)}}><Trash2 size={15}/> Delete note</button><button className="save-note" onClick={saveNote}><Save size={15}/> Save note</button></div></motion.div></motion.div>}</AnimatePresence>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);
