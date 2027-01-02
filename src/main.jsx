import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Play, Download, Code2, Smartphone, Layers3, Sparkles, MapPin,
  GraduationCap, ChevronUp, Terminal, Database, Globe, Cpu
} from 'lucide-react'
import './style.css'

const A = '/assets/'

const projects = [
  { name: 'PINWRON', category: 'Visual discovery · Mobile application', image: 'images/pinwron.png', video: 'videos/pinwron-demo.mp4', github: 'https://github.com/utsavsingh1920/pinwron', apk: 'https://github.com/utsavsingh1920/pinwron/releases/latest', description: 'A Pinterest-inspired visual discovery app. Explore image ideas, browse categories, search content, create Pins from your gallery, save favourites and organize them into collections.', tags: ['Flutter', 'Dart', 'Material 3', 'GoRouter', 'SharedPreferences', 'Image Picker'] },
  { name: 'SONEXA', category: 'Music player · Mobile application', image: 'images/sonexa.png', video: 'videos/sonexa-demo.mp4', github: 'https://github.com/utsavsingh1920/SONEXA', apk: 'https://github.com/utsavsingh1920/SONEXA/releases/latest', description: 'A Flutter music app with a home screen, music search, library, playback controls and a mini player. Focused on mobile UI, music playback and song discovery.', tags: ['Flutter', 'Dart', 'REST APIs', 'Audio'] },
  { name: 'FREEGI', category: 'Grocery delivery · Mobile application', image: 'images/freegi.png', video: 'videos/freegi-demo.mp4', github: 'https://github.com/utsavsingh1920/freegi', apk: 'https://github.com/utsavsingh1920/freegi/releases/latest', description: 'A grocery delivery application concept focused on a smooth shopping journey, product discovery and an intuitive mobile experience.', tags: ['Flutter', 'Dart', 'Location', 'Local Storage'] },
  { name: 'DHANVIQ', category: 'Personal finance · Mobile application', image: 'images/dhanviq.png', video: 'videos/dhanviq-demo.mp4', github: 'https://github.com/utsavsingh1920/DHANVIQ', apk: 'https://github.com/utsavsingh1920/DHANVIQ/releases/latest', description: 'A personal finance app to record income and expenses, set monthly budgets, manage savings goals and view spending insights. Data is stored locally.', tags: ['Flutter', 'Dart', 'SharedPreferences', 'Local Storage'] },
]

const skills = [
  { icon: Code2, title: 'Flutter & Dart', detail: 'Cross-platform development · Responsive UI', group: 'Mobile development' },
  { icon: Layers3, title: 'App architecture', detail: 'Clean Architecture · MVVM · SOLID', group: 'Architecture' },
  { icon: Cpu, title: 'State management', detail: 'BLoC · Cubit', group: 'Architecture' },
  { icon: Globe, title: 'API integration', detail: 'REST APIs · Dio · JSON', group: 'Backend & data' },
  { icon: Database, title: 'Local persistence', detail: 'SQLite · Isar · SharedPreferences', group: 'Backend & data' },
  { icon: Smartphone, title: 'Navigation & UI', detail: 'GoRouter · Material Design · Responsive layouts', group: 'Mobile development' },
  { icon: Sparkles, title: 'Firebase', detail: 'Firebase project setup & app integration', group: 'Tools & delivery' },
  { icon: Terminal, title: 'Developer workflow', detail: 'Git · GitHub · GitHub Actions · Fastlane', group: 'Tools & delivery' },
]

const navItems = [['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Education', 'education'], ['Contact', 'contact']]

const revealViewport = { once: true, amount: 0.12 }

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: revealViewport,
  transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
})

