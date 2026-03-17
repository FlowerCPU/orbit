"use client";

import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    /* ── Detect touch device ── */
const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

const cur  = document.getElementById('cur');
const ring = document.getElementById('ring');

if(!isTouch){
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',(e: MouseEvent)=>{
    mx=e.clientX; my=e.clientY;
    if(cur){ cur.style.left=mx+'px'; cur.style.top=my+'px'; }
  });
  function animRing(){
    rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
    if(ring){ ring.style.left=rx+'px'; ring.style.top=ry+'px'; }
    requestAnimationFrame(animRing);
  }
  animRing();
  document.querySelectorAll('a,button').forEach((el: Element)=>{
    el.addEventListener('mouseenter',()=>{
      if(cur){ cur.style.width='20px'; cur.style.height='20px'; }
      if(ring){ ring.style.width='60px'; ring.style.height='60px'; }
    });
    el.addEventListener('mouseleave',()=>{
      if(cur){ cur.style.width='12px'; cur.style.height='12px'; }
      if(ring){ ring.style.width='40px'; ring.style.height='40px'; }
    });
  });
} else {
  if(cur){ cur.style.display='none'; }
  if(ring){ ring.style.display='none'; }
  document.body.style.cursor='auto';
  document.querySelectorAll('.f-sub').forEach((b: Element)=>(b as HTMLElement).style.cursor='pointer');
}

const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

function openMobile(){
  menuOpen = true;
  burger?.classList.add('open');
  mobileMenu?.classList.add('open');
  document.body.style.overflow='hidden';
}
function closeMobile(){
  menuOpen = false;
  burger?.classList.remove('open');
  mobileMenu?.classList.remove('open');
  document.body.style.overflow='';
}

burger?.addEventListener('click',()=> menuOpen ? closeMobile() : openMobile());

document.addEventListener('click',(e: MouseEvent)=>{
  if(menuOpen && !burger?.contains(e.target as Node) && !mobileMenu?.contains(e.target as Node)){
    closeMobile();
  }
});

window.addEventListener('resize',()=>{
  if(window.innerWidth >= 768) closeMobile();
});

const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('on'); });
},{threshold:.1});

document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
  }, []);

  return (
    <>
<div className="cursor" id="cur"></div>
<div className="cursor-ring" id="ring"></div>

<nav>
  <a href="#" className="nav-logo">
    ORBIT<div className="nav-logo-dot"></div>
  </a>
  <ul className="nav-links">
    <li><a href="#tracks">Треки</a></li>
    <li><a href="#process">Как попасть</a></li>
    <li><a href="#apply">Заявка</a></li>
    <li><a href="#apply" className="nav-pill">Подать заявку →</a></li>
  </ul>
  <button className="burger" id="burger" aria-label="Меню">
    <span></span><span></span><span></span>
  </button>
</nav>

<div className="mobile-menu" id="mobileMenu">
  <a href="#tracks">Треки</a>
  <a href="#process">Как попасть</a>
  <a href="#apply">Заявка</a>
  <a href="#apply">Подать заявку →</a>
</div>

<section className="hero">
  <div className="hero-left">
    <div className="hero-tag">
      <span className="hero-tag-bar"></span>
      Стажировка · Набор 2025
    </div>
    <h1 className="hero-h1">
      ТВОЙ<br/>
      <span className="italic">первый</span><br/>
      <span className="underlined">ПРОРЫВ</span>
    </h1>
    <p className="hero-sub">
      Три месяца реальных задач в продуктовой IT-компании.
      Ментор из индустрии, боевые проекты и прямой путь
      в штат — для тех, кто не останавливается.
    </p>
    <div className="hero-btns">
      <a href="#apply" className="btn-main">Подать заявку →</a>
      <a href="#tracks" className="btn-sec">Смотреть треки</a>
    </div>
  </div>
  <div className="hero-right">
    <div className="status-row">
      <div className="live-dot"></div>
      <span style={{fontFamily:"'Syne Mono',monospace",fontSize:".6rem",letterSpacing:".18em",textTransform:"uppercase",color:"var(--ink-3)"}}>Набор открыт · до 01.06.2025</span>
    </div>
    <div className="bento">
      <div className="card card-violet"><div className="card-num">6</div><div className="card-lbl">Треков</div></div>
      <div className="card card-paper card-tall">
        <div><div className="card-title" style={{fontFamily:"'Fraunces',serif",fontSize:"1.3rem",fontWeight:900}}>Junior<br/>Engineer<br/>Programme</div></div>
        <div style={{fontFamily:"'Syne Mono',monospace",fontSize:".55rem",textTransform:"uppercase",color:"var(--ink-3)"}}>2025 · Hybrid</div>
      </div>
      <div className="card card-amber"><div className="card-num">87%</div><div className="card-lbl">В штат</div></div>
      <div className="card card-sage"><div className="card-num">3mo</div><div className="card-lbl">Программа</div></div>
      <div className="card card-dark card-wide">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><div className="card-num" style={{fontSize:"2rem"}}>200+</div><div className="card-lbl">Инженеров</div></div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:"3rem",fontWeight:900,color:"rgba(255,255,255,.08)"}}>φ</div>
        </div>
      </div>
    </div>
  </div>
