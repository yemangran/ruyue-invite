import { useEffect, useState } from 'react'
import useIntersection from '../hooks/useIntersection'
import './StoryStep.css'

export default function StoryStep({ step, title, content, align = 'center' }) {
  const [ref, isVisible] = useIntersection()
  const [lines, setLines] = useState([])

  useEffect(() => {
    if (!isVisible) return

    const textLines = Array.isArray(content) ? content : [content]
    textLines.forEach((line, i) => {
      setTimeout(() => {
        setLines(prev => [...prev, line])
      }, i * 1200)
    })
  }, [isVisible])

  return (
    <section ref={ref} className={`story-step ${isVisible ? 'visible' : ''}`} data-align={align}>
      <div className="story-step__inner">
        <div className="story-step__step">{step}</div>
        {title && <h2 className="story-step__title">{title}</h2>}
        <div className="story-step__content">
          {lines.map((line, i) => (
            <p key={i} className="story-step__line" style={{ animationDelay: `${i * 0.1}s` }}>
              {line}
            </p>
          ))}
        </div>
      </div>
      <div className="story-step__flicker" />
    </section>
  )
}
