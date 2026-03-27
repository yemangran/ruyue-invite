import useIntersection from '../hooks/useIntersection'
import GlitchText from './GlitchText'
import './Hero.css'

export default function Hero() {
  const [ref, isVisible] = useIntersection()

  return (
    <section ref={ref} className={`hero ${isVisible ? 'visible' : ''}`}>
      <div className="hero__vignette" />
      <div className="hero__content">
        <h1 className="hero__title">
          <GlitchText tag="span" className="hero__title-main">
            如月车站
          </GlitchText>
          <span className="hero__title-sub">东京恐怖故事</span>
        </h1>
        <div className="hero__divider" />
        <p className="hero__tagline">
          末班车即将发车，车票已为你备好
        </p>
      </div>
      <div className="hero__scroll-hint">
        <span>向下滑动</span>
        <div className="hero__scroll-arrow" />
      </div>
    </section>
  )
}
