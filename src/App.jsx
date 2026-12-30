import React, { useEffect, useRef, useState } from 'react';
import profilePhoto from '../image/Helpme.png';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X,
  Code2, Database, Layers3, Sparkles, BriefcaseBusiness, GraduationCap,
  ExternalLink, Send, Terminal, BrainCircuit, Palette, Check, FileText, Download,
  ArrowUp, Award
} from 'lucide-react';
import {
  siHtml5, siCss, siJavascript, siBootstrap, siReact, siPython, siDjango,
  siSwagger, siMysql, siGithub, siAnthropic, siGooglegemini, siGoogle,
  siGoogleappsscript, siHostinger
} from 'simple-icons';

const skillBrandIcons = {
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  Bootstrap: siBootstrap,
  React: siReact,
  Python: siPython,
  Django: siDjango,
  'REST APIs': siSwagger,
  MySQL: siMysql,
  GitHub: siGithub,
  Claude: siAnthropic,
  Gemini: siGooglegemini,
  'Google Stitch': siGoogle,
  'Google Apps Script': siGoogleappsscript,
  Hostinger: siHostinger
};

const skillBrandColors = {
  HTML5: '#e34f26', CSS3: '#1572b6', JavaScript: '#c9a900', Bootstrap: '#7952b3',
  React: '#087ea4', Python: '#3776ab', Django: '#092e20', 'REST APIs': '#85ea2d',
  MySQL: '#4479a1', GitHub: '#24292f', Claude: '#c16645', Gemini: '#4285f4',
  'Google Stitch': '#4285f4', 'Google Apps Script': '#4285f4', Hostinger: '#673de6'
};

function SkillLogo({ name }) {
  const icon = skillBrandIcons[name];
  if (icon) return <svg viewBox="0 0 24 24" aria-hidden="true" style={{ color: skillBrandColors[name] }}><path fill="currentColor" d={icon.path} /></svg>;
  if (name === 'Database Design') return <Database size={20} strokeWidth={2.2} aria-hidden="true" />;
  if (name === 'Power BI') return <svg viewBox="0 0 24 24" aria-hidden="true" className="powerbi-logo"><path d="M3 13h4v8H3zm7-6h4v14h-4zm7-4h4v18h-4z" /></svg>;
  if (name === 'MS Excel') return <svg viewBox="0 0 24 24" aria-hidden="true" className="excel-logo"><path d="M4 3h16v18H4z" opacity=".18" /><path d="m7 7 5 10m0-10L7 17" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>;
  if (name === 'ChatGPT') return <span className="skill-logo-word chatgpt-logo">AI</span>;
  if (name === 'aaPanel') return <span className="skill-logo-word aapanel-logo">aa</span>;
  if (name.startsWith('AWS')) return <span className="skill-logo-word aws-logo">aws</span>;
  return null;
}

const themes = [
  { id: 'black', label: 'Black', colors: ['#080808', '#1b1b1b', '#d9d9d9'] },
  { id: 'white', label: 'White', colors: ['#f7f7f7', '#e9e9e9', '#333333'] },
  { id: 'purple', label: 'Purple', colors: ['#100d1c', '#1a1628', '#b778ff'] }
];

const profile = {
  name: 'Deebika D',
  role: 'Full Stack Developer',
  email: 'deebika02032005@gmail.com',
  phone: '+91 9543212577',
  linkedin: 'https://www.linkedin.com/in/deebika-d-a6a24b352/',
  github: 'https://github.com/Deebika0203',
  location: 'Thoothukudi, Tamil Nadu, India'
};

const skills = [
  { group: 'Frontend', icon: Code2, items: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'React'] },
  { group: 'Backend', icon: Terminal, items: ['Python', 'Django', 'REST APIs'] },
  { group: 'Database', icon: Database, items: ['MySQL', 'Database Design'] },
  { group: 'Tools & AI', icon: BrainCircuit, items: ['GitHub', 'Power BI', 'MS Excel', 'ChatGPT', 'Claude', 'Gemini', 'Google Stitch', 'Google Apps Script'] },
  { group: 'Deployment', icon: Layers3, items: ['Hostinger', 'aaPanel', 'AWS (learning)'] }
];

