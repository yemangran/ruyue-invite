# 如月车站 H5 邀请页 Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [  ]`) syntax for tracking.

**Goal:** 为《东京恐怖故事：如月车站》剧本杀创建一个移动端 H5 邀请页，破碎现实风格，7 屏滚动叙事。

**Architecture:** React + Vite 单页应用，CSS Modules 样式隔离，CSS Animation + IntersectionObserver 驱动动效，纯静态部署。

**Tech Stack:** React 18, Vite, CSS Modules, Google Fonts (Noto Sans SC)

**Design Spec:** `docs/superpowers/specs/2026-03-27-kisaragi-station-invite-design.md`

---

## File Structure

```
drama-invite/
├── index.html                    # 入口 HTML（含 Google Fonts 引入）
├── package.json                  # 项目依赖
├── vite.config.js                # Vite 配置
├── src/
│   ├── main.jsx                  # React 入口
│   ├── App.jsx                   # 根组件，组装所有区块
│   ├── App.module.css            # App 全局布局样式
│   ├── index.css                 # 全局样式（reset、CSS 变量、扫描线）
│   ├── config.js                 # 可配置数据（时间、地点、缺人等）
│   ├── hooks/
│   │   └── useIntersection.js    # IntersectionObserver hook
│   ├── components/
│   │   ├── GlitchText/
│   │   │   ├── GlitchText.jsx    # 故障文字组件（三层叠加）
│   │   │   └── GlitchText.module.css
│   │   ├── StoryStep/
│   │   │   ├── StoryStep.jsx     # 单个故事步骤（全屏高度）
│   │   │   └── StoryStep.module.css
│   │   ├── StorySection/
│   │   │   ├── StorySection.jsx  # 区块1：7屏滚动叙事容器
│   │   │   └── StorySection.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx          # 区块2：招集令
│   │   │   └── Hero.module.css
│   │   ├── TimeLocation/
│   │   │   ├── TimeLocation.jsx  # 区块3：时间地点
│   │   │   └── TimeLocation.module.css
│   │   ├── Players/
│   │   │   ├── Players.jsx       # 区块4：还差你
│   │   │   └── Players.module.css
│   │   └── Footer/
│   │       ├── Footer.jsx        # 区块5：Footer
│   │       └── Footer.module.css
│   └── effects/
│       └── GlitchStripe.jsx      # 全局故障条纹闪烁效果
```

---

## Task 1: 项目脚手架

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `src/main.jsx`

- [ ] **Step 1: 初始化 package.json**

```json
{
  "name": "drama-invite",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^6.0.0"
  }
}
```

- [ ] **Step 2: 创建 vite.config.js**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

- [ ] **Step 3: 创建 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <title>如月车站 · 剧本杀邀请</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;700;900&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 4: 创建 src/main.jsx**

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

- [ ] **Step 5: 安装依赖并验证**

```bash
npm install
npm run dev
```

Expected: Vite dev server starts, blank page renders.

---

## Task 2: 全局样式 & CSS 变量

**Files:**
- Create: `src/index.css`

- [ ] **Step 1: 创建 src/index.css**

```css
:root {
  --bg: #0a0a0a;
  --red: #ff0050;
  --cyan: #00ffcc;
  --text: #e0e0e0;
  --text-mid: #999;
  --text-dim: #555;
  --text-faint: #444;
  --text-ghost: #2a2a2a;
  --font-sans: 'Noto Sans SC', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  overflow-x: hidden;
}

/* 全局扫描线覆盖 */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 255, 204, 0.015) 2px,
    rgba(0, 255, 204, 0.015) 4px
  );
}
```

- [ ] **Step 2: 验证**

页面背景应为纯黑 `#0a0a0a`，有半透明扫描线纹理。

---

## Task 3: useIntersection Hook

**Files:**
- Create: `src/hooks/useIntersection.js`

- [ ] **Step 1: 创建 hook**

```js
import { useEffect, useRef, useState } from 'react'

export function useIntersection(options = {}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.15, ...options }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, isVisible]
}
```

- [ ] **Step 2: 验证**

在任意组件中使用 `const [ref, visible] = useIntersection()`，进入视口时 `visible` 变为 `true`。

---

## Task 4: GlitchText 组件

**Files:**
- Create: `src/components/GlitchText/GlitchText.jsx`
- Create: `src/components/GlitchText/GlitchText.module.css`

- [ ] **Step 1: 创建 GlitchText.jsx**

