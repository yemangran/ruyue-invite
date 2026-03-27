import StoryStep from './StoryStep'
import './StorySection.css'

const STORY_STEPS = [
  {
    step: 'STEP 01',
    title: '如月车站',
    align: 'center',
    content: [
      '东京恐怖故事',
      '── 一个发生在日本都市的传说',
    ],
  },
  {
    step: 'STEP 02',
    title: '2004年1月8日',
    align: 'left',
    content: [
      '深夜，2ch论坛上出现一个帖子。',
      '发帖人"はすみ"说她坐上了末班电车，',
      '却在经过一个隧道后，来到了一个陌生的车站。',
      '站牌上写着：如月駅。',
    ],
  },
  {
    step: 'STEP 03',
    title: '异常的列车',
    align: 'right',
    content: [
      '列车广播消失了。',
      '窗外的景色越来越暗，越来越陌生。',
      '其他乘客面无表情地坐着，',
      '没有人注意到列车已经行驶了太久。',
    ],
  },
  {
    step: 'STEP 04',
    title: '如月站',
    align: 'left',
    content: [
      '一个无人的车站。',
      '空旷、寂静、荒凉。',
      '远处传来独脚老人的脚步声，',
      '一步……一步……一步……',
    ],
  },
  {
    step: 'STEP 05',
    title: '不可名状',
    align: 'right',
    content: [
      'はすみ开始疯狂地在论坛上发帖。',
      '"有人来接我了。"',
      '"他只有一只脚。"',
      '"他在叫我。"',
    ],
  },
  {
    step: 'STEP 06',
    title: '消失',
    align: 'left',
    content: [
      '论坛上的帖子突然中断。',
      '没有人知道はすみ去了哪里。',
      '也没有人找到过如月站。',
      '直到今天。',
    ],
  },
  {
    step: 'STEP 07',
    title: '你收到了一封邀请',
    align: 'center',
    content: [
      '现在，轮到你了。',
      '你收到了一张前往如月站的车票。',
      '末班车即将发车。',
      '你……敢来吗？',
    ],
  },
]

export default function StorySection() {
  return (
    <section className="story-section">
      <div className="story-section__noise" />
      {STORY_STEPS.map((step, i) => (
        <StoryStep key={i} {...step} />
      ))}
    </section>
  )
}
