import { useEffect, useState } from 'react'
import { GitBranch, BriefcaseBusiness, Mail, Phone, ExternalLink, Download, Terminal, UserRound, Code2, FolderGit2, Award, GraduationCap, Languages, ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react'
import profile from './data/profile.json'
import skills from './data/skills.json'
import projects from './data/projects.json'
import certifications from './data/certifications.json'
import education from './data/education.json'
import languages from './data/languages.json'
import experience from './data/experience.json'

type ExperienceEntry = { company: string; title: string; startDate: string; endDate?: string; current: boolean; description: string; responsibilities?: string[] }
type Section = 'overview' | 'about' | 'skills' | 'projects' | 'experience' | 'certifications' | 'education' | 'contact'
const nav: {id: Section; label: string; icon: typeof Terminal}[] = [
  {id:'overview',label:'Overview',icon:Terminal}, {id:'about',label:'About',icon:UserRound},
  {id:'skills',label:'Skills',icon:Code2}, {id:'projects',label:'Projects',icon:FolderGit2},
  {id:'experience',label:'Experience',icon:BriefcaseBusiness}, {id:'certifications',label:'Certificates',icon:Award}, {id:'education',label:'Education',icon:GraduationCap},
  {id:'contact',label:'Contact',icon:Mail},
]

function App() {
  const [active, setActive] = useState<Section>('overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('portfolio-theme') as 'dark' | 'light') || 'dark')
  useEffect(() => { localStorage.setItem('portfolio-theme', theme) }, [theme])
  const select = (id: Section) => { setActive(id); setMobileOpen(false) }

  return <main className="page-shell" data-theme={theme}>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={() => select('overview')}><span className="brand-mark"><Terminal size={17}/></span><span>2mohsen<span className="brand-dot">.ir</span></span></a>
      <div className="top-status"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="status-separator">/</span> <span>PORTFOLIO v1.0</span></div>
      <div className="topbar-actions"><div className="theme-switch" aria-label="Choose color theme"><button className={theme==='dark'?'selected':''} onClick={()=>setTheme('dark')} aria-label="Dark mode" title="Dark mode"><Moon size={15}/></button><button className={theme==='light'?'selected':''} onClick={()=>setTheme('light')} aria-label="Light mode" title="Light mode"><Sun size={15}/></button></div><button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <div className="workspace">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="side-label">NAVIGATION <span>01—08</span></div>
        <nav>{nav.map(({id,label,icon:Icon},i) => <button key={id} className={`nav-item ${active===id?'active':''}`} onClick={() => select(id)}><span className="nav-index">0{i+1}</span><Icon size={16}/><span>{label}</span>{active===id&&<span className="nav-active-mark"/>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="side-label">ELSEWHERE</div><a href={profile.github} target="_blank" rel="noreferrer"><GitBranch size={15}/> GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness size={15}/> LinkedIn <ArrowUpRight size={13}/></a><div className="side-version">BUILD: 2026.12<br/>© {new Date().getFullYear()} MOHAMMAD</div></div>
      </aside>

      <section className="terminal">
        <div className="terminal-bar"><div className="window-controls"><i/><i/><i/></div><div className="terminal-title"><span className="title-lock">⌘</span> {profile.shortName}@portfolio: ~/{active}</div><div className="bar-right"><span className="bar-live"/> SESSION ACTIVE</div></div>
        <div className="terminal-body">
          <div className="breadcrumb"><span>~/portfolio</span><span className="crumb-slash">/</span><span>{active}</span><span className="crumb-spacer"/><span className="read-only">READ ONLY</span></div>
          {active==='overview' && <Overview onSelect={select}/>}
          {active==='about' && <About/>}
          {active==='skills' && <Skills/>}
          {active==='projects' && <Projects/>}
          {active==='experience' && <Experience/>}
          {active==='certifications' && <Certificates/>}
          {active==='education' && <Education/>}
          {active==='contact' && <Contact/>}
          <footer className="terminal-footer"><span><span className="prompt-green">●</span> SYSTEM NOMINAL</span><span>BUILT WITH REACT + TYPESCRIPT</span><span>IRAN <span className="footer-cursor">_</span></span></footer>
        </div>
      </section>
    </div>
    <div className="page-foot"><span>DESIGNED AS A TERMINAL. BUILT FOR PEOPLE.</span><span>2MOHSEN.IR <span className="foot-line"/></span></div>
  </main>
}

function SectionHeading({command,title,description}:{command:string;title:string;description:string}) {
  return <div className="section-heading"><div className="command-line"><span>$</span> {command}</div><h1>{title}<b>.</b></h1><p>{description}</p></div>
}
function Overview({onSelect}:{onSelect:(s:Section)=>void}) {
  return <div className="content overview-content">
    <div className="hero-grid">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> HELLO, WORLD! <span className="eyebrow-muted">I'M</span></div><h1 className="hero-name">Mohammad<br/><span>Mohammadian</span></h1><div className="hero-role"><span className="prompt">$</span> {profile.title}</div><p className="hero-summary">{profile.summary}</p><div className="tag-row">{profile.specialties.map(s=><span className="specialty-tag" key={s}>{s}</span>)}</div><div className="hero-actions"><a className="button button-primary" href={profile.cv}><Download size={15}/> Download CV <ArrowUpRight size={14}/></a><button className="button button-quiet" onClick={()=>onSelect('contact')}>Get in touch <ArrowUpRight size={14}/></button></div></div>
      <div className="portrait-column"><div className="portrait-frame"><div className="portrait-corner corner-tl"/><div className="portrait-corner corner-br"/><img src={profile.photo} alt="Profile placeholder for Mohammad Mohammadian"/><span className="portrait-index">FIG. 01 / PROFILE</span></div><div className="portrait-caption"><span>MOHAMMAD MOHAMMADIAN</span><span>DEVELOPER / LINUX ENTHUSIAST</span></div><div className="hero-coordinate">35°41' N&nbsp; 51°25' E</div></div>
    </div>
    <div className="overview-divider"><span>QUICK ACCESS</span><span className="divider-line"/></div>
    <div className="quick-grid">{[{id:'skills' as Section,t:'Skills',d:'Tools in my toolbox',count:skills.categories.reduce((n,c)=>n+c.items.length,0),icon:Code2},{id:'projects' as Section,t:'Projects',d:'Things I have built',count:projects.projects.length,icon:FolderGit2},{id:'experience' as Section,t:'Experience',d:'Professional experience',count:experience.items.length,icon:BriefcaseBusiness},{id:'certifications' as Section,t:'Certificates',d:'Learning milestones',count:certifications.certifications.length,icon:Award}].map((x,i)=><button className="quick-card" key={x.id} onClick={()=>onSelect(x.id)}><span className="quick-number">0{i+1}</span><x.icon size={18}/><strong>{x.t}</strong><small>{x.d}</small>{x.count>0&&<span className="quick-count">{x.count}</span>}<ArrowUpRight className="quick-arrow" size={15}/></button>)}</div>
    <div className="overview-bottom"><span><span className="prompt-green">➜</span> Currently focused on Linux systems & infrastructure automation</span><span>SCROLL / EXPLORE <span className="down-arrow">↓</span></span></div>
  </div>
}
function About(){return <div className="content"><SectionHeading command="cat about.txt" title="About me" description="A short introduction and the direction I'm growing in."/><div className="about-panel"><div className="file-icon">TXT</div><div><div className="panel-kicker">PROFILE / SUMMARY</div><p>{profile.summary}</p><p className="muted-copy">I enjoy working with open-source software and learning how systems work under the hood. My interests include Linux administration, infrastructure, deployment workflows, and automation.</p><div className="inline-meta"><span>FOCUS: <b>LINUX & DEVOPS</b></span><span>BACKGROUND: <b>COMPUTER ENGINEERING</b></span></div></div></div></div>}
function Skills(){return <div className="content"><SectionHeading command="tree ./skills" title="Technical skills" description="A growing toolkit for building, deploying, and maintaining software."/><div className="skills-grid">{skills.categories.map((cat,i)=><div className="skill-card" key={cat.name}><div className="card-topline"><span>0{i+1} / CATEGORY</span><span className="card-status">●</span></div><h3>{cat.name}</h3><div className="skill-pills">{cat.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div><p className="data-note"><span>i</span> Skills are maintained in <code>src/data/skills.json</code>.</p></div>}
function Projects(){return <div className="content"><SectionHeading command="ls -la ./projects" title="Selected projects" description="A selection of personal and academic projects. Open a project to explore the work."/><div className="project-list">{projects.projects.map(p=><article className="project-card" key={p.name}><div className="project-number">{p.index}</div><div className="project-main"><div className="project-heading"><h3>{p.name}</h3><span className="project-type">PROJECT DIRECTORY</span></div><p>{p.description}</p><div className="tech-list">{p.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="project-links">{p.url&&<a href={p.url} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={14}/></a>}{p.repository&&<a href={p.repository} target="_blank" rel="noreferrer"><GitBranch size={14}/> Source code <ArrowUpRight size={14}/></a>}</div></div><div className="project-open"><ExternalLink size={17}/></div></article>)}</div><p className="data-note"><span>i</span> Add or edit entries in <code>src/data/projects.json</code>.</p></div>}
function Experience(){return <div className="content"><SectionHeading command="ls -la ./experience" title="Experience" description="Professional rolesssssss and practical work experience."/>{experience.items.length ? <div className="experience-list">{(experience.items as ExperienceEntry[]).map((job,i)=><article className="experience-card" key={`${job.company}-${job.title}-${i}`}><div className="experience-marker"><BriefcaseBusiness size={18}/></div><div className="experience-main"><div className="experience-kicker">EXPERIENCE / 0{i+1}{job.current&&<span className="current-badge">CURRENT POSITION</span>}</div><h3>{job.title}</h3><div className="experience-company">{job.company}</div><div className="experience-dates">{job.startDate}{job.endDate ? ` — ${job.endDate}` : job.current ? ' — Present' : ''}</div><p>{job.description}</p>{job.responsibilities?.length>0&&<ul>{job.responsibilities.map((r,j)=><li key={j}>{r}</li>)}</ul>}</div></article>)}</div> : <div className="empty-state"><BriefcaseBusiness size={24}/><strong>No experience entries yet</strong><p>Add your work history to <code>src/data/experience.json</code>. Set <code>current: true</code> for your current role.</p></div>}<p className="data-note"><span>i</span> Experience is maintained in <code>src/data/experience.json</code>.</p></div>}
function Certificates(){return <div className="content"><SectionHeading command="ls -la ./certifications" title="Certifications" description="Courses and certifications that support my ongoing learning journey."/><div className="cert-list">{certifications.certifications.map((c,i)=><article className="cert-card" key={c.name}><div className="cert-icon"><Award size={18}/></div><div className="cert-main"><div className="cert-kicker">CERTIFICATION / 0{i+1}</div><h3>{c.name}</h3><div className="cert-meta"><span><b>ORG</b> {c.organization}</span><span><b>DATE</b> {c.date||'To be added'}</span></div></div><div className="cert-action">{c.link?<a href={c.link} target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14}/></a>:<span className="pending-link">LINK PENDING</span>}</div></article>)}</div><p className="data-note"><span>i</span> Certificate dates and verification links can be added in <code>src/data/certifications.json</code>.</p></div>}
function Education(){return <div className="content"><SectionHeading command="cat ./education/degree.json" title="Education" description="Academic background."/><div className="education-list">{education.items.map(e=><article className="education-card" key={e.institution}><div className="education-icon"><GraduationCap size={22}/></div><div><div className="panel-kicker">ACADEMIC RECORD</div><h3>{e.degree}</h3><p>{e.institution}</p><div className="education-meta"><span>GPA <b>{e.gpa}</b></span><span>GRADUATION <b>{e.date}</b></span></div></div></article>)}</div><div className="language-panel"><div className="language-title"><Languages size={17}/> LANGUAGES</div><div className="language-items">{languages.languages.map(l=><div key={l.name}><b>{l.name}</b><span>{l.level}</span></div>)}</div></div></div>}
function Contact(){return <div className="content"><SectionHeading command="cat ./contact.txt" title="Let's connect" description="Have an opportunity, a project, or just want to talk about Linux and open source?"/><div className="contact-grid"><a className="contact-card" href={`mailto:${profile.email}`}><Mail/><span>EMAIL</span><strong>{profile.email}</strong><ArrowUpRight className="contact-arrow"/></a><a className="contact-card" href={profile.github} target="_blank" rel="noreferrer"><GitBranch/><span>GITHUB</span><strong>github.com/2mohsen</strong><ArrowUpRight className="contact-arrow"/></a><a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer"><BriefcaseBusiness/><span>LINKEDIN</span><strong>linkedin.com/in/mohamadiann</strong><ArrowUpRight className="contact-arrow"/></a>{profile.phone&&<a className="contact-card" href={`tel:${profile.phone.replace(/\s/g,'')}`}><Phone/><span>PHONE</span><strong>{profile.phone}</strong><ArrowUpRight className="contact-arrow"/></a>}</div><div className="contact-terminal"><span className="prompt-green">mohsen@portfolio</span>:<span className="text-blue">~</span>$ echo "Thanks for visiting!"<p>Thanks for visiting. Have a great day! <span className="blinking-cursor">▌</span></p></div></div>}
export default App
