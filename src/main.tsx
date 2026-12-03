import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowUpRight, Mail, Utensils } from 'lucide-react'
import { About } from './About'
import { Directory } from './Directory'
import { StallDetail } from './StallDetail'
import { stalls } from './catalogue'
import './style.css'

function App() {
  const params = new URLSearchParams(location.search)
  const isAbout = params.get('page') === 'about'
  const stallId = params.get('stall')
  const stall = stalls.find((item) => item.id === stallId)

  useEffect(() => {
    document.title = isAbout ? '关于与联系 · 觅食指南' : stall ? stall.name + ' · 觅食指南' : '觅食指南 · 泰安校区食堂指南'
  }, [isAbout, stall])

  return (
    <>
      <a className="skip-link" href="#main-content">跳到主要内容</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href={location.pathname}><span className="brand-mark"><Utensils size={21} strokeWidth={2.3} /></span>觅食指南<span className="brand-campus">泰安校区</span></a>
          <a className="header-participation" href={location.pathname + '?page=about'} aria-current={isAbout ? 'page' : undefined}>
            <Mail size={17} aria-hidden="true" />
            <span>为什么没有评论区？如何参与</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <nav aria-label="主导航">
            <a className="nav-link" href={location.pathname + '#stalls'}>食堂窗口</a>
          </nav>
        </div>
      </header>
      <main className="shell" id="main-content" tabIndex={-1}>
        {isAbout ? <About /> : stall ? <StallDetail stall={stall} />
          : stallId ? <div className="empty"><h1>找不到这个窗口</h1><a className="button secondary" href={location.pathname}><ArrowLeft size={17} /> 返回首页</a></div>
          : <Directory />}
      </main>
      <footer className="shell footer">
        <a className="brand" href={location.pathname}><Utensils size={17} /> 觅食指南</a>
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">鲁ICP备2026075784号-1</a>
        <a href="https://github.com/ZGRX/campus-canteen-reviews">项目源码 <span aria-hidden="true">↗</span></a>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
