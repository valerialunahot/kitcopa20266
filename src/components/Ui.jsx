import useReveal from '../hooks/useReveal'

const FLAG_COLORS = ['#009B3A', '#FEDF00', '#1B249B']

export function Bunting() {
  const flags = Array.from({ length: 60 })
  return (
    <div className="bunting" aria-hidden="true">
      {flags.map((_, i) => (
        <span key={i} style={{ background: FLAG_COLORS[i % 3] }} />
      ))}
    </div>
  )
}

export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export function AnchorCta({ children, className = '', pulse = false }) {
  return (
    <a
      href="#oferta"
      className={`block text-center bg-amarelo text-verdeEsc font-display uppercase rounded-full shadow-xl active:scale-95 transition ${pulse ? 'cta-pulse' : ''} ${className}`}
    >
      {children}
    </a>
  )
}
