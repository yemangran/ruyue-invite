import './GlitchText.css'

export default function GlitchText({ children, tag: Tag = 'span', className = '' }) {
  return (
    <Tag className={`glitch-text ${className}`} data-text={children}>
      {children}
    </Tag>
  )
}
