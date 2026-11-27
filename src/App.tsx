import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownToLine, ArrowUp, ArrowUpRight, Braces, Check, Copy as CopyIcon, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react'
import { SiGithub, SiPython, SiDjango, SiDocker, SiPostgresql } from 'react-icons/si'
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { copy, htmlLang, locales, profile } from './content'
import type { Locale } from './content'
import { Header } from './components/Header'
import { CodeEditor } from './components/CodeEditor'
import { TechStack } from './components/TechStack'
import { Projects } from './components/Projects'
import { Magnetic, Reveal, Spotlight } from './components/Motion'

function saved(key: string) { try { return localStorage.getItem(key) } catch { return null } }
function remember(key: string, value: string) { try { localStorage.setItem(key, value) } catch { /* Settings still work when storage is blocked. */ } }
function initialLocale(): Locale {
  const query = new URLSearchParams(window.location.search).get('lang')
  const value = query || saved('yusuf-locale')
  return locales.includes(value as Locale) ? value as Locale : 'ru'
}
function App() {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [theme, setTheme] = useState(() => saved('yusuf-theme') === 'light' ? 'light' : 'dark')
  const [toast, setToast] = useState('')
  const [copied, setCopied] = useState<string | null>(null)
  const t = copy[locale]
  const reduced = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const editorY = useTransform(scrollYProgress, [0, 1], [0, 55])
  const cv = `${import.meta.env.BASE_URL}cv/yusuf-safarzoda-${locale}.pdf`
  useEffect(() => {
    document.documentElement.lang = htmlLang[locale]
    document.title = 'Yusuf Safarzoda — Python Backend Developer'
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.seo)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.seo)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', t.seo)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', { ru: 'ru_RU', en: 'en_US', tj: 'tg_TJ' }[locale])
    remember('yusuf-locale', locale)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', locale)
    window.history.replaceState({}, '', url)
  }, [locale, t.seo])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0b10' : '#f6f5fa')
    remember('yusuf-theme', theme)
  }, [theme])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => { setToast(''); setCopied(null) }, 3500)
    return () => clearTimeout(timer)
  }, [toast, copied])
  async function copyContact(value: string) {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value)
      else {
        const input = document.createElement('textarea')
        input.value = value; input.style.position = 'fixed'; input.style.opacity = '0'; input.setAttribute('aria-hidden', 'true')
        const active = document.activeElement as HTMLElement | null
        document.body.append(input); input.select()
        const ok = document.execCommand('copy'); input.remove(); active?.focus()
        if (!ok) throw new Error('Copy unavailable')
      }
      setCopied(value); setToast(`${t.copied}: ${value}`)
    } catch { setCopied(null); setToast(t.copyFail) }
  }
  return <MotionConfig reducedMotion="user">
    <Header t={t} locale={locale} onLocale={setLocale} theme={theme} onTheme={() => setTheme(v => v === 'dark' ? 'light' : 'dark')} />
    <main id="main" tabIndex={-1}>
      <section className="hero container" id="top" ref={heroRef} aria-labelledby="hero-title" onMouseMove={e => {
        if (reduced) return
        const box = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--cursor-x', `${e.clientX - box.left}px`)
        e.currentTarget.style.setProperty('--cursor-y', `${e.clientY - box.top}px`)
      }}>
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-grid">
          <div className="hero-copy"><Reveal><div className="hero-location"><MapPin size={13} /><span>{t.location}</span><span className="location-line" /></div></Reveal>
            <Reveal delay={0.08}><h1 id="hero-title">Yusuf<br />Safarzoda<span className="accent">.</span></h1></Reveal>
            <Reveal delay={0.16}><p className="hero-role"><span className="role-bracket">[</span>{t.heroRole}<span className="role-bracket">]</span></p><p className="hero-description"><strong>{t.heroLead}</strong><br />{t.heroSub}</p></Reveal>
            <Reveal delay={0.24}><div className="hero-buttons"><Magnetic><a className="button button-primary" href="#projects">{t.seeProjects}<ArrowUpRight size={18} /></a></Magnetic><Magnetic><a className="button button-secondary" href={cv} download>{t.download}<ArrowDownToLine size={16} /></a></Magnetic></div><p className="cv-hint">{t.pdfLabel}</p></Reveal>
          </div>
          <motion.div className="hero-code" style={{ y: reduced ? 0 : editorY }}><Reveal delay={0.28}><CodeEditor t={t} /></Reveal></motion.div>
        </div>
        <div className="hero-bottom"><a href="#about"><span className="scroll-circle"><ArrowDown size={15} /></span>{t.scroll}</a><div className="hero-stack" aria-label="Python, Django, PostgreSQL, Docker"><SiPython aria-hidden="true" /><span>Python</span><i /><SiDjango aria-hidden="true" /><span>Django</span><i /><SiPostgresql aria-hidden="true" /><span>PostgreSQL</span><i /><SiDocker aria-hidden="true" /><span>Docker</span></div><span className="hero-year mono">PORTFOLIO / 2026</span></div>
      </section>
      <section className="section container about-section" id="about" tabIndex={-1} aria-labelledby="about-title">
        <Reveal><p className="eyebrow">{t.aboutEyebrow}</p><h2 id="about-title">{t.aboutTitle}</h2></Reveal>
        <div className="about-grid"><Reveal className="about-story"><p className="large-copy">{t.aboutText}</p><p>{t.aboutMore}</p><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer"><SiGithub size={17} aria-hidden="true" />@safarzoda321<ArrowUpRight size={16} /></a><div className="about-facts"><div><strong>16<span> /</span></strong><span>{t.age}</span></div><div className="location-fact"><MapPin size={18} /><span>{t.based}</span></div></div></Reveal>
          <Reveal delay={0.1}><Spotlight className="approach-card"><div className="card-small-label"><Sparkles size={15} />{t.approach}</div><div className="orbital-art" aria-hidden="true"><div /><div /><Braces size={34} strokeWidth={1.2} /><span /></div><h3>{t.approachTitle}</h3><p>{t.approachText}</p><span className="card-corner mono">01.01</span></Spotlight></Reveal>
        </div>
      </section>
      <TechStack t={t} />
      <Projects t={t} />
      <section className="section container learning-section" id="education" tabIndex={-1} aria-labelledby="learning-title"><Reveal><p className="eyebrow">{t.learningEyebrow}</p></Reveal><div className="learning-grid"><Reveal><h2 id="learning-title">{t.learningTitle}</h2><p className="learning-description">{t.learningText}</p><div className="education-card"><span className="education-icon"><GraduationCap size={27} strokeWidth={1.5} /></span><div><span className="small-label">{t.educationLabel}</span><h3>{t.education}</h3><p>{t.educationNote}</p></div><ArrowUpRight size={20} aria-hidden="true" /></div></Reveal><Reveal delay={0.1}><div className="languages-card"><h3>{t.languagesTitle}<span className="mono">Aa</span></h3>{t.languages.map((language, i) => <div className="language-row" key={language}><span className="language-code mono">{['TJ', 'RU', 'EN'][i]}</span><span>{language}</span><span className="language-level">{t.levels[i]}</span></div>)}</div></Reveal></div></section>
      <section className="section contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title"><div className="container"><Reveal><p className="eyebrow">{t.contactEyebrow}</p></Reveal><div className="contact-grid"><Reveal><h2 id="contact-title">{t.contactTitle}<span className="contact-dot" /></h2><p className="contact-description">{t.contactText}</p><Magnetic className="inline-flex"><a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={17} />{t.write}<ArrowUpRight size={18} /></a></Magnetic></Reveal><Reveal delay={0.12}><div className="contact-links">
        {[{ label: t.email, value: profile.email, href: `mailto:${profile.email}`, aria: t.copyEmail }, { label: t.phone, value: profile.phone, href: `tel:${profile.phoneUri}`, aria: t.copyPhone }].map(contact => <div className="contact-row" key={contact.value}><div><span className="small-label">{contact.label}</span><a href={contact.href}>{contact.value}</a></div><button type="button" className="icon-button copy-button" aria-label={contact.aria} onClick={() => void copyContact(contact.value)}>{copied === contact.value ? <Check size={18} /> : <CopyIcon size={18} />}</button></div>)}
        <div className="contact-row"><div><span className="small-label">{t.social}</span><a href={profile.github} target="_blank" rel="noopener noreferrer"><SiGithub size={20} aria-hidden="true" />safarzoda321<ArrowUpRight size={17} /></a></div></div>
        <a className="contact-download" href={cv} download><div className="pdf-icon">PDF</div><div><strong>{t.contactCv}</strong><span>{t.contactCvText}</span></div><ArrowDownToLine size={20} /></a>
      </div></Reveal></div></div></section>
    </main>
    <footer className="container footer"><a href="#top" className="brand"><span className="brand-mark">y<span>.</span></span><span className="sr-only">{t.back}</span></a><p>© {new Date().getFullYear()} Yusuf Safarzoda<span>{t.footer}</span></p><a className="back-top" href="#top">{t.back}<ArrowUp size={15} /></a></footer>
    <div className={`toast ${toast ? 'visible' : ''}`} role="status" aria-live="polite" aria-atomic="true">{toast && <><Check size={16} />{toast}</>}</div>
  </MotionConfig>
}
export default App