```jsx
import styles from './GlitchText.module.css'

export default function GlitchText({ children, tag: Tag = 'div', className = '' }) {
  return (
    <Tag className={`${styles.wrapper} ${className}`}>
      <span className={styles.red} aria-hidden="true">{children}</span>
      <span className={styles.cyan} aria-hidden="true">{children}</span>
      <span className={styles.base}>{children}</span>
    </Tag>
  )
}
```

- [ ] **Step 2: 创建 GlitchText.module.css**

```css
.wrapper {
  position: relative;
  display: inline-block;
}

.base {
  position: relative;
  z-index: 1;
  color: var(--text);
}

.red,
.cyan {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.red {
  color: var(--red);
  clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
  animation: glitchRed 3s infinite;
}

.cyan {
  color: var(--cyan);
  clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
  animation: glitchCyan 3s infinite;
}

@keyframes glitchRed {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(-2px, 1px); }
  40% { transform: translate(2px, -1px); }
  60% { transform: translate(-1px, -1px); }
  80% { transform: translate(1px, 2px); }
}

@keyframes glitchCyan {
  0%, 100% { transform: translate(0); }
  15% { transform: translate(2px, -1px); }
  35% { transform: translate(-2px, 1px); }
  55% { transform: translate(1px, 1px); }
  75% { transform: translate(-1px, -2px); }
}
```

- [ ] **Step 3: 验证**

使用 `<GlitchText>测试文字</GlitchText>` 应显示红/青双色偏移的故障文字效果。

---

## Task 5: StoryStep 组件（单屏故事步骤）

**Files:**
- Create: `src/components/StoryStep/StoryStep.jsx`
- Create: `src/components/StoryStep/StoryStep.module.css`

- [ ] **Step 1: 创建 StoryStep.jsx**

```jsx
import { useIntersection } from '../../hooks/useIntersection'
import styles from './StoryStep.module.css'

export default function StoryStep({ step, bgChar, time, title, accentColor = 'red', children }) {
  const [ref, isVisible] = useIntersection()

  return (
    <section
      ref={ref}
      className={`${styles.step} ${isVisible ? styles.visible : ''}`}
    >
      {bgChar && <span className={styles.bgChar}>{bgChar}</span>}
      <div className={styles.content}>
        <div className={styles.meta}>
          {step != null && <span className={styles.stepNum}>{String(step).padStart(2, '0')}</span>}
          {time && <span className={styles.time} style={{ color: `var(--${accentColor})` }}>{time}</span>}
        </div>
        <div className={styles.body}>
          {children}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: 创建 StoryStep.module.css**

```css
.step {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 60px 24px;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

.step.visible {
  opacity: 1;
  transform: translateY(0);
}

.bgChar {
  position: absolute;
  font-size: 100px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.03);
  line-height: 1;
  user-select: none;
  pointer-events: none;
}

/* 根据屏幕位置调整 */
.bgChar {
  top: 15%;
  right: 15px;
}

.content {
  position: relative;
  z-index: 1;
  max-width: 400px;
  margin: 0 auto;
  width: 100%;
}

.meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.stepNum {
  font-size: 9px;
  color: var(--text-faint);
  letter-spacing: 3px;
  font-family: var(--font-mono);
}

.time {
  font-size: 12px;
  letter-spacing: 2px;
}

.body {
  font-size: 15px;
  color: var(--text-mid);
  line-height: 2.2;
  letter-spacing: 0.5px;
}

.body em,
.body strong {
  font-style: normal;
  font-weight: normal;
}
```

- [ ] **Step 3: 验证**

渲染一个 `<StoryStep>`，应占满一屏高度，进入视口时渐入动画生效。

---

## Task 6: StorySection 组件（7 屏叙事容器）

**Files:**
- Create: `src/components/StorySection/StorySection.jsx`
- Create: `src/components/StorySection/StorySection.module.css`

- [ ] **Step 1: 创建 StorySection.jsx**

```jsx
import GlitchText from '../GlitchText/GlitchText'
import StoryStep from '../StoryStep/StoryStep'
import styles from './StorySection.module.css'

