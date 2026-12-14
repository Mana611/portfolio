import { useEffect, useRef, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '../hooks'
import { certs, education, experience, learning, profile, projects, skills } from '../data'

type Line = { id: number; kind: 'in' | 'out'; body: ReactNode }

const PROMPT = `${profile.handle}@portfolio:~$`

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function run(cmd: string, toggleTheme: () => void): ReactNode | 'clear' {
  const [name, ...args] = cmd.trim().split(/\s+/)
  switch (name.toLowerCase()) {
    case '':
      return null
    case 'help':
      return (
        <div className="t-grid">
          {[
            ['whoami', 'who I am'],
            ['about', 'short summary'],
            ['projects', 'featured projects'],
            ['experience', 'where I have worked'],
            ['skills', 'tools & languages'],
            ['certs', 'certifications'],
            ['education', 'degree'],
            ['contact', 'how to reach me'],
            ['resume', 'open my CV (PDF)'],
            ['theme', 'toggle light / dark'],
            ['goto <section>', 'scroll to a section'],
            ['clear', 'clear the screen'],
          ].map(([c, d]) => (
            <div key={c} className="t-row">
              <span className="t-cmd">{c}</span>
              <span className="t-dim">{d}</span>
            </div>
          ))}
        </div>
      )
    case 'whoami':
      return (
        <>
          <span className="t-ok">{profile.name}</span> — {profile.role}
          <br />
          <span className="t-dim">{profile.location} · {profile.status}</span>
        </>
      )
    case 'about':
      return profile.summary
    case 'projects':
    case 'ls':
      return (
        <>
          {projects.map((p) => (
            <div key={p.id}>
              <span className="t-dir">{p.id}/</span> <span className="t-dim">— {p.kicker}</span>
            </div>
          ))}
          <span className="t-dim">tip: goto projects</span>
        </>
      )
    case 'experience':
      return experience.map((e) => (
        <div key={e.role}>
          <span className="t-warn">[{e.start}]</span> {e.role} <span className="t-dim">@ {e.org}</span>
        </div>
      ))
    case 'skills':
      return skills.map((s) => (
        <div key={s.group}>
          <span className="t-dir">{s.group}:</span> {s.items.join(', ')}
        </div>
      ))
    case 'certs':
      return (
        <>
          {certs.slice(0, 5).map((c) => (
            <div key={c.title}>
              <span className="t-ok">✓</span> {c.title} <span className="t-dim">({c.issuer})</span>
            </div>
          ))}
          {learning.map((l) => (
            <div key={l.title}>
              <span className={l.progress === 100 ? 't-ok' : 't-warn'}>{l.progress === 100 ? '✓' : '…'}</span> {l.title}{' '}
              <span className="t-dim">({l.status}{l.progress < 100 ? ` ${l.progress}%` : ''})</span>
            </div>
          ))}
          <span className="t-dim">+ {certs.length - 5} more — goto certifications</span>
        </>
      )
    case 'education':
      return (
        <>
          {education.degree}
          <br />
          <span className="t-dim">{education.school} · {education.period} · CGPA {education.gpa}</span>
        </>
      )
    case 'contact':
      return (
        <>
          <div>email    <a href={`mailto:${profile.email}`}>{profile.email}</a></div>
          <div>linkedin <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin.replace('https://www.', '')}</a></div>
          <div>github   <a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace('https://', '')}</a></div>
        </>
      )
    case 'resume':
    case 'cv':
      window.open(profile.cv, '_blank', 'noopener')
      return <span className="t-ok">opening {profile.cv.slice(1)} …</span>
    case 'theme':
      toggleTheme()
      return <span className="t-ok">theme toggled</span>
    case 'goto': {
      const target = (args[0] || '').toLowerCase()
      const ids = ['about', 'experience', 'projects', 'skills', 'certifications', 'contact']
      const hit = ids.find((i) => i.startsWith(target) && target)
      if (!hit) return <span className="t-err">goto: choose one of {ids.join(', ')}</span>
      go(hit)
      return <span className="t-ok">→ #{hit}</span>
    }
    case 'sudo':
      return <span className="t-err">{profile.handle} is not in the sudoers file. This incident will be reported. 🙂</span>
    case 'clear':
      return 'clear'
    default:
      return <span className="t-err">command not found: {name}. Type <b>help</b>.</span>
  }
}

export function Terminal({ toggleTheme }: { toggleTheme: () => void }) {
  const [lines, setLines] = useState<Line[]>([
    { id: 0, kind: 'out', body: <span className="t-dim">Interactive shell. Type <b>help</b> to list commands.</span> },
  ])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [hIdx, setHIdx] = useState(-1)
  const nextId = useRef(1)
  const screen = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const touched = useRef(false)
  const submitRef = useRef<(cmd: string) => void>(() => {})

  // The first time the terminal scrolls into view, type and run `whoami` so visitors see it working.
  // Stops as soon as the visitor interacts with it.
  useEffect(() => {
    const el = root.current
    if (!el || !('IntersectionObserver' in window)) return
    const timers: number[] = []
    const demo = 'whoami'
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        if (prefersReducedMotion()) {
          if (!touched.current) submitRef.current(demo)
          return
        }
        for (let i = 1; i <= demo.length; i++) {
          timers.push(window.setTimeout(() => !touched.current && setValue(demo.slice(0, i)), 500 + i * 110))
        }
        timers.push(window.setTimeout(() => !touched.current && submitRef.current(demo), 500 + demo.length * 110 + 350))
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight })
  }, [lines])

  const submit = (cmd: string) => {
    const out = run(cmd, toggleTheme)
    if (out === 'clear') {
      setLines([])
    } else {
      const add: Line[] = [{ id: nextId.current++, kind: 'in', body: cmd }]
      if (out !== null) add.push({ id: nextId.current++, kind: 'out', body: out })
      setLines((l) => [...l, ...add])
    }
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 50))
    setHIdx(-1)
    setValue('')
  }
  useEffect(() => {
    submitRef.current = submit
  })

  return (
    <div
      className="term"
      ref={root}
      onPointerDown={() => { touched.current = true }}
      onKeyDown={() => { touched.current = true }}
      onClick={() => input.current?.focus()}
    >
      <div className="term-bar">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="term-title">{profile.handle}@portfolio — zsh</span>
      </div>
      <div className="term-screen" ref={screen} aria-live="polite">
        {lines.map((l) =>
          l.kind === 'in' ? (
            <div key={l.id} className="t-line">
              <span className="t-prompt">{PROMPT}</span> {l.body}
            </div>
          ) : (
            <div key={l.id} className="t-out">{l.body}</div>
          ),
        )}
        <form
          className="t-line t-input"
          onSubmit={(e) => {
            e.preventDefault()
            submit(value)
          }}
        >
          <label htmlFor="term-in" className="t-prompt">{PROMPT}</label>
          <input
            id="term-in"
            ref={input}
            value={value}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp' && history.length) {
                e.preventDefault()
                const i = Math.min(hIdx + 1, history.length - 1)
                setHIdx(i)
                setValue(history[i])
              } else if (e.key === 'ArrowDown') {
                e.preventDefault()
                const i = hIdx - 1
                setHIdx(Math.max(i, -1))
                setValue(i >= 0 ? history[i] : '')
              }
            }}
          />
        </form>
      </div>
      <div className="term-chips">
        {['whoami', 'projects', 'skills', 'certs', 'contact', 'help'].map((c) => (
          <button key={c} type="button" onClick={(e) => { e.stopPropagation(); submit(c) }}>
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
