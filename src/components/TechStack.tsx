import { Database, Network, Terminal, Unplug } from 'lucide-react'
import { SiPython, SiCplusplus, SiDjango, SiPostgresql, SiRedis, SiHtml5, SiTailwindcss, SiDocker, SiCelery, SiNginx, SiGunicorn, SiTermius, SiGit, SiGithub } from 'react-icons/si'
import { FaCss3Alt } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import type { Copy } from '../content'
import { Reveal } from './Motion'
type Tech = { name: string; icon?: IconType; logo?: string; color: string }
const groups: Tech[][] = [
  [{ name: 'Python', icon: SiPython, color: '#65a5d5' }, { name: 'C++', icon: SiCplusplus, color: '#6c9edb' }],
  [{ name: 'Django', icon: SiDjango, color: '#57bd99' }, { name: 'Django REST Framework', logo: 'drf', color: '#d37676' }, { name: 'REST API', icon: Network, color: '#b5a2ff' }, { name: 'WebSocket', icon: Unplug, color: '#8bacf3' }],
  [{ name: 'PostgreSQL', icon: SiPostgresql, color: '#71a9d1' }, { name: 'SQL', icon: Database, color: '#a4b4cc' }, { name: 'Redis', icon: SiRedis, color: '#ef6d6d' }],
  [{ name: 'HTML5', icon: SiHtml5, color: '#ed815c' }, { name: 'CSS3', icon: FaCss3Alt, color: '#7599f0' }, { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#53c9dc' }],
  [{ name: 'Docker', icon: SiDocker, color: '#68b8f6' }, { name: 'Docker Compose', icon: SiDocker, color: '#68b8f6' }, { name: 'Celery', icon: SiCelery, color: '#9bbf6c' }, { name: 'Nginx', icon: SiNginx, color: '#78bd74' }, { name: 'Gunicorn', icon: SiGunicorn, color: '#8ab578' }, { name: 'SSH', icon: Terminal, color: '#b9a4ec' }, { name: 'Termius', icon: SiTermius, color: '#79b4e8' }, { name: 'Git', icon: SiGit, color: '#ed806a' }, { name: 'GitHub', icon: SiGithub, color: 'var(--text)' }],
]
export function TechStack({ t }: { t: Copy }) {
  return <section className="section container" id="stack" tabIndex={-1} aria-labelledby="stack-title">
    <Reveal><div className="section-heading"><div><p className="eyebrow">{t.stackEyebrow}</p><h2 id="stack-title">{t.stackTitle}</h2></div><p className="section-intro">{t.stackIntro}</p></div></Reveal>
    <div className="stack-grid">{groups.map((group, i) => <Reveal key={t.categories[i]} className={`stack-group stack-group-${i}`} delay={i * 0.04}><div className="stack-group-heading"><span className="mono">0{i + 1}</span><h3>{t.categories[i]}</h3></div><div className="tech-list">{group.map(tech => <div className="tech" key={tech.name}>{tech.logo ? <span className="drf-logos"><img className="drf-dark" src={`${import.meta.env.BASE_URL}logos/drf-dark.png`} width="48" height="27" alt="" /><img className="drf-light" src={`${import.meta.env.BASE_URL}logos/drf-light.png`} width="48" height="27" alt="" /></span> : tech.icon && <tech.icon size={27} style={{ color: tech.color }} aria-hidden="true" />}<span>{tech.name}</span></div>)}</div></Reveal>)}</div>
    <Reveal><div className="extra-skills">{t.extra.map((skill, i) => <span key={skill}><span className="plus">+</span>{skill}{i < 3 && <span className="extra-divider" />}</span>)}</div><p className="protocol-note">{t.protocolNote}</p></Reveal>
  </section>
}