export default function StorySection() {
  return (
    <div className={styles.section}>
      {/* Step 0: 标题开场 */}
      <StoryStep accentColor="red">
        <div className={styles.opening}>
          <span className={styles.seriesTag}>東京恐怖故事 · 第五章</span>
          <GlitchText tag="h1" className={styles.mainTitle}>如月车站</GlitchText>
          <span className={styles.subtitle}>KISARAGI STATION</span>
          <div className={styles.scrollHint}>
            <span>向 下 滑 动</span>
            <span className={styles.arrow}>↓</span>
          </div>
        </div>
      </StoryStep>

      {/* Step 1: 起因 */}
      <StoryStep step={1} time="2004 · 2ch论坛" bgChar="帖" accentColor="red">
        <p>深夜，一个叫<span className={styles.red}>はすみ</span>的女生<br />
        在论坛发了一条帖子：</p>
        <blockquote className={styles.quote}>
          「不好意思…<br />可以說嗎？」
        </blockquote>
        <p>没有人想到，<br />
        这会成为日本互联网<br />
        <span className={styles.red}>最著名的都市传说之一。</span></p>
      </StoryStep>

      {/* Step 2: 电车异常 */}
      <StoryStep step={2} time="23:47 · 电车上" bgChar="車" accentColor="cyan">
        <p>はすみ从新浜松站上车<br />
        平时<span className={styles.dim}>5分钟</span>就到家</p>
        <p>但今晚，电车已经开了<br />
        <span className={styles.bigNum}>23</span><span className={styles.dim}>分钟</span><br />
        <span className={styles.dim}>没有停过一站。</span></p>
        <p>车上的其他乘客——<br />
        <span className={styles.red}>全都一动不动。</span></p>
      </StoryStep>

      {/* Step 3: 如月站 */}
      <StoryStep step={3} accentColor="red">
        <div className={styles.stationCard}>
          <span className={styles.stationLabel}>次は…</span>
          <span className={styles.stationName}>如 月</span>
          <span className={styles.stationWarning}>この駅は存在しません</span>
        </div>
        <p className={styles.centerText}>
          电车终于停下。<br />
          站台上<span className={styles.red}>没有一个人</span>。<br />
          没有站务员。<br />
          没有便利店。<br />
          <span className={styles.dim}>地图上，也找不到这个车站。</span>
        </p>
      </StoryStep>

      {/* Step 4: 异象 */}
      <StoryStep step={4} time="00:31 · 站台外" bgChar="鬼" accentColor="red">
        <p>远处传来声音——</p>
        <p><span className={styles.cyan}>太鼓。</span><br />
        <span className={styles.cyan}>铃铛。</span></p>
        <p><span className={styles.dim}>越来越近。</span></p>
        <p>突然有人大喊：<br />
        <span className={styles.text}>「危险！不要走在轨道上！」</span></p>
        <p>はすみ回头——<br />
        是一个<span className={styles.red}>只有一条腿的老人</span>。</p>
        <p><span className={styles.red} style={{ fontSize: '17px', fontWeight: 'bold' }}>然后他消失了。</span></p>
      </StoryStep>

      {/* Step 5: 消失 */}
      <StoryStep step={5} time="01:47 · 最后一条" accentColor="red">
        <div className={styles.phoneCard}>
          <div className={styles.phoneHeader}>
            <span>2ch</span>
            <span className={styles.battery}>🔋 3%</span>
          </div>
          <div className={styles.phoneBody}>
            <span className={styles.red}>はすみ</span> 01:47<br />
            電池快沒了…<br />
            這是最後一篇<br /><br />
            <span className={styles.dim}>那個人說要帶我走…</span>
          </div>
        </div>
        <div className={styles.ending}>
          <div className={styles.divider} />
          <p className={styles.red} style={{ fontSize: '14px' }}>
            はすみ再也没有出现。<br />
            <span className={styles.dim} style={{ fontSize: '12px' }}>这条帖子至今没有结局。</span>
          </p>
        </div>
      </StoryStep>

      {/* Step 6: 钩子 */}
      <StoryStep accentColor="red">
        <div className={styles.hookSection}>
          <p className={styles.dim}>
            2024年<br />
            <span className={styles.text}>如月车站</span>再次现身。
          </p>
          <p className={styles.hookMain}>
            这次，<br />它在等你们七个人。
          </p>
          <span className={styles.hookSub}>你，收到了吗？</span>
        </div>
      </StoryStep>
    </div>
  )
}
```

- [ ] **Step 2: 创建 StorySection.module.css**

```css
.section {
  position: relative;
}

/* Step 0 开场 */
.opening {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 60vh;
}

