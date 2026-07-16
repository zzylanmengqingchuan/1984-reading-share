const controlLayers = [
  {
    number: "01",
    label: "语言",
    title: "删掉词语，也删掉思想",
    text: "“新话”不是创造新表达，而是不断缩小词汇。当“自由”没有了名字，人也更难意识到自己并不自由。",
    color: "yellow",
  },
  {
    number: "02",
    label: "逻辑",
    title: "让矛盾同时为真",
    text: "“双重思想”训练人接受互相冲突的判断。客观事实不再重要，党的需要成为唯一答案。",
    color: "pink",
  },
  {
    number: "03",
    label: "历史",
    title: "过去可以随时重写",
    text: "温斯顿每天修改旧报纸。当所有记录都被替换，被制造的过去就成了唯一能够被查到的“真实”。",
    color: "blue",
  },
  {
    number: "04",
    label: "情感",
    title: "爱，是最后的私人领地",
    text: "党不能容忍任何高于它的忠诚。人与人的爱、信任与记忆，都会成为必须被摧毁的危险连接。",
    color: "mint",
  },
  {
    number: "05",
    label: "现实",
    title: "权力决定二加二等于几",
    text: "最终的服从不是闭嘴，而是发自内心地相信权力给出的答案——哪怕它说二加二等于五。",
    color: "purple",
  },
];

