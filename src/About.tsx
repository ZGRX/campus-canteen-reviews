import { ArrowLeft } from 'lucide-react'

export function About() {
  return (
    <div className="about-page">
      <a className="back" href={location.pathname}><ArrowLeft size={18} /> 返回首页</a>
      <section className="panel site-notice" aria-labelledby="site-notice-title">
        <h1 id="site-notice-title">关于与联系</h1>
        <h3>为什么没有评论区？</h3>
        <p>觅食指南是站长个人制作和维护的食堂指南。个人备案网站不允许交互评论出现，因此暂不开放访客评论、打分和点赞。</p>
        <h3>如何参与进来？</h3>
        <p>有兴趣的同学，欢迎把喜欢的食堂窗口、用餐感受和实拍照片发到下方邮箱。来信将由站长整理，作为后续补充和更新的参考。</p>
        <h3>正在征集：济南校区食堂</h3>
        <p>目前正在征集济南校区的食堂资料。如果你熟悉那里的食堂，欢迎分享食堂与窗口名称、具体位置、推荐菜品、用餐感受和照片，帮助这份指南逐步覆盖更多同学的日常用餐选择。</p>
        <h3>未来拓展：校外附近的美食店铺</h3>
        <p>未来计划补充校园附近值得推荐的美食店铺。也欢迎通过邮箱分享店名、位置、推荐菜品和真实体验，作为后续拓展的参考。</p>
        <h3>网站多久更新？</h3>
        <p>我会每半个月维护更新一次网站，整理收到的资料和建议，补充用餐记录，并修正有误的信息。</p>
        <h3>想一起让这份指南更好用？</h3>
        <p>如果你发现窗口名称、位置等信息有误，有想让站长实地探访的窗口线索，或对网站功能有建议，欢迎发邮件联系。站长会将这些建议作为后续核实和更新的参考。</p>
        <a className="contact-email" href="mailto:whattoeatat311@163.com">whattoeatat311@163.com</a>
      </section>
    </div>
  )
}
