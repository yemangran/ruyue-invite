import useIntersection from '../hooks/useIntersection'
import './TimeLocation.css'

export default function TimeLocation() {
  const [ref, isVisible] = useIntersection()

  return (
    <section ref={ref} className={`time-location ${isVisible ? 'visible' : ''}`}>
      <div className="time-location__header">
        <span className="time-location__label">── 发车信息 ──</span>
      </div>
      <div className="time-location__grid">
        <div className="time-location__card">
          <div className="time-location__icon">🕐</div>
          <div className="time-location__info">
            <span className="time-location__key">时间</span>
            <span className="time-location__value">2026.03.28 周六 13:00</span>
          </div>
        </div>
        <div className="time-location__card">
          <div className="time-location__icon">📍</div>
          <div className="time-location__info">
            <span className="time-location__key">地点</span>
            <span className="time-location__value">迷谷・好宜多店</span>
          </div>
        </div>
        <div className="time-location__card">
          <div className="time-location__icon">⏱</div>
          <div className="time-location__info">
            <span className="time-location__key">时长</span>
            <span className="time-location__value">6 小时</span>
          </div>
        </div>
        <div className="time-location__card">
          <div className="time-location__icon">👥</div>
          <div className="time-location__info">
            <span className="time-location__key">缺人</span>
            <span className="time-location__value">2个女生</span>
          </div>
        </div>
      </div>
    </section>
  )
}