const projects = [
  { n: '01', title: 'Image to Emoji Translator', type: 'Image Processing', desc: 'A project that converts an input image into a suitable emoji representation using image-processing techniques.', tags: ['Python', 'Image Processing'], tone: 'peach', mark: '✺' },
  { n: '02', title: 'Bone Fracture Detection', type: 'AI / Computer Vision', desc: 'An AI-based project that analyzes bone X-ray images to help detect possible fractures.', tags: ['AI', 'Image Analysis'], tone: 'blue', mark: '⌁' },
  { n: '03', title: 'Quiz Web Application', type: 'Web Application', desc: 'An interactive quiz application where users can answer questions and view their scores.', tags: ['HTML', 'CSS', 'JavaScript'], tone: 'lime', mark: '？' },
  { n: '04', title: 'AI-Based Petcare Management', type: 'AI Integrated Web App', desc: 'A web application for managing pet profiles, appointments and pet-care services with AI-based chat features.', tags: ['Web App', 'AI Chat'], tone: 'lavender', mark: '♡' }
];

// Add local screenshot paths and real URLs here when they are available.
const projectLinks = {
  '01': { screenshot: '', githubUrl: '', demoUrl: '' },
  '02': { screenshot: '', githubUrl: '', demoUrl: '' },
  '03': { screenshot: '', githubUrl: '', demoUrl: '' },
  '04': { screenshot: '', githubUrl: '', demoUrl: '' }
};

