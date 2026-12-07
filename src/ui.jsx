import { useEffect, useRef } from 'react'
import { iconPath } from './icons.js'

export function Icon({ name, size = 18 }) {
  const d = iconPath(name)
  if (!d) return null
  return <svg className="ico" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={d} /></svg>
}

export const Arrow = ({ dir = 'right' }) => (
  <svg className={'arrow ' + dir} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === 'up-right' ? <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" /> : dir === 'left' ? <path d="M13 8H3m4-4L3 8l4 4" /> : <path d="M3 8h10m-4-4 4 4-4 4" />}
  </svg>
)

// Fade/translate in once when scrolled into view. Subtle by design; CSS disables it for reduced motion.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.08 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={'rv ' + className} style={{ '--d': delay + 'ms' }} {...rest}>{children}</Tag>
}

export function Section({ id, title, lead, children }) {
  return (
    <section id={id} className="sec" aria-labelledby={id + '-h'}>
      <div className="sec-head">
        <Reveal><h1 id={id + '-h'}>{title}</h1>{lead && <p className="lead">{lead}</p>}</Reveal>
      </div>
      <div className="sec-body">{children}</div>
    </section>
  )
}

export const Skeleton = ({ h = 16, w = '100%', className = '' }) => <span className={'skel ' + className} style={{ height: h, width: w }} aria-hidden="true" />
export const Tag = ({ children }) => <li className="tag">{children}</li>