</section>

<div className="marquee-wrap">
  <div className="marquee-track">
    {["Backend Engineering","Frontend Development","Machine Learning","DevOps & Cloud","Product Design","QA Engineering","Backend Engineering","Frontend Development","Machine Learning","DevOps & Cloud","Product Design","QA Engineering"].map((item,i)=>(
      <div key={i} className="marquee-item"><div className="marquee-dot"></div>{item}</div>
    ))}
  </div>
</div>

<section className="about" id="about">
  <div className="about-left reveal">
    <div className="golden-rect"><div className="golden-rect-inner"></div></div>
    <div className="stat-stack">
      <div className="stat-card"><div className="stat-n">87<span>%</span></div><div className="stat-d">Переход в штат</div></div>
      <div className="stat-card"><div className="stat-n">12<span>+</span></div><div className="stat-d">Лет на рынке</div></div>
      <div className="stat-card"><div className="stat-n">200<span>+</span></div><div className="stat-d">Инженеров</div></div>
      <div className="stat-card"><div className="stat-n">6</div><div className="stat-d">Треков</div></div>
    </div>
  </div>
  <div className="about-right reveal d2">
    <div className="section-eyebrow">Кто мы</div>
    <h2 className="section-h">Компания,<br/>которая <em>строит</em></h2>
    <div className="about-body">
      <p>ORBIT — продуктовая IT-компания с командой 200+ инженеров. Мы делаем инфраструктурные инструменты, которыми пользуются тысячи команд по всему миру.</p>
      <p>Стажировка — это не кофе и не «посмотри как мы работаем». Ты получаешь своего ментора, реальный продуктовый тред и возможность перейти в штат по итогам.</p>
    </div>
  </div>
</section>

<section className="tracks" id="tracks">
  <div className="tracks-intro reveal">
    <div>
      <div className="section-eyebrow">Направления</div>
      <h2 className="section-h">Шесть <em>треков</em><br/>— один путь</h2>
    </div>
    <p className="tracks-note">Каждое направление — реальный продуктовый контекст и ментор, который прошёл этот путь сам.</p>
  </div>
  <div className="tracks-organic">
    <div className="tcard tc-1 reveal"><div><div className="tc-idx">01 · Backend</div><div className="tc-name">Backend<br/>Engineering</div></div><p className="tc-desc">Микросервисы, высоконагруженные API, Kafka и распределённые системы.</p><div className="tc-chips"><span className="tc-chip">Go</span><span className="tc-chip">PostgreSQL</span><span className="tc-chip">Kafka</span><span className="tc-chip">Redis</span></div></div>
    <div className="tcard tc-2 reveal d1"><div><div className="tc-idx">02 · Frontend</div><div className="tc-name">Frontend<br/>Engineering</div></div><p className="tc-desc">Компонентные системы, производительность и UX-инженерия.</p><div className="tc-chips"><span className="tc-chip">React</span><span className="tc-chip">TypeScript</span><span className="tc-chip">Vite</span></div></div>
    <div className="tcard tc-3 reveal d1"><div><div className="tc-idx">03 · DevOps</div><div className="tc-name">DevOps &amp;<br/>Cloud</div></div><p className="tc-desc">CI/CD, облачная инфра, культура надёжных деплоев.</p><div className="tc-chips"><span className="tc-chip">Kubernetes</span><span className="tc-chip">Terraform</span><span className="tc-chip">AWS</span></div></div>
    <div className="tcard tc-4 reveal d2"><div><div className="tc-idx">04 · ML</div><div className="tc-name">Machine<br/>Learning</div></div><p className="tc-desc">MLOps, модели в продакшне и работа с реальными датасетами.</p><div className="tc-chips"><span className="tc-chip">PyTorch</span><span className="tc-chip">MLflow</span><span className="tc-chip">Python</span></div></div>
    <div className="tcard tc-5 reveal d2"><div><div className="tc-idx">05 · QA</div><div className="tc-name">Quality<br/>Assurance</div></div><p className="tc-desc">Автоматизация тестирования, нагрузочные тесты, культура качества.</p><div className="tc-chips"><span className="tc-chip">Playwright</span><span className="tc-chip">k6</span></div></div>
    <div className="tcard tc-6 reveal d1"><div><div className="tc-idx">06 · Design</div><div className="tc-name" style={{fontSize:"1.6rem"}}>Product Design</div><p className="tc-desc" style={{maxWidth:"500px",marginTop:".5rem"}}>UX-исследования, дизайн-системы и тесное взаимодействие с инженерами.</p></div><div className="tc-chips"><span className="tc-chip">Figma</span><span className="tc-chip">UX Research</span><span className="tc-chip">Prototyping</span></div></div>
  </div>