const heroFade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
})

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [demo, setDemo] = useState(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      setShowTop(y > 500)
      const current = navItems
        .map(([, id]) => document.getElementById(id))
        .filter(Boolean)
        .find(el => el.getBoundingClientRect().top < 180 && el.getBoundingClientRect().bottom > 180)
      if (current) setActive(current.id)
      else if (y < 300) setActive('home')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') setDemo(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = demo ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [demo])

  const closeMenu = () => setMenuOpen(false)

  const handleNavClick = (e, id) => {
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    closeMenu()
    setActive(id)
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="page-shell">
      <header className={`topbar${scrolled ? ' scrolled' : ''}`}>
        <div className="topbar-inner container">
          <a className="brand" href="#home" onClick={e => handleNavClick(e, 'home')}>US<span>.</span></a>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
          <nav className={`nav${menuOpen ? ' nav-open' : ''}`}>
            {navItems.map(([label, id]) => (
              <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={e => handleNavClick(e, id)}>{label}</a>
            ))}
            <a className="nav-resume btn-secondary" href={`${A}files/Resume_Utsav_Singh.pdf`} download onClick={closeMenu}>
              Resume <Download size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="glow-blob glow-hero-right" aria-hidden="true" />
          <div className="glow-blob glow-hero-left" aria-hidden="true" />
          <div className="hero container">
            <motion.div className="hero-copy" {...heroFade(0)}>
              <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
              <p className="eyebrow">HELLO, I'M</p>

              <div className="hero-name-row">
                <h1>Utsav<br /><span className="gradient-text">Singh</span><span className="hero-period">.</span></h1>
                <div className="mobile-portrait" aria-label="Portrait of Utsav Singh">
                  <img src={`${A}images/utsav.jpeg`} alt="Utsav Singh" />
                </div>
              </div>

              <div className="role-line"><span className="role-mark" /> Flutter Developer <i>·</i> Mobile App Engineer</div>
              <p className="hero-description">I build thoughtful mobile experiences with <strong>Flutter and Dart</strong> — turning ideas into useful, intuitive applications, with a focus on clean architecture and polished interfaces.</p>

              <div className="hero-buttons">
                <a className="btn btn-primary" href="#projects" onClick={e => handleNavClick(e, 'projects')}>Explore my work <ArrowUpRight size={17} /></a>
                <a className="btn btn-secondary" href={`${A}files/Resume_Utsav_Singh.pdf`} download>Download résumé <Download size={16} /></a>
              </div>

              <div className="hero-socials">
                <a href="https://github.com/utsavsingh1920" target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight /></a>
                <a href="https://www.linkedin.com/in/utsavsingh-it/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a>
                <a href="mailto:singhutsav0007@gmail.com"><Mail /> Email <ArrowUpRight /></a>
              </div>
            </motion.div>

            <motion.div className="hero-art" {...heroFade(0.12)}>
              <div className="art-glow" />
              <div className="art-ring ring-one" />
              <div className="art-ring ring-two" />
              <div className="portrait-wrap">
                <img src={`${A}images/utsav.jpeg`} alt="Utsav Singh" />
              </div>
              <div className="floating-card flutter-card"><span className="flutter-symbol">F</span><div><b>Flutter</b><small>Building for every screen</small></div></div>
              <div className="floating-card score-card"><strong>9.63</strong><div><b>CGPA</b><small>University of Mumbai</small></div></div>
              <div className="art-caption">DESIGN MINDED <span /> CODE DRIVEN</div>
              <div className="orbit-dot dot-a" />
              <div className="orbit-dot dot-b" />
            </motion.div>

            <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /><span className="hero-count">01 <i>/</i> 05</span></div>
          </div>
        </section>

        <div className="marquee">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, i) => <span key={i}>FLUTTER <b>✳</b> DART <b>✳</b> MOBILE EXPERIENCES <b>✳</b> CLEAN ARCHITECTURE <b>✳</b> UI ENGINEERING <b>✳</b> BUILD · LEARN · IMPROVE <b>✳</b></span>)}
          </div>
        </div>

        <section className="section about-section" id="about">
          <div className="glow-blob glow-about" aria-hidden="true" />
          <div className="container">
            <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title={<>Curiosity in.<br /><span className="gradient-text">Good products out.</span></>} />
            <div className="about-layout">
              <motion.div className="reveal-slot" {...fadeUp(0.04)}>
                <div className="about-main glass-card">
                  <span className="quote-mark">“</span>
                  <p>I'm Utsav Singh, an IT graduate from the University of Mumbai who enjoys building mobile apps with Flutter and Dart. I care about clean interfaces, thoughtful user experiences and writing maintainable code.</p>
                  <div className="about-signature">Utsav Singh <span>— Flutter Developer</span></div>
                </div>
              </motion.div>
              <div className="about-facts">
                <Fact icon={MapPin} label="BASED IN" value="Mumbai, Maharashtra" delay={0.05} />
                <Fact icon={GraduationCap} label="EDUCATION" value="B.Sc. Information Technology" delay={0.1} />
                <Fact icon={Layers3} label="SPECIALIZATION" value="Flutter / Mobile Development" delay={0.15} />
                <Fact icon={Sparkles} label="ACADEMIC SCORE" value="9.63 / 10 CGPA" delay={0.2} />
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="glow-blob glow-skills" aria-hidden="true" />
          <div className="container">
            <SectionHeading index="02" eyebrow="WHAT I WORK WITH" title={<>A practical<br /><span className="gradient-text">toolkit.</span></>} note="A practical toolkit across Flutter development, app architecture, data integration and delivery." />
            <motion.div className="skills-intro" {...fadeUp(0.04)}><span>08 CORE SKILL AREAS</span><span>TOOLS I USE TO BUILD AND SHIP</span></motion.div>
            <div className="skills-grid">
              {skills.map((s, i) => (
                <motion.div className="reveal-slot" key={s.title} {...fadeUp(i * 0.045)}>
                  <div className="skill-card glass-card">
                    <div className="skill-icon"><s.icon size={21} /></div>
                    <div><h3>{s.title}</h3><p>{s.detail}</p></div>
                    <span className="skill-arrow"><ArrowUpRight size={17} /></span>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div className="skill-footnote" {...fadeUp(0.1)}><span className="mini-dot" /> Always learning, always building.</motion.div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="glow-blob glow-projects-top" aria-hidden="true" />
          <div className="glow-blob glow-projects-bottom" aria-hidden="true" />
          <div className="container">
            <motion.div className="section-heading projects-heading" {...fadeUp(0)}>
              <div><p className="section-kicker">SELECTED WORK <span>/ 03</span></p><h2>Projects with<br /><span className="gradient-text">a purpose.</span></h2></div>
              <p className="section-note">A selection of mobile applications and an academic project that helped me learn by building.</p>
            </motion.div>

            <div className="projects-grid">
              {projects.map((p, i) => (
                <motion.div className="reveal-slot" key={p.name} {...fadeUp(i * 0.06)}>
                  <article className="project-card glass-card">
                    <div className="project-visual">
                      <img src={`${A}${p.image}`} alt={`${p.name} application preview`} loading="lazy" />
                      <a className="image-link" href={p.github} target="_blank" rel="noreferrer" aria-label={`View ${p.name} on GitHub`}><ArrowUpRight /></a>
                    </div>
                    <div className="project-content">
                      <p className="project-category">{p.category}</p>
                      <h3>{p.name}</h3>
                      <p className="project-description">{p.description}</p>
                      <div className="project-footer">
                        <div className="tag-list">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                        <div className="project-actions">
                          <a className="chip-btn btn-secondary" href={p.github} target="_blank" rel="noreferrer"><Github size={14} /> GitHub <ArrowUpRight className="btn-ext-arrow" size={12} /></a>
                          <a className="chip-btn btn-secondary" href={p.apk} target="_blank" rel="noreferrer"><Download size={13} /> APK <ArrowUpRight className="btn-ext-arrow" size={12} /></a>
                          <button className="chip-btn btn-primary" type="button" onClick={() => setDemo(p)}><Play size={12} fill="currentColor" /> Play demo</button>
                        </div>
                      </div>
                    </div>
                  </article>
                </motion.div>
              ))}
            </div>

            <motion.div className="reveal-slot academic-reveal" {...fadeUp(0.08)}>
              <article className="academic-project glass-card">
                <div className="academic-image"><img src={`${A}images/resume.png`} alt="AI Resume Analyzer preview" loading="lazy" /></div>
                <div className="academic-content">
                  <p className="section-kicker">ACADEMIC PROJECT <span>/ FINAL YEAR</span></p>
                  <h3>AI <span className="gradient-text">Resume Analyzer</span></h3>
                  <p>A final-year B.Sc. IT project focused on resume analysis, skill identification, candidate scoring and feedback using Python, Streamlit and SQLite.</p>
                  <div className="project-footer">
                    <div className="tag-list"><span>Python</span><span>Streamlit</span><span>SQLite</span><span>NLP</span></div>
                    <div className="project-actions academic-links">
                      <a className="chip-btn btn-secondary" href="https://github.com/utsavsingh1920/AI-Resume-Analyzer" target="_blank" rel="noreferrer"><Github size={14} /> GitHub <ArrowUpRight className="btn-ext-arrow" size={12} /></a>
                      <a className="chip-btn btn-secondary" href="https://utsav-ai-resume-analyzer.streamlit.app/" target="_blank" rel="noreferrer">Live <ArrowUpRight className="btn-ext-arrow" size={12} /></a>
                      <button className="chip-btn btn-primary" type="button" onClick={() => setDemo({ name: 'AI Resume Analyzer', video: 'videos/ai-resume-analyzer-demo.mp4' })}><Play size={12} fill="currentColor" /> Play demo</button>
                    </div>
                  </div>
                </div>
              </article>
            </motion.div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="glow-blob glow-education" aria-hidden="true" />
          <div className="container education-layout">
            <SectionHeading index="04" eyebrow="THE FOUNDATION" title={<>Built on a strong<br /><span className="gradient-text">foundation.</span></>} />
            <motion.div className="reveal-slot" {...fadeUp(0.08)}>
              <div className="education-card glass-card">
                <div className="education-top"><span>2023 — 2026</span><span className="education-badge">UNDERGRADUATE</span></div>
                <div className="education-header-row">
                  <GraduationCap className="education-icon" size={29} />
                  <div className="education-score"><strong>9.63</strong><small>CGPA / 10</small></div>
                </div>
                <h3>Bachelor of Science<br />in Information Technology</h3>
                <p className="education-university">University of Mumbai</p>
                <p className="college-name">Matrushri Kashiben Motilal Patel Senior College of Commerce and Science</p>
                <div className="education-meta"><span>DEGREE</span><b>B.Sc. Information Technology</b></div>
                <div className="education-line" />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="glow-blob glow-contact" aria-hidden="true" />
          <div className="container">
            <motion.div className="reveal-slot" {...fadeUp(0.04)}>
              <div className="contact-panel glass-card">
                <div className="contact-orb" aria-hidden="true" />
                <div className="contact-copy">
                  <p className="section-kicker">HAVE A PROJECT OR OPPORTUNITY? <span>/ 05</span></p>
                  <h2>Let's make<br /><span className="gradient-text">something useful.</span></h2>
                  <p>Interested in Flutter development, thoughtful product experiences and opportunities to build useful applications. If you have a role, project or idea in mind, I would be glad to connect. The best way to reach me is by email or LinkedIn.</p>
                  <a className="btn btn-primary" href="mailto:singhutsav0007@gmail.com?subject=Let's%20connect">Start a conversation <ArrowUpRight size={17} /></a>
                </div>
                <div className="contact-links">
                  <a href="mailto:singhutsav0007@gmail.com"><span><Mail /> EMAIL</span><b>singhutsav0007@gmail.com</b><ArrowUpRight /></a>
                  <a href="https://github.com/utsavsingh1920" target="_blank" rel="noreferrer"><span><Github /> GITHUB</span><b>github.com/utsavsingh1920</b><ArrowUpRight /></a>
                  <a href="https://www.linkedin.com/in/utsavsingh-it/" target="_blank" rel="noreferrer"><span><Linkedin /> LINKEDIN</span><b>Utsav Singh</b><ArrowUpRight /></a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home" onClick={e => handleNavClick(e, 'home')}>US<span>.</span></a>
          <p>Designed with curiosity. Built with code.</p>
          <span>© {new Date().getFullYear()} Utsav Singh</span>
        </div>
      </footer>

      <AnimatePresence>
        {demo && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setDemo(null) }}>
            <motion.div className="demo-modal glass-card" role="dialog" aria-modal="true" aria-label={`${demo.name} app demo`} initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15 }}>
              <div className="modal-head">
                <div><p>PROJECT WALKTHROUGH</p><h3>{demo.name} <span>APP DEMO</span></h3></div>
                <button className="btn-secondary" onClick={() => setDemo(null)} aria-label="Close demo"><X /></button>
              </div>
              <video key={demo.video} src={`${A}${demo.video}`} controls autoPlay playsInline preload="metadata">Your browser does not support HTML video.</video>
              <p className="modal-hint">Use the player controls to pause, adjust volume or watch fullscreen.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && (
          <motion.a className="back-top" href="#home" onClick={e => handleNavClick(e, 'home')} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} aria-label="Back to top"><ChevronUp /></motion.a>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  )
}

function SectionHeading({ index, eyebrow, title, note }) {
  return (
    <motion.div className="section-heading" {...fadeUp(0)}>
      <div><p className="section-kicker">{eyebrow} <span>/ {index}</span></p><h2>{title}</h2></div>
      {note && <p className="section-note">{note}</p>}
    </motion.div>
  )
}

function Fact({ icon: Icon, label, value, delay = 0 }) {
  return (
    <motion.div className="reveal-slot" {...fadeUp(delay)}>
      <div className="fact-row glass-card">
        <span className="fact-icon"><Icon size={18} /></span>
        <div><small>{label}</small><b>{value}</b></div>
      </div>
    </motion.div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
