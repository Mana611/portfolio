import { useEffect, useState, type ReactNode } from 'react'
import {
  beyond, certs, education, experience, learning, profile, projects, recognition, skills, stats, tools,
  type Cert,
} from './data'
import { prefersReducedMotion, useReveal, useTheme, useTyped } from './hooks'
import { Terminal } from './components/Terminal'
import { ForensicsFlow, NetworkMap } from './components/Visuals'
import {
  Close, Download, External, GitHub, LinkedIn, Lock, Mail, Menu, Moon, Pin, Sun,
} from './components/Icons'

/** Renders **bold** spans inside a plain-text bullet. */
const rich = (text: string) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

const NAV = [
  ['about', 'about'],
  ['experience', 'experience'],
  ['projects', 'projects'],
  ['skills', 'skills'],
  ['certifications', 'certs'],
  ['contact', 'contact'],
] as const

function Nav({ theme, toggle }: { theme: string; toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      let cur = ''
      for (const [id] of NAV) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={'nav' + (scrolled ? ' scrolled' : '')}>
      <div className="wrap nav-in">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-sym">~/</span>{profile.handle}
          <span className="cursor" aria-hidden="true" />
        </a>
        <nav className={'links' + (open ? ' open' : '')} aria-label="Main">
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
              <span className="num">0{i + 1}.</span>{label}
            </a>
          ))}
          <a href={profile.cv} target="_blank" rel="noreferrer" className="btn btn-sm">
            <Download size={15} /> CV
          </a>
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <button type="button" className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

const BOOT = [
  ['ok', 'loading profile ........ manaye.workie'],
  ['ok', 'mounting /projects ...... 2 featured, 5 tools'],
  ['ok', `verifying certificates .. ${certs.length + recognition.length} found`],
  ['info', 'status ................. open to work'],
] as const

function Hero() {
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? BOOT.length : 0))
  useEffect(() => {
    if (shown >= BOOT.length) return
    const t = window.setTimeout(() => setShown((s) => s + 1), shown === 0 ? 350 : 380)
    return () => window.clearTimeout(t)
  }, [shown])
  const typed = useTyped(profile.role, 28, 1900)

  return (
    <section className="hero wrap" id="top">
      <div className="hero-text">
        <div className="boot" aria-hidden="true">
          <div className="t-line"><span className="t-prompt">{profile.handle}@portfolio:~$</span> ./init --profile</div>
          {BOOT.slice(0, shown).map(([k, t]) => (
            <div key={t} className="boot-line">
              <span className={k === 'ok' ? 'tag-ok' : 'tag-info'}>[{k === 'ok' ? ' OK ' : 'INFO'}]</span> {t}
            </div>
          ))}
        </div>
        <h1 className="name">
          <span className="name-small">Hi, I&apos;m</span>
          {profile.name}<span className="accent">.</span>
        </h1>
        <p className="role mono">
          <span className="accent">&gt;</span> {typed}
          <span className="cursor" aria-hidden="true" />
          <span className="sr-only">{profile.role}</span>
        </p>
        <p className="lead">{profile.summary}</p>
        <div className="cta">
          <a className="btn" href={profile.cv} target="_blank" rel="noreferrer"><Download size={16} /> Download CV</a>
          <a className="btn btn-ghost" href="#projects">View projects</a>
          <div className="socials">
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHub /></a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
          </div>
        </div>
      </div>

      <div className="badge">
        <div className="badge-top mono">
          <span>ID://{profile.handle}</span>
          <span className="live"><i /> online</span>
        </div>
        <div className="photo">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={640} height={640} />
          <span className="scan" aria-hidden="true" />
          <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
        </div>
        <dl className="badge-meta mono">
          <div><dt>level</dt><dd>student · B.Sc. IS Security</dd></div>
          <div><dt>location</dt><dd>{profile.location}</dd></div>
          <div><dt>focus</dt><dd>{profile.focus.slice(0, 2).join(' · ')}</dd></div>
          <div><dt>status</dt><dd className="accent">seeking internship</dd></div>
        </dl>
      </div>
    </section>
  )
}

function Section({ id, index, title, cmd, children }: { id: string; index: string; title: string; cmd: string; children: ReactNode }) {
  const ref = useReveal<HTMLElement>()
  return (
    <section id={id} ref={ref} className="section reveal">
      <div className="wrap">
        <header className="sec-head">
          <p className="sec-cmd mono"><span className="t-prompt">$</span> {cmd}</p>
          <h2><span className="sec-num mono">{index}</span>{title}</h2>
        </header>
        {children}
      </div>
    </section>
  )
}

