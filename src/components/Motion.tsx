import { motion, useReducedMotion, useSpring } from 'framer-motion'
import type { CSSProperties, ReactNode, MouseEvent } from 'react'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}
export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  const x = useSpring(0, { stiffness: 250, damping: 20 })
  const y = useSpring(0, { stiffness: 250, damping: 20 })
  function move(event: MouseEvent<HTMLDivElement>) {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.08)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.12)
  }
  return <motion.div className={className} style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
}
export function Spotlight({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const reduce = useReducedMotion()
  function move(event: MouseEvent<HTMLDivElement>) {
    if (reduce) return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
  }
  return <div className={`spotlight ${className}`} onMouseMove={move} style={style}>{children}</div>
}
