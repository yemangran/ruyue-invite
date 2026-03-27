import { useEffect, useState } from 'react'
import './GlitchStripe.css'

export default function GlitchStripe() {
  const [stripes, setStripes] = useState([])

  useEffect(() => {
    const triggerGlitch = () => {
      const count = Math.floor(Math.random() * 5) + 3
      const newStripes = Array.from({ length: count }, (_, i) => ({
        id: Date.now() + i,
        top: Math.random() * 100,
        height: Math.random() * 6 + 2,
        delay: Math.random() * 0.15,
        duration: Math.random() * 0.2 + 0.08,
      }))
      setStripes(prev => [...prev, ...newStripes])

      setTimeout(() => {
        setStripes(prev => prev.filter(s => !newStripes.find(n => n.id === s.id)))
      }, 400)
    }

    const interval = setInterval(() => {
      if (Math.random() > 0.3) triggerGlitch()
    }, 1500)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="glitch-stripe" aria-hidden="true">
      {stripes.map(stripe => (
        <div
          key={stripe.id}
          className="glitch-stripe__line"
          style={{
            top: `${stripe.top}%`,
            height: `${stripe.height}px`,
            animationDelay: `${stripe.delay}s`,
            animationDuration: `${stripe.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
