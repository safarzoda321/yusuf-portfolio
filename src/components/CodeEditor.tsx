import { useEffect, useState } from 'react'
import { Check, Play, Terminal, FileCode2 } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import type { Copy } from '../content'
const profileLines = [
  '# A little about the developer',
  'class Developer:',
  '    name = "Yusuf Safarzoda"',
  '    location = "Dushanbe, TJ"',
  '    focus = "Python Backend"',
  '',
  '    def next_step(self):',
  '        return "Keep building."',
  '',
  'me = Developer()',
  'print(me.next_step())',
]
const stackLines = [
  '# My learning toolkit',
  'stack = {',
  '    "language": "Python",',
  '    "backend": ["Django", "DRF"],',
  '    "data": ["PostgreSQL", "Redis"],',
  '    "tools": ["Docker", "Git"],',
  '    "protocols": ["REST", "WebSocket"],',
  '}',
  '',
  'for tool in stack["backend"]:',
  '    print(tool)',
]
function colorize(line: string) {
  return line.split(/("[^"]*"|#[^\n]*|\b(?:class|def|return|for|in)\b|\b(?:print|self)\b)/g).map((part, i) => <span key={i} className={part.startsWith('"') ? 'code-string' : part.startsWith('#') ? 'code-comment' : /^(class|def|return|for|in)$/.test(part) ? 'code-keyword' : /^(print|self)$/.test(part) ? 'code-function' : undefined}>{part}</span>)
}
export function CodeEditor({ t }: { t: Copy }) {
  const [tab, setTab] = useState<'profile' | 'stack'>('profile')
  const [ran, setRan] = useState(false)
  const [running, setRunning] = useState(false)
  const reduce = useReducedMotion()
  const [typed, setTyped] = useState(reduce ? 99 : 0)
  const lines = tab === 'profile' ? profileLines : stackLines
  const last = lines.at(-1) || ''
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setTyped(n => n >= last.length ? n : n + 1), 55)
    return () => clearInterval(id)
  }, [reduce, last])
  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => { setRunning(false); setRan(true) }, reduce ? 0 : 450)
    return () => clearTimeout(id)
  }, [running, reduce])
  function switchTab(next: 'profile' | 'stack') { setTab(next); setRan(false); setRunning(false); setTyped(99) }
  return <div className="editor-wrap">
    <div className="editor-glow" aria-hidden="true" />
    <div className="editor">
      <div className="editor-top"><div className="window-dots" aria-hidden="true"><i /><i /><i /></div><span className="mono">~/yusuf/portfolio</span><span className="editor-python">Python</span></div>
      <div className="editor-tabs" aria-label="Python files">
        <button type="button" aria-pressed={tab === 'profile'} onClick={() => switchTab('profile')}><FileCode2 size={14} />profile.py</button>
        <button type="button" aria-pressed={tab === 'stack'} onClick={() => switchTab('stack')}><FileCode2 size={14} />stack.py</button>
        <span className="editor-saved"><span />saved</span>
      </div>
      <div className="code-body" role="region" aria-label={t.codeLabel} tabIndex={0}>
        <pre><code>{lines.map((line, i) => <div className="code-line" key={`${tab}-${i}`}><span className="line-number" aria-hidden="true">{i + 1}</span><span>{colorize(i === lines.length - 1 && !reduce ? last.slice(0, typed) : line)}{i === lines.length - 1 && <span className="code-cursor" aria-hidden="true" />}</span></div>)}</code></pre>
      </div>
      <div className="editor-terminal">
        <div className="terminal-heading"><span><Terminal size={13} />{t.demo}</span><button className="run-button" type="button" onClick={() => setRunning(true)} disabled={running}>{ran ? <Check size={13} /> : <Play size={12} />}{running ? t.running : ran ? t.rerun : t.run}</button></div>
        <div className="terminal-output mono" role="status" aria-label={t.output}><span className="terminal-prompt">❯</span>{ran ? tab === 'profile' ? 'Keep building.' : 'Django · DRF' : <span className="muted">python {tab}.py</span>}</div>
      </div>
      <div className="editor-status mono"><span><span className="status-dot" />main*</span><span>UTF-8 <span>Python 3</span></span></div>
    </div>
    <div className="editor-caption"><span className="caption-line" />{t.editorTitle}</div>
  </div>
}