</section>

<section className="process" id="process">
  <div className="reveal">
    <div className="section-eyebrow">Как попасть</div>
    <h2 className="section-h">Честный<br/><em>процесс</em></h2>
  </div>
  <div className="process-grid">
    <div className="process-visual reveal">
      <div className="fib-art">
        <div className="fib-sq fib-sq-1"></div><div className="fib-sq fib-sq-2"></div>
        <div className="fib-sq fib-sq-3"></div><div className="fib-sq fib-sq-4"></div>
        <div className="fib-sq fib-sq-5"></div>
        <div className="fib-label">Golden Ratio · φ = 1.618</div>
      </div>
    </div>
    <div className="steps-list">
      <div className="step reveal"><div className="step-n">01</div><div><div className="step-title">Заявка</div><p className="step-body">Форма, портфолио или GitHub. Без лишней бюрократии.</p></div></div>
      <div className="step reveal d1"><div className="step-n">02</div><div><div className="step-title">Тестовое задание</div><p className="step-body">Небольшое задание по треку. Оцениваем мышление, не код.</p></div></div>
      <div className="step reveal d2"><div className="step-n">03</div><div><div className="step-title">Интервью</div><p className="step-body">Один звонок с ментором. Задач со звёздочкой нет.</p></div></div>
      <div className="step reveal d3"><div className="step-n">04</div><div><div className="step-title">Оффер</div><p className="step-body">Ответ за 5 рабочих дней. Если отказ — объясним почему.</p></div></div>
    </div>
  </div>
</section>

<section className="cta" id="apply">
  <div className="reveal">
    <div className="section-eyebrow">Дедлайн · 01 июня 2025</div>
    <h2 className="cta-bigtext">ГОТОВ<br/><span className="italic">начать</span><br/><span className="amber">СТРОИТЬ?</span></h2>
    <p className="cta-sub">Мы ищем тех, кто умеет думать самостоятельно, не боится ошибаться и хочет расти быстро.</p>
    <div className="hero-btns">
      <a href="#apply" className="btn-main">Подать заявку →</a>
      <a href="#tracks" className="btn-sec">Смотреть треки</a>
    </div>
  </div>
  <div className="form-wrap reveal d2">
    <div className="form-title">Подать заявку</div>
    <div className="f-row"><label className="f-lbl">Имя и фамилия</label><input className="f-in" type="text" placeholder="Иван Иванов"/></div>
    <div className="f-row"><label className="f-lbl">Email</label><input className="f-in" type="email" placeholder="ivan@mail.ru"/></div>
    <div className="f-row"><label className="f-lbl">Направление</label>
      <select className="f-sel"><option value="">Выбери трек</option><option>Backend Engineering</option><option>Frontend Engineering</option><option>DevOps & Cloud</option><option>Machine Learning</option><option>QA Engineering</option><option>Product Design</option></select>
    </div>
    <div className="f-row"><label className="f-lbl">GitHub / Portfolio</label><input className="f-in" type="url" placeholder="https://github.com/..."/></div>
    <button className="f-sub">Отправить заявку →</button>
  </div>
</section>

<footer>
  <div className="foot-logo">ORBIT<span>.</span></div>
  <div className="foot-meta">Internship Programme · 2025 · All rights reserved</div>
</footer>
    </>
  );
}