import useIntersection from '../hooks/useIntersection'
import './Footer.css'

export default function Footer() {
  const [ref, isVisible] = useIntersection()

  return (
    <footer ref={ref} className={`footer ${isVisible ? 'visible' : ''}`}>
      <div className="footer__content">
        <p className="footer__warning">
          ⚠ 本活动含有恐怖元素，请确认你能承受再报名
        </p>
        <div className="footer__contact">
          <span className="footer__contact-label">报名联系</span>
          <span className="footer__contact-value">微信：tlxiaoyun</span>
        </div>
        <div className="footer__divider" />
        <p className="footer__note">
          本页面仅供活动邀请使用
        </p>
      </div>
    </footer>
  )
}