function About({ toggleTheme }: { toggleTheme: () => void }) {
  return (
    <Section id="about" index="01" title="About" cmd="cat about.md">
      <div className="about">
        <div className="about-text">
          <p>
            I&apos;m a final-year <strong>Information System Security</strong> student at the University of Dubai. I like
            security work that ends in something a defender can use: a hardening report, a detection rule,
            a network map with the risky services marked, or a forensic timeline where every conclusion points back
            to evidence.
          </p>
          <p>
            This summer I spent three months in cybersecurity R&amp;D at <strong>EZELINK Telecom</strong>. I automated
            Linux hardening audits, built SSH attack detection, assessed web apps and deployed a SIEM. At university
            I work on AI-assisted security systems, always scoped to authorized labs and always with a human in the loop.
          </p>
          <div className="stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat-v mono">{s.value}</span>
                <span className="stat-l">{s.label}</span>
              </div>
            ))}
          </div>
          <ul className="focus mono">
            {profile.focus.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
        <Terminal toggleTheme={toggleTheme} />
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience" index="02" title="Experience" cmd="tail -n 20 /var/log/career.log">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role} className="tl-item">
            <div className="tl-meta mono">
              <span className="tl-date">{e.period}</span>
              <span className={`pill pill-${e.tag}`}>{e.tag}</span>
            </div>
            <div className="card tl-card">
              <h3>{e.role} <span className="at">@ {e.org}</span></h3>
              <ul className="ticks">
                {e.points.map((p) => <li key={p}>{rich(p)}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" index="03" title="Projects" cmd="ls -l ~/projects --featured">
      <div className="projects">
        {projects.map((p, i) => (
          <article key={p.id} className={'card project' + (i % 2 ? ' flip' : '')}>
            <div className="p-visual">
              <div className="p-visual-bar mono">
                <span>{p.visual === 'network' ? 'netmap.svg' : 'pipeline.svg'}</span>
                <span className="dim">illustrative</span>
              </div>
              {p.visual === 'network' ? <NetworkMap /> : <ForensicsFlow />}
              <ul className="p-high mono">
                {p.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
            <div className="p-body">
              <p className="p-ctx mono">{p.context}</p>
              <h3 className="p-title">{p.title}</h3>
              <p className="p-kicker">{p.kicker}</p>
              <p>{p.summary}</p>
              {p.role && <p className="p-role"><span className="mono accent">role://</span> {p.role}</p>}
              <ul className="ticks">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              {p.quote && <blockquote>“{p.quote}”</blockquote>}
              <div className="tags">
                {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
              </div>
              <p className="p-repo mono"><Lock size={14} /> {p.repo}. Walkthrough available on request.</p>
            </div>
          </article>
        ))}
      </div>

      <h3 className="sub mono"><span className="accent">#</span> internship tooling</h3>
      <div className="tools">
        {tools.map((t) => (
          <div key={t.name} className="card tool">
            <p className="tool-name mono">./{t.name}</p>
            <h4>{t.title}</h4>
            <p>{t.desc}</p>
            <div className="tags">
              {t.stack.map((s) => <span key={s} className="tag tag-sm">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" index="04" title="Skills" cmd="tree ~/skills">
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="card skill-group">
            <p className="mono skill-head"><span className="accent">▸</span> {g.group}/</p>
            <ul>
              {g.items.map((s, i) => (
                <li key={s} className="mono"><span className="dim">{i === g.items.length - 1 ? '└──' : '├──'}</span> {s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function CertCard({ c, onOpen }: { c: Cert; onOpen: (c: Cert) => void }) {
  return (
    <div className={'card cert' + (c.featured ? ' featured' : '')}>
      {c.image && (
        <button type="button" className="cert-img" onClick={() => onOpen(c)} aria-label={`View certificate: ${c.title}`}>
          <img src={c.image} alt="" loading="lazy" />
        </button>
      )}
      <div className="cert-body">
        <h4>{c.title}</h4>
        <p className="mono dim">{c.issuer} · {c.date}</p>
        {c.verify && (
          <a className="verify mono" href={c.verify} target="_blank" rel="noreferrer">
            verify <External size={13} />
          </a>
        )}
      </div>
    </div>
  )
}

function Certifications() {
  const [open, setOpen] = useState<Cert | null>(null)
  const [showOther, setShowOther] = useState(false)
  const core = certs.filter((c) => !c.other)
  const other = certs.filter((c) => c.other)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <Section id="certifications" index="05" title="Certifications & learning" cmd="gpg --verify certs/*">
      <div className="learning">
        {learning.map((l) => (
          <div key={l.title} className="card learn">
            <div className="learn-top">
              <span>{l.title}</span>
              <span className={'mono ' + (l.progress === 100 ? 'accent' : 'warn')}>{l.status}</span>
            </div>
            <div className="bar" role="progressbar" aria-valuenow={l.progress} aria-valuemin={0} aria-valuemax={100} aria-label={l.title}>
              <span style={{ width: `${l.progress}%` }} className={l.progress === 100 ? '' : 'partial'} />
            </div>
          </div>
        ))}
      </div>
      <div className="certs certs-core">
        {core.map((c) => <CertCard key={c.title} c={c} onOpen={setOpen} />)}
      </div>
      {other.length > 0 && (
        <>
          <button
            type="button"
            className="more-btn mono"
            onClick={() => setShowOther((v) => !v)}
            aria-expanded={showOther}
            aria-controls="other-certs"
          >
            <span className="accent">{showOther ? '−' : '+'}</span> {showOther ? 'hide' : 'show'} other coursework ({other.length})
            <span className="dim"> · python, databases, web & mobile development</span>
          </button>
          {showOther && (
            <div className="certs certs-other" id="other-certs">
              {other.map((c) => <CertCard key={c.title} c={c} onOpen={setOpen} />)}
            </div>
          )}
        </>
      )}
      <h3 className="sub mono"><span className="accent">#</span> recognition</h3>
      <div className="certs certs-3">
        {recognition.map((c) => <CertCard key={c.title} c={c} onOpen={setOpen} />)}
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.title} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={open.image} alt={`Certificate: ${open.title}`} />
            <figcaption className="mono">
              <span>{open.title} · {open.issuer}{open.note ? ` · ${open.note}` : ''}</span>
              <button type="button" className="icon-btn" onClick={() => setOpen(null)} aria-label="Close" autoFocus><Close /></button>
            </figcaption>
          </figure>
        </div>
      )}
    </Section>
  )
}

function EducationBeyond() {
  const ref = useReveal<HTMLElement>()
  return (
    <section ref={ref} className="section reveal">
      <div className="wrap edu-grid">
        <div>
          <header className="sec-head">
            <p className="sec-cmd mono"><span className="t-prompt">$</span> cat education.txt</p>
            <h2><span className="sec-num mono">06</span>Education</h2>
          </header>
          <div className="card edu">
            <p className="mono dim">{education.period}</p>
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
            <div className="gpa">
              <span className="mono gpa-v">{education.gpa}</span>
              <span className="mono dim">/ 4.00 CGPA</span>
            </div>
          </div>
        </div>
        <div>
          <header className="sec-head">
            <p className="sec-cmd mono"><span className="t-prompt">$</span> uptime --outside-the-terminal</p>
            <h2><span className="sec-num mono">07</span>Beyond the keyboard</h2>
          </header>
          <div className="beyond">
            {beyond.map((b) => (
              <div key={b.title} className="card beyond-item">
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <Section id="contact" index="08" title="Get in touch" cmd="ssh hello@manaye">
      <div className="contact card">
        <div>
          <p className="contact-lead">
            I&apos;m looking for <strong>cybersecurity internships and entry-level roles</strong> in SOC, vulnerability
            management, AppSec or network security. If you have a role, a project or a question, my inbox is open.
          </p>
          <div className="cta">
            <a className="btn" href={`mailto:${profile.email}`}><Mail size={16} /> Say hello</a>
            <button type="button" className="btn btn-ghost mono" onClick={copy}>
              {copied ? 'copied ✓' : profile.email}
            </button>
          </div>
        </div>
        <ul className="contact-list mono">
          <li><Mail size={16} /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><LinkedIn size={16} /><a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/mana611</a></li>
          <li><GitHub size={16} /><a href={profile.github} target="_blank" rel="noreferrer">github.com/Mana611</a></li>
          <li><Pin size={16} /><span>{profile.location}</span></li>
        </ul>
      </div>
    </Section>
  )
}

export default function App() {
  const [theme, toggle] = useTheme()
  return (
    <>
      <a href="#about" className="skip">Skip to content</a>
      <div className="bg" aria-hidden="true" />
      <Nav theme={theme} toggle={toggle} />
      <main>
        <Hero />
        <About toggleTheme={toggle} />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <EducationBeyond />
        <Contact />
      </main>
      <footer className="footer wrap mono">
        <span>© 2026 {profile.name}</span>
        <span className="dim">built with React · deployed on Vercel · no trackers</span>
        <a href="#top">↑ top</a>
      </footer>
    </>
  )
}