.seriesTag {
  display: inline-block;
  border: 1px solid rgba(255, 0, 80, 0.3);
  padding: 4px 14px;
  font-size: 9px;
  color: var(--red);
  letter-spacing: 2px;
  margin-bottom: 32px;
}

.mainTitle {
  font-size: 36px;
  font-weight: 900;
  letter-spacing: 6px;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 9px;
  color: var(--text-faint);
  letter-spacing: 5px;
  font-family: var(--font-mono);
}

.scrollHint {
  position: absolute;
  bottom: 40px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-size: 8px;
  color: var(--text-faint);
  letter-spacing: 3px;
  animation: pulse 2s infinite;
}

.arrow {
  font-size: 16px;
  color: #333;
}

@keyframes pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

/* 内联样式类 */
.red { color: var(--red); }
.cyan { color: var(--cyan); }
.dim { color: var(--text-dim); }
.text { color: var(--text); }
.centerText { text-align: center; }

.bigNum {
  font-size: 22px;
  font-weight: bold;
  color: var(--cyan);
}

/* 引用块 */
.quote {
  color: var(--text);
  font-size: 17px;
  padding: 16px;
  border-left: 2px solid rgba(255, 0, 80, 0.3);
  margin: 12px 0;
}

/* 站牌卡片 */
.stationCard {
  background: #111;
  border: 1px solid #222;
  border-radius: 8px;
  padding: 24px 36px;
  text-align: center;
  margin-bottom: 32px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stationLabel {
  font-size: 10px;
  color: var(--text-dim);
}

.stationName {
  font-size: 32px;
  font-weight: 100;
  color: var(--text);
  letter-spacing: 12px;
}

.stationWarning {
  font-size: 9px;
  color: var(--red);
  opacity: 0.7;
}

/* 手机卡片 */
.phoneCard {
  background: #111;
  border: 1px solid #222;
  border-radius: 10px;
  padding: 20px;
  max-width: 280px;
  margin-bottom: 28px;
}

.phoneHeader {
  display: flex;
  justify-content: space-between;
  font-size: 8px;
  color: var(--text-faint);
  margin-bottom: 16px;
  font-family: var(--font-mono);
}

.battery {
  color: var(--red);
}

.phoneBody {
  font-size: 13px;
  color: var(--text-mid);
  line-height: 1.8;
}

.ending {
  text-align: center;
}

.divider {
  width: 40px;
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
  margin: 0 auto 20px;
}

/* 钩子区 */
.hookSection {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 60vh;
  justify-content: center;
  gap: 24px;
}

.hookMain {
  font-size: 18px;
  color: var(--red);
  font-weight: bold;
  letter-spacing: 1px;
  line-height: 1.8;
}

.hookSub {
  font-size: 9px;
  color: var(--text-faint);
  letter-spacing: 3px;
}
```

- [ ] **Step 3: 验证**

7 个全屏步骤应依次展示，进入视口时有渐入动画，故障标题有红/青偏移效果。

---

## Task 7: Hero 组件（区块 2）

**Files:**
- Create: `src/components/Hero/Hero.jsx`
- Create: `src/components/Hero/Hero.module.css`

- [ ] **Step 1: 创建 Hero.jsx**

```jsx
import { useIntersection } from '../../hooks/useIntersection'
import styles from './Hero.module.css'

export default function Hero() {
  const [ref, isVisible] = useIntersection()

  return (
    <section ref={ref} className={`${styles.hero} ${isVisible ? styles.visible : ''}`}>
      <span className={styles.label}>招 集 令</span>
      <h2 className={styles.title}>你，收到了吗？</h2>
      <p className={styles.sub}>那条来自「已注销号码」的短信</p>
    </section>
  )
}
```

- [ ] **Step 2: 创建 Hero.module.css**

```css
.hero {
  padding: 60px 24px;
  text-align: center;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.hero.visible {
  opacity: 1;
  transform: translateY(0);
}

.label {
  display: block;
  font-size: 9px;
  color: var(--text-faint);
  letter-spacing: 6px;
  margin-bottom: 16px;
}

.title {
  font-size: 20px;
  font-weight: 300;
  color: var(--text);
  letter-spacing: 2px;
  margin-bottom: 8px;
}

.sub {
  font-size: 10px;
  color: var(--text-dim);
}
```

- [ ] **Step 3: 验证**

区块进入视口时渐入显示。

---

## Task 8: TimeLocation 组件（区块 3）

**Files:**
- Create: `src/components/TimeLocation/TimeLocation.jsx`
- Create: `src/components/TimeLocation/TimeLocation.module.css`

- [ ] **Step 1: 创建 TimeLocation.jsx**

```jsx
import { useIntersection } from '../../hooks/useIntersection'
import { config } from '../../config'
import styles from './TimeLocation.module.css'

export default function TimeLocation() {
  const [ref, isVisible] = useIntersection()

  return (
    <section ref={ref} className={`${styles.section} ${isVisible ? styles.visible : ''}`}>
      <span className={styles.label}>时 间 & 地 点</span>
      <div className={styles.cards}>
        <div className={`${styles.card} ${styles.cardRed}`}>
          <span className={styles.cardLabel}>時 間</span>
          <span className={styles.cardValue}>{config.date}</span>
          <span className={styles.cardDetail}>{config.time}</span>
        </div>
        <div className={`${styles.card} ${styles.cardCyan}`}>
          <span className={styles.cardLabel}>地 點</span>
          <span className={styles.cardValue}>{config.location}</span>
          <span className={styles.cardDetail}>{config.locationDetail}</span>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: 创建 TimeLocation.module.css**

```css
.section {
  padding: 20px;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.section.visible {
  opacity: 1;
  transform: translateY(0);
}

.label {
  display: block;
  font-size: 9px;
  color: var(--text-faint);
  letter-spacing: 4px;
  margin-bottom: 16px;
  text-align: center;
}

.cards {
  display: flex;
  gap: 10px;
}

.card {
  flex: 1;
  border-radius: 8px;
  padding: 18px 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cardRed {
  background: rgba(255, 0, 80, 0.04);
  border: 1px solid rgba(255, 0, 80, 0.12);
}

.cardCyan {
  background: rgba(0, 255, 204, 0.03);
  border: 1px solid rgba(0, 255, 204, 0.1);
}

.cardLabel {
  font-size: 10px;
  letter-spacing: 2px;
}

.cardRed .cardLabel { color: var(--red); }
.cardCyan .cardLabel { color: var(--cyan); }

.cardValue {
  font-size: 16px;
  font-weight: 300;
  color: var(--text);
  letter-spacing: 1px;
}

.cardDetail {
  font-size: 10px;
  color: var(--text-dim);
}
```

---

## Task 9: Players 组件（区块 4）

**Files:**
- Create: `src/components/Players/Players.jsx`
- Create: `src/components/Players/Players.module.css`

- [ ] **Step 1: 创建 Players.jsx**

```jsx
import { useIntersection } from '../../hooks/useIntersection'
import { config } from '../../config'
import styles from './Players.module.css'

export default function Players() {
  const [ref, isVisible] = useIntersection()

  return (
    <section ref={ref} className={`${styles.section} ${isVisible ? styles.visible : ''}`}>
      <span className={styles.label}>还 差 你</span>
      <div className={styles.icons}>
        <div className={styles.icon}>
          <div className={`${styles.circle} ${styles.circleRed}`}>♀</div>
          <span className={styles.countRed}>{config.femaleNeeded}</span>
          <span className={styles.gender}>女生</span>
        </div>
        <div className={styles.icon}>
          <div className={`${styles.circle} ${styles.circleCyan}`}>♂</div>
          <span className={styles.countCyan}>{config.maleNeeded}</span>
          <span className={styles.gender}>男生</span>
        </div>
      </div>
      <p className={styles.hint}>{config.contactHint}</p>
    </section>
  )
}
```

- [ ] **Step 2: 创建 Players.module.css**

```css
.section {
  padding: 48px 20px;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}

.section.visible {
  opacity: 1;
  transform: translateY(0);
}

.label {
  display: block;
  font-size: 9px;
  color: var(--text-faint);
  letter-spacing: 4px;
  margin-bottom: 24px;
  text-align: center;
}

.icons {
  display: flex;
  justify-content: center;
  gap: 40px;
}

.icon {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.circle {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.circleRed {
  border: 1px solid rgba(255, 0, 80, 0.3);
  color: var(--red);
  background: rgba(255, 0, 80, 0.04);
}

.circleCyan {
  border: 1px solid rgba(0, 255, 204, 0.25);
  color: var(--cyan);
  background: rgba(0, 255, 204, 0.03);
}

.countRed {
  font-size: 22px;
  font-weight: 300;
  color: var(--red);
  letter-spacing: 2px;
}

.countCyan {
  font-size: 22px;
  font-weight: 300;
  color: var(--cyan);
  letter-spacing: 2px;
}

.gender {
  font-size: 10px;
  color: var(--text-dim);
  letter-spacing: 1px;
}

.hint {
  text-align: center;
  margin-top: 20px;
  color: var(--text-faint);
  font-size: 10px;
  letter-spacing: 1px;
}
```

---

## Task 10: Footer 组件（区块 5）

**Files:**
- Create: `src/components/Footer/Footer.jsx`
- Create: `src/components/Footer/Footer.module.css`

- [ ] **Step 1: 创建 Footer.jsx**

```jsx
import { config } from '../../config'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.divider} />
      <span className={styles.text}>{config.footerText}</span>
    </footer>
  )
}
```

- [ ] **Step 2: 创建 Footer.module.css**

```css
.footer {
  padding: 40px 20px;
  text-align: center;
}

.divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.05), transparent);
  margin-bottom: 20px;
}

.text {
  font-size: 8px;
  color: var(--text-ghost);
  letter-spacing: 3px;
}
```

---

## Task 11: GlitchStripe 全局故障条纹

**Files:**
- Create: `src/effects/GlitchStripe.jsx`

- [ ] **Step 1: 创建 GlitchStripe.jsx**

```jsx
import { useEffect, useState } from 'react'

export default function GlitchStripe() {
  const [stripes, setStripes] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      const stripe = {
        id: Date.now(),
        top: Math.random() * 100,
        color: Math.random() > 0.5 ? 'rgba(255,0,80,0.12)' : 'rgba(0,255,204,0.08)',
        height: 1 + Math.random() * 3,
        skew: (Math.random() - 0.5) * 1,
      }
      setStripes(prev => [...prev, stripe])
      setTimeout(() => {
        setStripes(prev => prev.filter(s => s.id !== stripe.id))
      }, 150 + Math.random() * 150)
    }, 2000 + Math.random() * 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {stripes.map(s => (
        <div
          key={s.id}
          style={{
            position: 'fixed',
            top: `${s.top}%`,
            left: 0,
            right: 0,
            height: `${s.height}px`,
            background: s.color,
            transform: `skewY(${s.skew}deg)`,
            pointerEvents: 'none',
            zIndex: 9998,
          }}
        />
      ))}
    </>
  )
}
```

- [ ] **Step 2: 验证**

页面应随机出现横向红/青故障条纹，闪现后消失。

---

## Task 12: App 组装 & 配置

**Files:**
- Create: `src/config.js`
- Create: `src/App.jsx`
- Create: `src/App.module.css`

- [ ] **Step 1: 创建 src/config.js**

```js
export const config = {
  title: '如月车站',
  subtitle: 'KISARAGI STATION',
  series: '東京恐怖故事 · 第五章',
  date: '03.29',
  time: '周六 · 14:00',
  location: '待定',
  locationDetail: '群里通知',
  femaleNeeded: 2,
  maleNeeded: 1,
  contactHint: '感兴趣请联系组织者',
  footerText: 'SIGNAL LOST · 2004 — 2024',
}
```

- [ ] **Step 2: 创建 src/App.jsx**

```jsx
import StorySection from './components/StorySection/StorySection'
import Hero from './components/Hero/Hero'
import TimeLocation from './components/TimeLocation/TimeLocation'
import Players from './components/Players/Players'
import Footer from './components/Footer/Footer'
import GlitchStripe from './effects/GlitchStripe'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.app}>
      <GlitchStripe />
      <StorySection />
      <Hero />
      <TimeLocation />
      <Players />
      <Footer />
    </div>
  )
}
```

- [ ] **Step 3: 创建 src/App.module.css**

```css
.app {
  max-width: 480px;
  margin: 0 auto;
  position: relative;
}
```

- [ ] **Step 4: 完整验证**

```bash
npm run dev
```

Expected: 完整页面渲染，7 屏滚动叙事 + 招集令 + 时间地点 + 还差你 + Footer，所有渐入动画和故障效果正常工作。

---

## Task 13: 构建 & 最终检查

- [ ] **Step 1: 构建**

```bash
npm run build
```

Expected: 无报错，`dist/` 目录生成。

- [ ] **Step 2: 预览**

```bash
npm run preview
```

Expected: 页面正常渲染，所有动画流畅。

- [ ] **Step 3: 最终提交**

```bash
git add -A
git commit -m "feat: 如月车站 H5 邀请页"
```