const experience = [
  { role: 'Web Developer', company: 'Sage GFX Digital Solution', detail: 'Built 4 websites individually and contributed to 2 team projects, including a CRM and an attendance system. Worked on a live web project using React and Django; learning deployment with Hostinger, aaPanel and AWS.' },
  { role: 'Full Stack Developer Intern', company: 'Techvolt Software Private Limited', detail: 'Developed dynamic, responsive web applications using HTML5, CSS3, JavaScript, Bootstrap, Python and MySQL.' },
  { role: 'Full Stack Developer Intern', company: 'Hysas Technologies Private Limited', detail: 'Designed responsive front-end interfaces and built and maintained Python server-side APIs for data processing and client-server communication.' },
  { role: 'Full Stack Developer Intern', company: 'Postulate Info Tech Private Limited', detail: 'Created structured web pages and cross-browser compatible layouts with responsive styling and CSS animations.' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { const saved = localStorage.getItem('portfolio-theme'); return themes.some(item => item.id === saved) ? saved : 'purple'; }
    catch { return 'purple'; }
  });
  const [themeOpen, setThemeOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [contactStatus, setContactStatus] = useState({ type: 'idle', message: '' });
  const themeRef = useRef(null);
  const contactSubmittingRef = useRef(false);
  const contactEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || '/api/contact';
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Contact', '#contact']];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Storage can be unavailable in private contexts. */ }
  }, [theme]);

  useEffect(() => {
    const dismiss = event => { if (event.key === 'Escape') setThemeOpen(false); if (!themeRef.current?.contains(event.target)) setThemeOpen(false); };
    document.addEventListener('mousedown', dismiss);
    return () => document.removeEventListener('mousedown', dismiss);
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
        setShowBackTop(window.scrollY > 480);
      });
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const handleContactSubmit = async event => {
    event.preventDefault();
    if (contactSubmittingRef.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    contactSubmittingRef.current = true;
    setContactStatus({ type: 'loading', message: 'Sending your message…' });
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
          website: formData.get('website')
        })
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) throw new Error(result?.error || 'The email service could not confirm delivery.');
      form.reset();
      setContactStatus({ type: 'success', message: 'Your message was sent successfully.' });
    } catch (error) {
      setContactStatus({ type: 'error', message: error instanceof TypeError ? 'Could not reach the email service. Please try again or email Deebika directly.' : (error.message || 'Your message could not be sent. Please try again.') });
    } finally {
      contactSubmittingRef.current = false;
    }
  };

  return (
    <>
    <div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress})` }} /></div>
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <div className="topbar-inner">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">D.</span><span>DEEBIKA<span className="brand-dot">/</span>PORTFOLIO</span></a>
        <div className="header-actions">
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <div className="theme-picker" ref={themeRef}>
          <button className="theme-trigger" aria-label="Choose color theme" aria-expanded={themeOpen} aria-haspopup="true" onClick={() => setThemeOpen(!themeOpen)}><Palette size={18} /><span>Theme</span></button>
          {themeOpen && <div className="theme-menu" role="menu" aria-label="Color themes">
            {themes.map(item => <button className={`theme-option${theme === item.id ? ' selected' : ''}`} key={item.id} role="menuitemradio" aria-checked={theme === item.id} onClick={() => { setTheme(item.id); setThemeOpen(false); }}>
              <span className="theme-preview" aria-hidden="true">{item.colors.map(color => <i key={color} style={{ backgroundColor: color }} />)}</span><span>{item.label}</span>{theme === item.id && <Check className="theme-check" size={15} />}
            </button>)}
          </div>}
        </div>
        </div>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Deebika<span className="name-period">.</span><br /><span className="outline-text">D</span></h1>
            <div className="hero-role"><span className="role-line" /> Full Stack Developer <span className="role-plus">✳</span></div>
            <p className="hero-intro">I turn ideas into thoughtful digital experiences — from clean interfaces to reliable back-end systems.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowDown size={16} /></a>
              <a className="button button-quiet resume-button" href="/resume/deebika-resume.pdf" target="_blank" rel="noreferrer"><FileText size={16} /> View Resume</a>
              <a className="button button-quiet resume-button" href="/resume/deebika-resume.pdf" download="deebika-resume.pdf"><Download size={16} /> Download Resume</a>
            </div>
            <div className="hero-socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={23} /></a>
              <a href="https://github.com/Deebika0203" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile"><Github size={23} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={23} /></a>
              <span className="social-caption">CONNECT WITH ME</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract creative developer illustration">
            <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
            <div className="art-card card-back"><span>CREATIVE</span><span>✳</span></div>
            <div className="art-card card-front">
              <img className="profile-photo" src={profilePhoto} alt="Deebika D" />
              <div className="card-top"><span>DEEBIKA.D</span><span>✦ 2026</span></div>
              <div className="card-bottom"><span>CODE WITH<br />CURIOSITY</span><span className="mini-stamp">DEV<br />✳</span></div>
            </div>
            <div className="floating-chip chip-code"><Code2 size={16} /> &lt;code /&gt;</div>
            <div className="floating-chip chip-spark"><Sparkles size={17} /></div>
            <div className="art-caption">DESIGN • DEVELOP • DELIVER</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} /></a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-label"><span>01</span> / A LITTLE ABOUT ME</div>
          <div className="about-grid">
            <h2>Curious mind.<br /><em>Builder's heart.</em></h2>
            <div className="about-copy">
              <p className="large-copy">I'm a motivated Computer Science & Engineering graduate who enjoys learning, solving problems and bringing useful ideas to life through technology.</p>
              <p>My experience spans responsive front-end interfaces, Python back-end development, REST APIs and database integration. I value teamwork, clear communication and continuous improvement.</p>
              <div className="about-facts">
                <div><span className="fact-number">06</span><span>Websites built<br />individually / with a team</span></div>
                <div><span className="fact-number">04</span><span>Featured<br />projects</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-label"><span>02</span> / MY TOOLKIT</div>
          <div className="section-heading"><h2>Things I work <em>with.</em></h2><p>A growing toolkit for building useful, user-friendly applications.</p></div>
          <div className="skill-grid">
            {skills.map(({ group, icon: Icon, items }, i) => <article className="skill-card" key={group}>
              <div className="skill-card-head"><span className="skill-icon"><Icon size={20} /></span><span className="skill-index">0{i + 1}</span></div>
              <h3>{group}</h3><div className="skill-items">{items.map(item => <span className="skill-item" key={item}><span className="skill-logo"><SkillLogo name={item} /></span><span>{item}</span></span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <div className="section-label"><span>03</span> / SELECTED WORK</div>
          <div className="section-heading projects-heading"><h2>Ideas into <em>projects.</em></h2><p>A selection of academic and development work.</p></div>
          <div className="project-grid">
            {projects.map(p => {
              const links = projectLinks[p.n];
              return <article className={`project-card ${p.tone}`} key={p.n}>
                <div className={`project-visual${links.screenshot ? ' has-screenshot' : ' screenshot-placeholder'}`}>
                  {links.screenshot ? <img className="project-screenshot" src={links.screenshot} alt={`${p.title} screenshot`} loading="lazy" /> : <div className="project-placeholder-label"><span>PROJECT SCREENSHOT</span><strong>Screenshot needed</strong></div>}
                  <span className="project-number">{p.n} / PROJECT</span><span className="project-symbol" aria-hidden="true">{p.mark}</span><span className="project-type">{p.type}</span>
                </div>
                <div className="project-info"><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-list">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
                  <div className="project-actions">
                    {links.githubUrl ? <a className="project-action" href={links.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a> : <button className="project-action" type="button" disabled title="Add this project's GitHub URL in src/App.jsx"><Github size={15} /> GitHub</button>}
                    {links.demoUrl ? <a className="project-action" href={links.demoUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Live Demo</a> : <button className="project-action" type="button" disabled title="Add this project's live demo URL in src/App.jsx"><ExternalLink size={15} /> Live Demo</button>}
                  </div>
                </div>
              </article>;
            })}
          </div>
        </section>

        <section className="experience section-wrap section-block" id="experience">
          <div className="section-label"><span>04</span> / THE JOURNEY</div>
          <div className="section-heading"><h2>Learning by <em>doing.</em></h2><p>Professional experience and internships.</p></div>
          <div className="timeline">
            {experience.map((item, i) => <article className="timeline-item" key={item.company}>
              <div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div>
              <div className="timeline-content"><div className="timeline-meta"><BriefcaseBusiness size={15} /> EXPERIENCE</div><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.detail}</p></div>
            </article>)}
          </div>
        </section>

        <section className="credentials section-wrap section-block" id="certifications">
          <div className="section-label"><span>05</span> / CREDENTIALS</div>
          <div className="section-heading"><h2>Certifications &amp; <em>Achievements.</em></h2><p>Published work and professional credentials.</p></div>
          <div className="credential-grid">
            <article className="achievement-card"><div className="credential-icon"><Award size={24} /></div><div><span className="credential-kind">RESEARCH PUBLICATION</span><h3>AI-Based Petcare Management System</h3><p>ICRIT’26</p><span className="credential-date">2026</span></div></article>
            <article className="certificate-placeholder"><div className="credential-icon"><FileText size={24} /></div><div><span className="credential-kind">CERTIFICATES</span><h3>Certificate files not found</h3><p>Add certificate images or PDFs to display their title, issuing organization, date, and view/download links.</p></div></article>
          </div>
        </section>

        <section className="education section-wrap section-block">
          <div className="section-label"><span>06</span> / EDUCATION</div>
          <div className="education-list">
            <article className="education-card"><div className="education-icon"><GraduationCap size={28} /></div><div className="education-details"><p className="education-overline">2026 · ANNA UNIVERSITY</p><h3>Bachelor of Engineering – Computer Science and Engineering</h3><p>Dr G U Pope College of Engineering</p><p className="education-institution">Anna University</p></div><div className="education-score"><span>7.33</span><small>CGPA</small></div></article>
            <article className="education-card"><div className="education-icon"><GraduationCap size={28} /></div><div className="education-details"><p className="education-overline">2022 · HIGHER SECONDARY CERTIFICATE</p><h3>Higher Secondary Certificate (12th)</h3><p>Karapettai Nadar Girls Hr. Sec. School</p></div><div className="education-score"><span>56.8%</span><small>Percentage</small></div></article>
            <article className="education-card"><div className="education-icon"><GraduationCap size={28} /></div><div className="education-details"><p className="education-overline">2020 · SECONDARY SCHOOL LEAVING CERTIFICATE</p><h3>Secondary School Leaving Certificate (10th)</h3><p>Sakthi Vidyalaya Matriculation School</p></div><div className="education-score"><span>66%</span><small>Percentage</small></div></article>
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="section-label"><span>07</span> / SAY HELLO</div>
          <div className="contact-panel"><div className="contact-copy"><p className="contact-overline">HAVE A PROJECT IN MIND?</p><h2>Let's make<br /><em>something great.</em></h2><p>I'm open to entry-level opportunities and conversations about web development, full stack projects and AI-integrated applications.</p><a className="button button-light" href={`mailto:${profile.email}?subject=Hello%20Deebika`}>Send an email <Send size={16} /></a></div>
            <div className="contact-side">
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <label>Full Name<input name="name" type="text" autoComplete="name" required /></label>
                <label>Email Address<input name="email" type="email" autoComplete="email" required /></label>
                <label>Subject<input name="subject" type="text" required /></label>
                <label>Message<textarea name="message" rows="4" required /></label>
                <label className="contact-honeypot" aria-hidden="true">Website<input name="website" type="text" tabIndex="-1" autoComplete="off" /></label>
                <button className="button button-form" type="submit" disabled={contactStatus.type === 'loading'}>{contactStatus.type === 'loading' ? 'Sending…' : 'Send Message'} <Send size={16} /></button>
                {contactStatus.message && <p className={`form-status ${contactStatus.type}`} role={contactStatus.type === 'error' ? 'alert' : 'status'} aria-live="polite">{contactStatus.message}</p>}
              </form>
              <div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={18} /><span>{profile.email}</span><ArrowUpRight size={16} /></a><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><span className="contact-phone">☎</span><span>{profile.phone}</span><ArrowUpRight size={16} /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} /><span>LinkedIn profile</span><ArrowUpRight size={16} /></a><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} /><span>GitHub profile</span><ArrowUpRight size={16} /></a><div className="location-line"><MapPin size={18} /><span>{profile.location}</span></div></div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">D.</span><span>DEEBIKA<span className="brand-dot">/</span>PORTFOLIO</span></a><span>Designed with curiosity · © 2026 Deebika D & Developed By <b>KALANITHI A</b></span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
    {showBackTop && <button type="button" className="floating-back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={20} /></button>}
    </>
  );
}

export default App;
