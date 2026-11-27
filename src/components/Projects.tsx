import { ArrowUpRight, Check, ChevronDown, GitBranch, LockKeyhole, ShoppingBag } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import type { Copy } from '../content'
import { profile } from '../content'
import { Reveal, Spotlight } from './Motion'
export function Projects({ t }: { t: Copy }) {
  return <section className="section projects-section" id="projects" tabIndex={-1} aria-labelledby="projects-title"><div className="container">
    <Reveal><div className="section-heading"><div><p className="eyebrow">{t.projectsEyebrow}</p><h2 id="projects-title">{t.projectsTitle}</h2></div><div className="section-intro"><p>{t.projectsIntro}</p><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">{t.githubAll}<ArrowUpRight size={17} /></a></div></div></Reveal>
    <div className="project-grid">
      <Reveal><Spotlight className="project-card market-card">
        <div className="project-art market-art" aria-hidden="true"><div className="art-grid" /><div className="schema-row schema-top"><span><GitBranch size={13} />users</span><span>shops</span></div><div className="schema-lines" /><div className="market-symbol"><ShoppingBag size={42} strokeWidth={1.1} /><span className="mono">marketplace.api</span></div><div className="schema-row schema-bottom"><span>products</span><span>orders</span><span>cart</span></div><span className="art-number">01</span></div>
        <div className="project-content"><div className="project-meta"><span>{t.educational}</span><span className="verified"><span className="status-dot" />{t.verified}</span></div><h3>Marketplace<span>↗</span></h3><p>{t.marketDesc}</p><div className="project-tags"><span>Python</span><span>Django REST</span><span>SQLite</span><span>Docker</span></div>
          <details className="project-details"><summary>{t.details}<ChevronDown size={16} /></summary><div><ul>{t.marketFeatures.map(feature => <li key={feature}><Check size={14} />{feature}</li>)}</ul><p>{t.marketArch}</p><p className="muted">{t.marketCaveat}</p><a className="source-link" href={`${profile.marketplace}/tree/158feb32b4387b7aa6fc81e5c9f2708577d19df1`} target="_blank" rel="noopener noreferrer">{t.sourceNote}<ArrowUpRight size={13} /></a></div></details>
          <a className="project-link" href={profile.marketplace} target="_blank" rel="noopener noreferrer"><SiGithub size={18} aria-hidden="true" />{t.source}<ArrowUpRight size={18} /></a>
        </div>
      </Spotlight></Reveal>
      <Reveal delay={0.1}><Spotlight className="project-card quiz-card">
        <div className="project-art quiz-art" aria-hidden="true"><div className="art-grid" /><div className="quiz-paper paper-back" /><div className="quiz-paper"><span className="quiz-question">Q<span>.</span></span><div className="quiz-choice"><i /><b /></div><div className="quiz-choice selected"><i><Check size={10} /></i><b /></div><div className="quiz-choice"><i /><b /></div></div><span className="quiz-orbit" /><span className="art-number">02</span></div>
        <div className="project-content"><div className="project-meta"><span>{t.educational}</span><span className="unavailable"><LockKeyhole size={12} />{t.unavailable}</span></div><h3>Quiz Platform<span>↗</span></h3><p>{t.quizDesc}</p><p className="quiz-notice">{t.quizCaveat}</p><span className="quiz-foot">{t.quizFoot}</span><a className="project-link" href={profile.quiz} target="_blank" rel="noopener noreferrer"><SiGithub size={18} aria-hidden="true" />{t.source}<ArrowUpRight size={18} /></a></div>
      </Spotlight></Reveal>
    </div>
  </div></section>
}
