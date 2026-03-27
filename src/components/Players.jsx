import useIntersection from '../hooks/useIntersection'
import './Players.css'

const PLAYERS = [
  { name: '柠稔', status: 'confirmed', role: '男生', gender: 'male' },
  { name: '长卿', status: 'confirmed', role: '男生', gender: 'male' },
  { name: '编码老王', status: 'confirmed', role: '男生', gender: 'male' },
  { name: '未知', status: 'unknown', role: '女生', gender: 'female' },
  { name: '未知', status: 'unknown', role: '女生', gender: 'female' },
  { name: '待定', status: 'open', role: '', gender: '' },
  { name: '空缺', status: 'open', role: '', gender: '' },
]

export default function Players() {
  const [ref, isVisible] = useIntersection()
  const confirmed = PLAYERS.filter(p => p.status === 'confirmed').length
  const open = PLAYERS.filter(p => p.status === 'open').length

  return (
    <section ref={ref} className={`players ${isVisible ? 'visible' : ''}`}>
      <div className="players__header">
        <span className="players__label">── 还差你 ──</span>
        <h2 className="players__title">乘客名单</h2>
        <p className="players__count">
          <span className="players__count-num">{confirmed}</span>
          <span className="players__count-sep">/</span>
          <span className="players__count-total">{PLAYERS.length}</span>
          <span className="players__count-unit">已确认</span>
        </p>
      </div>
      <div className="players__list">
        {PLAYERS.map((player, i) => (
          <div
            key={i}
            className={`players__card players__card--${player.status}`}
          >
            <div className="players__card-avatar">
              {player.status === 'confirmed' ? (player.gender === 'female' ? '👩' : '👨') : 
               player.status === 'unknown' ? '❓' : '?'}
            </div>
            <div className="players__card-info">
              <span className="players__card-name">{player.name}</span>
              {player.role && <span className="players__card-role">{player.role}</span>}
            </div>
            <div className="players__card-status">
              {player.status === 'confirmed' ? '已确认' : 
               player.status === 'unknown' ? '预留' : '空缺'}
            </div>
          </div>
        ))}
      </div>
      <div className="players__cta">
        <span className="players__cta-text">🚨 急缺 {open} 个女生！</span>
      </div>
    </section>
  )
}