const people = [
  {
    name: "温斯顿·史密斯",
    role: "记录的修改者",
    text: "真理部职员。他微弱、犹疑，却仍想确认：我的记忆是真的吗？",
    mark: "W",
  },
  {
    name: "裘莉亚",
    role: "生活的反叛者",
    text: "她不谈宏大理想，而用欲望、快乐和亲密关系夺回属于自己的生活。",
    mark: "J",
  },
  {
    name: "奥勃良",
    role: "权力的解释者",
    text: "他理解反抗者的每一个念头，也最清楚该如何把一个人重新塑造成“正确”的样子。",
    mark: "O",
  },
  {
    name: "老大哥",
    role: "无处不在的凝视",
    text: "他更像一个符号：一张永远注视你的脸，以及一个要求绝对忠诚的系统。",
    mark: "B",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav-wrap" aria-label="主要导航">
        <a className="brand" href="#top" aria-label="回到顶部">
          <span className="brand-eye" aria-hidden="true"><i /></span>
          <span>一本书 · 一次警报</span>
        </a>
        <div className="nav-links">
          <a href="#story">故事</a>
          <a href="#system">系统</a>
          <a href="#read">为什么读</a>
        </div>
        <a className="nav-cta" href="#start">开始阅读 <span aria-hidden="true">↗</span></a>
      </nav>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>今日分享</span> 我最喜欢的一本书</p>
          <h1>
            如果有人能决定<br />
            <span className="highlight">你该如何思考</span>
          </h1>
          <p className="hero-question">你还拥有真正的自由吗？</p>
          <p className="hero-intro">
            《1984》不是一本让人轻松追情节的小说。它是一场关于语言、记忆、真相与权力的思想实验——也是一封寄给未来的紧急警报。
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#story">60 秒进入大洋国 <span aria-hidden="true">↓</span></a>
            <span className="tiny-note"><b>无剧透导读</b><br />适合第一次认识这本书</span>
          </div>
        </div>

        <div className="hero-art" aria-label="《1984》书籍视觉模型">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="sticker sticker-top">思想实验<br />开始</div>
          <div className="book-shadow" />
          <div className="book">
            <div className="book-spine" />
            <div className="book-cover">
              <p>GEORGE ORWELL</p>
              <div className="cover-eye"><i /></div>
              <strong>19<br />84</strong>
              <span>BIG BROTHER<br />IS WATCHING YOU</span>
            </div>
          </div>
          <div className="sticker sticker-bottom">★ 必读经典</div>
          <span className="spark spark-a">✦</span>
          <span className="spark spark-b">✦</span>
        </div>
      </section>

      <div className="marquee" aria-label="书中核心主题">
        <div>
          <span>战争即和平</span><i>✦</i><span>自由即奴役</span><i>✦</i><span>无知即力量</span><i>✦</i>
          <span>战争即和平</span><i>✦</i><span>自由即奴役</span><i>✦</i><span>无知即力量</span><i>✦</i>
        </div>
      </div>

      <section className="story section-shell" id="story">
        <div className="section-heading">
          <p className="section-index">01 / 先别急着读懂</p>
          <h2>这本书，到底在讲什么？</h2>
          <p>别只追着情节跑。真正的主角不是温斯顿，而是那个无处不在、试图控制一切的“系统”。</p>
        </div>

        <div className="story-grid">
          <article className="big-card plot-card">
            <span className="pill">60 秒 · 无剧透剧情</span>
            <p className="dropcap">在虚构的“大洋国”，每个人都生活在电幕的注视下。</p>
            <p>温斯顿在“真理部”工作，他的职责不是保存真相，而是根据党的最新说法，改写过去的一切记录。</p>
            <p>他开始偷偷写日记、怀疑历史、爱上一个人。那些看似微小的行为，在这里都足以构成最危险的罪——<b>思想罪。</b></p>
            <div className="plot-footer">
              <span>一个普通人</span><b>→</b><span>一次微小怀疑</span><b>→</b><span>整个系统的反击</span>
            </div>
          </article>

          <aside className="quote-stack">
            <div className="quote-card quote-yellow">
              <span className="quote-mark">“</span>
              <p>谁控制过去，<br />谁就控制未来。</p>
              <small>— 党的口号</small>
            </div>
            <div className="tip-card">
              <span aria-hidden="true">💡</span>
              <div><b>阅读提示</b><p>感到压抑、迷惑很正常。先抓住“系统如何运转”，人物关系就会自然清晰。</p></div>
            </div>
          </aside>
        </div>
      </section>

      <section className="characters section-shell">
        <div className="section-heading compact">
          <p className="section-index">02 / 四个人，四种位置</p>
          <h2>认识他们，就抓住了故事</h2>
        </div>
        <div className="people-grid">
          {people.map((person, index) => (
            <article className="person-card" key={person.name}>
              <div className={`avatar avatar-${index + 1}`}><span>{person.mark}</span></div>
              <div className="person-number">0{index + 1}</div>
              <p className="person-role">{person.role}</p>
              <h3>{person.name}</h3>
              <p>{person.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="system" id="system">
        <div className="section-shell">
          <div className="section-heading light">
            <p className="section-index">03 / 恐怖的不是电幕</p>
            <h2>一个系统，如何进入你的大脑？</h2>
            <p>从语言到现实，它构成了一个严密的闭环。每一层都在拿走一点点独立判断的能力。</p>
          </div>
          <div className="layers">
            {controlLayers.map((layer) => (
              <details className={`layer layer-${layer.color}`} key={layer.number}>
                <summary>
                  <span className="layer-number">{layer.number}</span>
                  <span className="layer-label">{layer.label}</span>
                  <strong>{layer.title}</strong>
                  <span className="plus" aria-hidden="true">＋</span>
                </summary>
                <p>{layer.text}</p>
              </details>
            ))}
          </div>
          <div className="system-quote">
            <span className="boot" aria-hidden="true">⌁</span>
            <div>
              <p>“如果你要设想一幅未来的图景，就想象一只靴子，永远地踩在人的脸上。”</p>
              <small>权力不是手段，它本身就是目的。</small>
            </div>
          </div>
        </div>
      </section>

      <section className="experiment section-shell">
        <div className="experiment-card">
          <div className="equation">
            <span>2</span><i>＋</i><span>2</span><i>＝</i><span className="answer-four">4</span><span className="answer-five">5</span>
          </div>
          <div className="experiment-copy">
            <p className="section-index">04 / 这不是数学题</p>
            <h2>自由，就是说二加二等于四的自由。</h2>
            <p>当权力可以定义“2＋2＝5”，坚持事实的人就会被当成需要纠正的疯子。捍卫事实，正是在捍卫自由最小、也最坚硬的底线。</p>
          </div>
        </div>
      </section>

      <section className="why-read section-shell" id="read">
        <div className="section-heading">
          <p className="section-index">05 / 为什么是现在</p>
          <h2>它写于 1949 年，却在追问今天</h2>
          <p>奥威尔不是在预言某一种设备，而是在提醒我们：当人放弃判断，任何工具都可能变成权力的入口。</p>
        </div>
        <div className="today-grid">
          <article><span>01</span><b>数字足迹</b><p>当行为被持续记录，我们是否还保有不被观察的私人空间？</p></article>
          <article><span>02</span><b>算法喂养</b><p>当世界越来越“懂你”，你看到的究竟是真实，还是被筛选后的现实？</p></article>
          <article><span>03</span><b>语言贫瘠</b><p>当复杂问题只剩标签与立场，我们是否也在失去描述、理解和辩论的能力？</p></article>
        </div>
        <div className="warning-banner">
          <span className="warning-icon">!</span>
          <p><b>真正的警报：</b>最大的危险，也许不是有人强迫我们闭上眼睛，而是我们为了便利与安全感，主动交出了思考的权利。</p>
        </div>
      </section>

      <section className="start" id="start">
        <div className="section-shell start-inner">
          <div className="start-copy">
            <p className="section-index">准备好了吗？</p>
            <h2>别把它当作预言。<br />把它当作一面镜子。</h2>
            <p>第一次读《1984》，不必急着记住所有设定。带着三个问题进入大洋国：</p>
            <ol>
              <li><span>1</span>谁在定义我使用的语言？</li>
              <li><span>2</span>我相信的过去，有没有可靠的记录？</li>
              <li><span>3</span>面对多数人的答案，我是否仍敢说“二加二等于四”？</li>
            </ol>
          </div>
          <div className="reading-ticket">
            <p>YOUR NEXT READ</p>
            <strong>1984</strong>
            <span>GEORGE ORWELL</span>
            <div className="ticket-line" />
            <small>反乌托邦小说 · 1949</small>
            <b>从今天开始阅读 →</b>
          </div>
        </div>
      </section>

      <footer>
        <div className="section-shell footer-inner">
          <p><b>《1984》阅读分享</b><span>愿我们永远保有说出事实的勇气。</span></p>
          <a href="#top">回到顶部 ↑</a>
        </div>
      </footer>
    </main>
  );
}
