'use client'
 
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import Image from 'next/image'
import { CONTACT, PORTFOLIO_DRIVE, GALLERY, type VideoItem, type Category } from '@/data/site.config'
 
/* ─── types ────────────────────────────────────────────────── */
type Lang  = 'en' | 'ar'
type Phase = 'loading' | 'language' | 'site'
 
/* ─── helpers ──────────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1] as const
 
function t(lang: Lang, en: string, ar: string) {
  return lang === 'ar' ? ar : en
}
 
/* ─── Reveal ────────────────────────────────────────────────── */
function Reveal({
  children, delay = 0, className = '', dir = 'up',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  dir?: 'up' | 'left' | 'right' | 'none'
}) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -50px 0px' })
 
  const initial =
    dir === 'left'  ? { opacity: 0, x: -36 } :
    dir === 'right' ? { opacity: 0, x:  36 } :
    dir === 'none'  ? { opacity: 0 }          :
                      { opacity: 0, y:  28 }
 
  const animate = inView
    ? { opacity: 1, x: 0, y: 0, transition: { duration: 0.75, ease, delay } }
    : initial
 
  return (
    <motion.div ref={ref} initial={initial} animate={animate} className={className}>
      {children}
    </motion.div>
  )
}
 
/* ─── Particles ─────────────────────────────────────────────── */
function Particles() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = canvas.current; if (!c) return
    const ctx = c.getContext('2d')!
    let W = 0, H = 0, id = 0
    type P = { x:number; y:number; r:number; speed:number; op:number; maxOp:number; life:number; max:number }
    const pts: P[] = []
    const resize = () => { W = c.width = innerWidth; H = c.height = innerHeight }
    const spawn  = (rnd = false): P => ({
      x: Math.random() * W, y: rnd ? Math.random() * H : H + 5,
      r: Math.random() * 1.2 + 0.3, speed: Math.random() * 0.3 + 0.1,
      op: 0, maxOp: Math.random() * 0.30 + 0.05, life: 0, max: Math.random() * 500 + 200,
    })
    resize(); window.addEventListener('resize', resize)
    for (let i = 0; i < 40; i++) pts.push(spawn(true))
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i]; p.y -= p.speed; p.life++
        const f = p.life / p.max
        p.op = f < 0.1 ? f * 10 * p.maxOp : f > 0.8 ? (1 - f) * 5 * p.maxOp : p.maxOp
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(220,80,80,${Math.max(0, p.op)})`; ctx.fill()
        if (p.life >= p.max) { pts.splice(i, 1); pts.push(spawn()) }
      }
      id = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={canvas} className="fixed inset-0 pointer-events-none z-0" />
}
 
/* ─── Loader ────────────────────────────────────────────────── */
function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-8"
      style={{ background: 'linear-gradient(160deg,#2a0505,#180202,#220404)' }}
      exit={{ opacity: 0, transition: { duration: 0.7 } }}
    >
      {/* Corner marks */}
      {(['top-7 left-7 border-t border-l','top-7 right-7 border-t border-r',
         'bottom-7 left-7 border-b border-l','bottom-7 right-7 border-b border-r'] as const).map((c,i)=>(
        <motion.div key={i} className={`absolute w-8 h-8 border-[rgba(200,60,60,0.35)] ${c}`}
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay: 0.15 + i * 0.07 }} />
      ))}
 
      <motion.h1
        className="display text-[clamp(52px,10vw,100px)] tracking-[0.32em]"
        style={{ fontFamily:'Cormorant Garamond, serif' }}
        initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
        transition={{ duration:0.85, delay:0.4, ease }}>
        NEX<span style={{ color:'#c0392b' }}>.</span>
      </motion.h1>
 
      <motion.div className="w-48 h-px bg-white/10 overflow-hidden"
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.85 }}>
        <motion.div className="h-full" style={{ background:'linear-gradient(90deg,#6b0000,#c0392b)' }}
          initial={{ width:0 }} animate={{ width:'100%' }}
          transition={{ duration:2.0, delay:1.05, ease:'easeOut' }} />
      </motion.div>
 
      <motion.p className="text-[11px] tracking-[0.55em] uppercase"
        style={{ color:'rgba(253,240,240,0.35)' }}
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.05 }}>
        Initializing
      </motion.p>
    </motion.div>
  )
}
 
/* ─── Language Screen ───────────────────────────────────────── */
function LangScreen({ onSelect }: { onSelect: (l: Lang) => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-10"
      style={{ background: 'linear-gradient(160deg,#2a0505,#180202,#220404)' }}
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      transition={{ duration:0.5 }}
    >
      {/* ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background:'radial-gradient(ellipse 80% 55% at 50% 50%, rgba(120,0,0,0.22) 0%, transparent 70%)' }} />
 
      <motion.div className="w-px h-16 opacity-80"
        style={{ background:'linear-gradient(to bottom, transparent, #c0392b, transparent)' }}
        initial={{ scaleY:0 }} animate={{ scaleY:1 }} transition={{ delay:0.2, duration:0.6 }} />
 
      <motion.div className="text-center px-6"
        initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.35, duration:0.65 }}>
        <h1 className="display text-[clamp(26px,5vw,54px)] tracking-[0.14em] mb-4"
          style={{ fontFamily:'Cormorant Garamond, serif', color:'#fdf0f0' }}>
          Choose Your Language
        </h1>
        <p style={{ fontSize:'11px', letterSpacing:'0.45em', color:'rgba(253,240,240,0.38)', textTransform:'uppercase' }}>
          Select to continue &nbsp;/&nbsp; اختر للمتابعة
        </p>
      </motion.div>
 
      <motion.div className="flex gap-5 flex-wrap justify-center px-6"
        initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.55, duration:0.65 }}>
        {([
          { lang:'en' as Lang, label:'English', ar: false },
          { lang:'ar' as Lang, label:'العربية', ar: true  },
        ]).map(b => (
          <motion.button key={b.lang} onClick={() => onSelect(b.lang)}
            className="glass glass-hover relative overflow-hidden group cursor-pointer"
            style={{
              padding:'18px 52px',
              fontFamily: b.ar ? 'Tajawal, sans-serif' : 'Montserrat, sans-serif',
              fontSize: b.ar ? '18px' : '14px',
              letterSpacing: b.ar ? 0 : '0.22em',
              textTransform: b.ar ? 'none' : 'uppercase',
              color:'#fdf0f0',
              borderRadius:'16px',
            }}
            whileHover={{ y:-4, boxShadow:'0 16px 48px rgba(120,0,0,0.35)' }}
            whileTap={{ scale:0.97 }}>
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-350 rounded-2xl"
              style={{ background:'linear-gradient(135deg, rgba(139,0,0,0.55), rgba(91,0,0,0.45))' }} />
            <span className="relative z-10">{b.label}</span>
          </motion.button>
        ))}
      </motion.div>
 
      <motion.div className="w-px h-16 opacity-60"
        style={{ background:'linear-gradient(to bottom, #c0392b, transparent)' }}
        initial={{ scaleY:0 }} animate={{ scaleY:1 }} transition={{ delay:0.4, duration:0.6 }} />
    </motion.div>
  )
}
 
/* ─── Navbar ────────────────────────────────────────────────── */
function Navbar({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const rtl = lang === 'ar'
 
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 55)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
 
  const links = [
    { href:'#about',     en:'About',     ar:'عني'    },
    { href:'#portfolio', en:'Portfolio', ar:'أعمالي' },
    { href:'#contact',   en:'Contact',   ar:'تواصل'  },
  ]
 
  return (
    <motion.nav
      className={`fixed top-0 inset-x-0 z-[500] flex items-center justify-between
        px-5 md:px-16 transition-all duration-500
        ${scrolled ? 'py-3 border-b border-white/[0.08]' : 'py-5'}
        ${rtl ? 'flex-row-reverse' : ''}`}
      style={scrolled ? { background:'rgba(22,2,2,0.82)', backdropFilter:'blur(22px)' } : {}}
      initial={{ opacity:0, y:-18 }} animate={{ opacity:1, y:0 }}
      transition={{ duration:0.7, delay:0.2 }}>
 
      <a href="#hero"
        style={{ fontFamily:'Cormorant Garamond, serif', fontSize:'21px', fontWeight:300, letterSpacing:'0.3em', color:'#fdf0f0', textDecoration:'none' }}>
        NEX<span style={{ color:'#c0392b' }}>.</span>
      </a>
 
      {/* Desktop links */}
      <ul className={`hidden md:flex items-center gap-10 list-none ${rtl ? 'flex-row-reverse' : ''}`}>
        {links.map(l => (
          <li key={l.href}>
            <a href={l.href} className="nav-link"
              style={rtl ? { letterSpacing:0, fontSize:'15px' } : {}}>
              {t(lang, l.en, l.ar)}
            </a>
          </li>
        ))}
      </ul>
 
      <div className={`flex items-center gap-3 ${rtl ? 'flex-row-reverse' : ''}`}>
        <button
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          className="glass glass-hover"
          style={{ padding:'6px 18px', fontSize:'11px', letterSpacing:'0.22em', textTransform:'uppercase',
                   color:'rgba(253,240,240,0.55)', borderRadius:'100px', cursor:'pointer',
                   transition:'all .3s', border:'none' }}>
          {lang === 'en' ? 'AR' : 'EN'}
        </button>
 
        {/* Hamburger */}
        <button className="md:hidden flex flex-col gap-[5px] p-2 cursor-pointer"
          onClick={() => setOpen(!open)}>
          {[0,1,2].map(i => (
            <span key={i} className="block h-px w-5 transition-all duration-300"
              style={{
                background:'rgba(253,240,240,0.65)',
                transform: open && i===0 ? 'rotate(45deg) translateY(6px)' :
                           open && i===2 ? 'rotate(-45deg) translateY(-6px)' : 'none',
                opacity: open && i===1 ? 0 : 1,
              }} />
          ))}
        </button>
      </div>
 
      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={`absolute top-full left-0 right-0 py-6 px-6 flex flex-col gap-5 border-b border-white/[0.08]
              ${rtl ? 'items-end' : ''}`}
            style={{ background:'rgba(18,2,2,0.97)', backdropFilter:'blur(24px)' }}
            initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }}
            exit={{ opacity:0, y:-10 }} transition={{ duration:0.25 }}>
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                style={{ fontSize:'14px', letterSpacing: rtl ? 0 : '0.25em', textTransform:'uppercase',
                         color:'rgba(253,240,240,0.6)', textDecoration:'none',
                         fontFamily: rtl ? 'Tajawal, sans-serif' : 'Montserrat, sans-serif' }}>
                {t(lang, l.en, l.ar)}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
 
/* ─── Hero ──────────────────────────────────────────────────── */
function Hero({ lang }: { lang: Lang }) {
  const rtl = lang === 'ar'
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden px-5 md:px-16">
      <div className="absolute inset-0" style={{ background:'linear-gradient(160deg,#2a0505,#180202,#240404)' }} />
      <div className="absolute inset-0" style={{ background:'radial-gradient(ellipse 90% 65% at 65% 48%, rgba(120,15,15,0.32) 0%, transparent 68%)' }} />
      <div className="absolute inset-0 grid-bg" />
 
      {/* Orbs */}
      <motion.div className="absolute pointer-events-none"
        style={{ top:'6%', right:'-5%', width:'500px', height:'500px', borderRadius:'50%',
                 background:'radial-gradient(circle, rgba(130,8,8,0.24), transparent 68%)' }}
        animate={{ scale:[1,1.06,1] }} transition={{ duration:7, repeat:Infinity, ease:'easeInOut' }} />
      <motion.div className="absolute pointer-events-none"
        style={{ bottom:'12%', left:'2%', width:'260px', height:'260px', borderRadius:'50%',
                 background:'radial-gradient(circle, rgba(150,20,20,0.18), transparent 70%)' }}
        animate={{ scale:[1,1.10,1] }} transition={{ duration:9, repeat:Infinity, ease:'easeInOut', delay:2 }} />
 
      {/* Content */}
      <div className={`relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-20 ${rtl ? 'md:flex-row-reverse' : ''}`}>
 
        {/* Text */}
        <div className={`flex-1 ${rtl ? 'text-right' : ''}`}>
          <motion.div className={`flex items-center gap-3 mb-6 ${rtl ? 'flex-row-reverse justify-end' : ''}`}
            initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.7, delay:0.45, ease }}>
            <div className="pill">
              <span className="pill-dot" />
              {t(lang, 'Visual Creator & Editor', 'مبدع بصري ومونتير')}
            </div>
          </motion.div>
 
          <motion.div initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.9, delay:0.62, ease }}>
            <h1 className="display gradient-text" style={{ fontSize:'clamp(58px,10vw,128px)', fontFamily:'Cormorant Garamond, serif' }}>
              Nex Universe
            </h1>
            <h2 className="display outline-text" style={{ fontSize:'clamp(26px,4.5vw,60px)', marginTop:'4px',
              fontFamily:'Cormorant Garamond, serif', WebkitTextStroke:'1px rgba(253,240,240,0.28)' }}>
              {t(lang, 'HAITHAM LR', 'هيثم')}
            </h2>
          </motion.div>
 
          <motion.p style={{ marginTop:'22px', fontSize: rtl ? '16px':'13px', letterSpacing: rtl ? '0.02em':'0.38em',
            textTransform:'uppercase', color:'rgba(253,240,240,0.48)', fontFamily: rtl ? 'Tajawal,sans-serif':'Montserrat,sans-serif' }}
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.7, delay:0.88 }}>
            {t(lang, 'Video Creator — Editor', 'صانع محتوى — مونتير')}
          </motion.p>
 
          <motion.div className={`flex gap-4 mt-10 flex-wrap ${rtl ? 'flex-row-reverse' : ''}`}
            initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }}
            transition={{ duration:0.7, delay:1.08 }}>
            <a href="#portfolio" className="btn-red">{t(lang,'Explore Work','استكشف الأعمال')}</a>
            <a href="#contact"   className="btn-outline">{t(lang,'Get In Touch','تواصل معي')}</a>
          </motion.div>
        </div>
 
        {/* Photo */}
        <motion.div className="flex-shrink-0 w-[260px] md:w-[320px] lg:w-[370px]"
          initial={{ opacity:0, scale:0.92 }} animate={{ opacity:1, scale:1 }}
          transition={{ duration:1.0, delay:0.75, ease }}>
          <div className="relative">
            {/* Glow behind photo */}
            <div className="absolute -inset-6 rounded-[28px] pointer-events-none"
              style={{ background:'radial-gradient(circle, rgba(140,10,10,0.32), transparent 70%)', filter:'blur(24px)' }} />
            <div className="glass overflow-hidden" style={{ borderRadius:'24px', aspectRatio:'3/4' }}>
              <Image
                src="/nexpic.png"
                alt="Haitham Lr — Nex Universe"
                fill
                style={{ objectFit:'cover', objectPosition:'center top' }}
                priority
              />
              {/* Cinematic vignette overlay */}
              <div className="absolute inset-0 pointer-events-none"
                style={{ background:'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, transparent 35%, rgba(0,0,0,0.30) 100%)' }} />
              {/* Name badge */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass" style={{ padding:'10px 14px', borderRadius:'12px' }}>
                  <p style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'18px', fontWeight:300, color:'#fdf0f0', lineHeight:1.1 }}>
                    {t(lang,'Haitham Lr','هيثم')}
                  </p>
                  <p style={{ fontSize: rtl?'11px':'10px', letterSpacing: rtl?'0.02em':'0.3em',
                    textTransform:'uppercase', color:'rgba(253,240,240,0.45)', marginTop:'3px',
                    fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif' }}>
                    {t(lang,'Video Creator','صانع محتوى')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
 
      {/* Scroll cue */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:2.0 }}>
        <span style={{ fontSize:'9px', letterSpacing:'0.45em', color:'rgba(253,240,240,0.28)', textTransform:'uppercase' }}>
          {t(lang,'Scroll','مرر')}
        </span>
        <motion.div className="w-px h-12"
          style={{ background:'linear-gradient(to bottom, #c0392b, transparent)' }}
          animate={{ scaleY:[1,1.25,1], opacity:[0.35,1,0.35] }}
          transition={{ duration:2.5, repeat:Infinity }} />
      </motion.div>
    </section>
  )
}
 
/* ─── About ─────────────────────────────────────────────────── */
function About({ lang }: { lang: Lang }) {
  const rtl = lang === 'ar'
  const bodyText = t(lang,
    `I'm HAITHAM, a video creator specializing in video editing, visual storytelling, and content production.\n\nAlongside editing, I also provide scriptwriting, voice-over, motion graphics, and creative direction — supported by a talented team and enhanced with modern AI-powered workflows.\n\nMy goal is simple: Create content that captures attention, keeps viewers engaged, and delivers results.`,
    `أنا هيثم، صانع محتوى متخصص في المونتاج، السرد البصري، وإنتاج المحتوى الرقمي.\n\nإلى جانب المونتاج، أقدم أيضاً خدمات كتابة السيناريو، التعليق الصوتي، الموشن جرافيك، والإخراج الإبداعي — بدعم فريق متميز وتقنيات ذكاء اصطناعي حديثة.\n\nهدفي بسيط: صنع محتوى يشد الانتباه، يُبقي المشاهد مرتبطاً، ويحقق نتائج فعلية.`
  )
 
  return (
    <section id="about" className="wrap">
      <div className={`max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center ${rtl ? 'md:grid-flow-dense' : ''}`}>
 
        {/* Photo card */}
        <Reveal dir={rtl ? 'right' : 'left'} className={rtl ? 'md:col-start-2' : ''}>
          <div className="relative max-w-[340px] mx-auto md:max-w-full">
            <div className="absolute -inset-5 rounded-[32px] pointer-events-none"
              style={{ background:'radial-gradient(circle, rgba(130,10,10,0.28), transparent 70%)', filter:'blur(28px)' }} />
            <div className="glass overflow-hidden" style={{ borderRadius:'22px', aspectRatio:'4/5' }}>
              <Image src="/nexpic.png" alt="Haitham Lr" fill
                style={{ objectFit:'cover', objectPosition:'center top' }} />
              <div className="absolute inset-0 pointer-events-none"
                style={{ background:'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, transparent 40%, rgba(0,0,0,0.25) 100%)' }} />
            </div>
            {/* Stat strip */}
            <div className="absolute -bottom-5 left-4 right-4">
              <div className="glass grid grid-cols-3 gap-1" style={{ padding:'14px 10px', borderRadius:'16px' }}>
                {[{n:'3+',en:'Years',ar:'سنوات'},{n:'50+',en:'Projects',ar:'مشروع'},{n:'∞',en:'Passion',ar:'شغف'}].map(s=>(
                  <div key={s.n} className="text-center">
                    <div style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'26px', fontWeight:300, color:'#e05050' }}>{s.n}</div>
                    <div style={{ fontSize: rtl?'11px':'9px', letterSpacing: rtl?0:'0.28em', textTransform:'uppercase',
                      color:'rgba(253,240,240,0.42)', fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif' }}>
                      {t(lang,s.en,s.ar)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
 
        {/* Text */}
        <div className={`flex flex-col gap-6 ${rtl ? 'text-right' : ''} pt-6 md:pt-0`}>
          <Reveal>
            <div className="pill">{t(lang,'The Story','القصة')}</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display" style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(36px,5vw,66px)' }}>
              {t(lang,'Haitham Lr','هيثم')}
            </h2>
          </Reveal>
          <Reveal delay={0.18}>
            <div style={{ fontSize: rtl?'16px':'15px', lineHeight: rtl?'2.1':'1.95',
              color:'rgba(253,240,240,0.65)', fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif' }}>
              {bodyText.split('\n\n').map((para, i) => (
                <p key={i} style={{ marginBottom: i < 2 ? '18px' : 0 }}>{para}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.26}>
            <a href="#contact" className="btn-red" style={{ alignSelf: rtl ? 'flex-end' : 'flex-start' }}>
              {t(lang,'Work With Me','تعاون معي')}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
 
/* ─── Portfolio ─────────────────────────────────────────────── */
function Portfolio({ lang }: { lang: Lang }) {
  const [activeGallery, setActiveGallery] = useState<Category | null>(null)
  const [activeVideo,   setActiveVideo]   = useState<VideoItem | null>(null)
  const rtl = lang === 'ar'
 
  const openGallery = (cat: Category) => { setActiveGallery(cat); document.body.style.overflow = 'hidden' }
  const closeGallery = () => { setActiveGallery(null); document.body.style.overflow = '' }
  const openVideo  = (v: VideoItem) => setActiveVideo(v)
  const closeVideo = () => setActiveVideo(null)
 
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') { closeVideo(); closeGallery() } }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [])
 
  return (
    <section id="portfolio" className="wrap">
      <div className="max-w-6xl mx-auto">
 
        <Reveal className={`mb-3 ${rtl ? 'text-right' : ''}`}>
          <div className="pill">{t(lang,'Selected Work','أعمال مختارة')}</div>
        </Reveal>
        <Reveal delay={0.08} className={`mb-3 ${rtl ? 'text-right' : ''}`}>
          <h2 className="display" style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(36px,5vw,68px)' }}>
            {t(lang,'Portfolio','أعمالي')}
          </h2>
        </Reveal>
        <Reveal delay={0.14} className={`mb-14 ${rtl ? 'text-right' : ''}`}>
          <p style={{ fontSize: rtl?'16px':'15px', color:'rgba(253,240,240,0.50)',
            fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif', maxWidth:'480px' }}>
            {t(lang,'Three disciplines. One unified vision.','ثلاثة تخصصات. رؤية واحدة موحدة.')}
          </p>
        </Reveal>
 
        {/* Category cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {GALLERY.map((cat, i) => (
            <Reveal key={cat.key} delay={i * 0.09}>
              <motion.div
                className="glass glass-hover cursor-pointer overflow-hidden flex flex-col gap-5 relative"
                style={{ padding:'32px 28px', minHeight:'340px' }}
                onClick={() => openGallery(cat)}
                whileTap={{ scale:0.98 }}>
                {/* tint */}
                <div className="absolute inset-0 pointer-events-none rounded-[18px]"
                  style={{ background:`radial-gradient(ellipse at 30% 80%, ${cat.videos[0].accent}, transparent 65%)`, opacity:0.7 }} />
 
                <div className={`relative z-10 ${rtl ? 'text-right' : ''}`}>
                  <p style={{ fontSize:'10px', letterSpacing:'0.5em', color:'#e05050', textTransform:'uppercase', marginBottom:'12px',
                    fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif' }}>{cat.number}</p>
                  <div style={{ fontSize:'30px', marginBottom:'10px' }}>{cat.icon}</div>
                  <h3 className="display" style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'28px', color:'#fdf0f0', marginBottom:'10px' }}>
                    {t(lang, cat.titleEn, cat.titleAr)}
                  </h3>
                  <p style={{ fontSize: rtl?'14px':'13px', color:'rgba(253,240,240,0.50)', lineHeight:'1.7',
                    fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif' }}>
                    {t(lang, cat.descEn, cat.descAr)}
                  </p>
                </div>
 
                <div className={`relative z-10 mt-auto flex items-center gap-3 ${rtl?'flex-row-reverse justify-end':''}`}
                  style={{ fontSize:'10px', letterSpacing:'0.35em', textTransform:'uppercase', color:'#e05050',
                    fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif' }}>
                  <div style={{ width:'18px', height:'1px', background:'#c0392b' }} />
                  <span style={rtl?{letterSpacing:0,fontSize:'12px'}:{}}>{t(lang,'View Gallery','عرض المعرض')}</span>
                </div>
 
                <div className="absolute top-5 right-5 z-10"
                  style={{ fontSize:'10px', letterSpacing:'0.18em', color:'rgba(253,240,240,0.30)',
                    fontFamily:'Montserrat,sans-serif' }}>
                  {cat.videos.length} {t(lang,'videos','مقطع')}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
 
        {/* Full portfolio button */}
        <Reveal delay={0.25}>
          <div className="flex justify-center">
            <a href={PORTFOLIO_DRIVE} target="_blank" rel="noopener noreferrer"
              className="glass glass-hover group flex items-center gap-5 no-underline"
              style={{ padding:'22px 36px', borderRadius:'20px', minWidth:'320px', justifyContent:'space-between' }}>
              <div className={rtl?'text-right':''}>
                <p style={{ fontSize:'10px', letterSpacing:'0.42em', textTransform:'uppercase', color:'#e05050', marginBottom:'5px',
                  fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif',
                  ...(rtl?{letterSpacing:'0.04em',fontSize:'12px'}:{}) }}>
                  {t(lang,'Explore All Projects','استكشف جميع الأعمال')}
                </p>
                <p className="display" style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'22px', color:'#fdf0f0' }}>
                  {t(lang,'Full Portfolio','المحفظة الكاملة')}
                  {' '}<span style={{ opacity:0.5 }}>{rtl?'←':'→'}</span>
                </p>
              </div>
              <div className="glass flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:border-[rgba(255,140,140,0.4)]"
                style={{ width:'48px', height:'48px', borderRadius:'12px', fontSize:'18px', color:'rgba(253,240,240,0.5)' }}>
                ↗
              </div>
            </a>
          </div>
        </Reveal>
      </div>
 
      {/* ── Gallery overlay ── */}
      <AnimatePresence>
        {activeGallery && (
          <motion.div className="fixed inset-0 z-[800] flex flex-col overflow-y-auto"
            style={{ background:'rgba(14,1,1,0.96)', backdropFilter:'blur(32px)' }}
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} transition={{ duration:0.35 }}>
 
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.07]"
              style={{ padding:'20px clamp(16px,5vw,60px)', background:'rgba(16,1,1,0.92)', backdropFilter:'blur(22px)' }}>
              <div className={rtl?'text-right':''}>
                <p style={{ fontSize:'10px', letterSpacing:'0.5em', textTransform:'uppercase', color:'#e05050', marginBottom:'4px',
                  fontFamily:'Montserrat,sans-serif', ...(rtl?{letterSpacing:'0.04em'}:{}) }}>
                  {activeGallery.number}
                </p>
                <h2 className="display" style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(24px,4vw,46px)', color:'#fdf0f0' }}>
                  {t(lang, activeGallery.titleEn, activeGallery.titleAr)}
                </h2>
              </div>
              <motion.button onClick={closeGallery}
                className="glass glass-hover flex items-center justify-center cursor-pointer"
                style={{ width:'44px', height:'44px', borderRadius:'50%', fontSize:'16px', color:'#fdf0f0', border:'none' }}
                whileHover={{ scale:1.08 }} whileTap={{ scale:0.93 }}>
                ✕
              </motion.button>
            </div>
 
            {/* Video grid — no titles, just videos */}
            <div style={{ padding:'48px clamp(16px,5vw,60px)', flex:1 }}>
              <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                initial="hidden" animate="visible"
                variants={{ visible:{ transition:{ staggerChildren:0.07 } } }}>
                {activeGallery.videos.map(v => (
                  <motion.div key={v.id}
                    className="glass glass-hover overflow-hidden cursor-pointer group relative"
                    style={{ borderRadius:'16px', aspectRatio:'16/9' }}
                    variants={{ hidden:{opacity:0,y:22}, visible:{opacity:1,y:0,transition:{duration:0.55,ease}} }}
                    onClick={() => openVideo(v)}>
                    {/* Drive iframe preview */}
                    <iframe src={v.embedUrl}
                      className="absolute inset-0 w-full h-full border-none pointer-events-none"
                      allow="autoplay" title="video" />
                    {/* click overlay */}
                    <div className="absolute inset-0"
                      style={{ background:'linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)' }} />
                    {/* Play button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div className="flex items-center justify-center"
                        style={{ width:'48px', height:'48px', borderRadius:'50%',
                                 border:'1px solid rgba(255,255,255,0.30)',
                                 background:'rgba(0,0,0,0.35)', backdropFilter:'blur(10px)' }}
                        whileHover={{ scale:1.14 }}>
                        <svg viewBox="0 0 24 24" style={{ width:'16px', height:'16px', fill:'white', marginLeft:'2px' }}>
                          <polygon points="5,3 19,12 5,21" />
                        </svg>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
 
      {/* ── Video modal ── */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div className="fixed inset-0 z-[900] flex items-center justify-center"
            style={{ background:'rgba(0,0,0,0.94)', padding:'16px md:48px' }}
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} transition={{ duration:0.3 }}
            onClick={closeVideo}>
            <motion.div className="relative w-full" style={{ maxWidth:'900px' }}
              initial={{ scale:0.94, opacity:0 }} animate={{ scale:1, opacity:1 }}
              exit={{ scale:0.94, opacity:0 }} transition={{ duration:0.38, ease }}
              onClick={e => e.stopPropagation()}>
              <button onClick={closeVideo}
                className="glass glass-hover flex items-center justify-center cursor-pointer"
                style={{ position:'absolute', top:'-48px', right:0, width:'40px', height:'40px',
                         borderRadius:'50%', fontSize:'14px', color:'#fdf0f0', border:'none' }}>
                ✕
              </button>
              <div className="glass overflow-hidden" style={{ borderRadius:'18px', aspectRatio:'16/9' }}>
                <iframe src={activeVideo.embedUrl} className="w-full h-full border-none"
                  allowFullScreen allow="autoplay; encrypted-media" title="video" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
 
/* ─── Contact ───────────────────────────────────────────────── */
function Contact({ lang }: { lang: Lang }) {
  const rtl = lang === 'ar'
 
  const contacts = [
    {
      label:'Instagram', value:'@nex.universe', href:CONTACT.instagram,
      icon:(
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width:'20px',height:'20px' }}>
          <rect x="2" y="2" width="20" height="20" rx="5"/>
          <circle cx="12" cy="12" r="5"/>
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
        </svg>
      ),
    },
    {
      label:'TikTok', value:'@nex.universe', href:CONTACT.tiktok,
      icon:(
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width:'20px',height:'20px' }}>
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.23 8.23 0 0 0 4.82 1.55V6.78a4.85 4.85 0 0 1-1.05-.09z"/>
        </svg>
      ),
    },
    {
      label:'Telegram', value:'@alphanex7', href:CONTACT.telegram,
      icon:(
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width:'20px',height:'20px' }}>
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
        </svg>
      ),
    },
    {
      label:'WhatsApp', value:'+213 549 574 454', href:CONTACT.whatsapp,
      icon:(
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ width:'20px',height:'20px' }}>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
        </svg>
      ),
    },
    {
      label: t(lang,'Email','البريد'), value:CONTACT.email, href:`mailto:${CONTACT.email}`,
      icon:(
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ width:'20px',height:'20px' }}>
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="M2 7l10 7 10-7"/>
        </svg>
      ),
    },
  ]
 
  return (
    <section id="contact" className="wrap">
      <div className="max-w-4xl mx-auto">
 
        <Reveal className={`mb-3 ${rtl?'text-right':''}`}>
          <div className="pill">{t(lang,"Let's Connect",'لنتواصل')}</div>
        </Reveal>
        <Reveal delay={0.08} className={`mb-3 ${rtl?'text-right':''}`}>
          <h2 className="display" style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(36px,5vw,68px)' }}>
            {t(lang,'Contact','تواصل')}
          </h2>
        </Reveal>
        <Reveal delay={0.14} className={`mb-12 ${rtl?'text-right':''}`}>
          <p style={{ fontSize: rtl?'16px':'15px', color:'rgba(253,240,240,0.50)', maxWidth:'460px',
            fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif', lineHeight:'1.8' }}>
            {t(lang,
              'Ready to build something extraordinary together? Reach out through any channel.',
              'هل أنت مستعد لنبني شيئاً استثنائياً معاً؟ تواصل من خلال أي قناة.'
            )}
          </p>
        </Reveal>
 
        <div className="flex flex-col gap-3">
          {contacts.map((c, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <a href={c.href} target="_blank" rel="noopener noreferrer"
                className="glass glass-hover group flex items-center gap-4 no-underline relative"
                style={{ padding:'18px 22px', ...(rtl?{flexDirection:'row-reverse' as const}:{}) }}>
                {/* left accent */}
                <div className="absolute top-3 bottom-3 scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-center"
                  style={{ [rtl?'right':'left']:0, width:'2px', background:'#c0392b', borderRadius:'2px' }} />
                {/* icon */}
                <div className="glass flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:border-[rgba(220,80,80,0.4)]"
                  style={{ width:'44px', height:'44px', borderRadius:'12px', color:'rgba(253,240,240,0.55)' }}>
                  {c.icon}
                </div>
                {/* text */}
                <div className={`flex-1 min-w-0 ${rtl?'text-right':''}`}>
                  <p style={{ fontSize:'10px', letterSpacing:'0.38em', textTransform:'uppercase', color:'#e05050', marginBottom:'3px',
                    fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif', ...(rtl?{letterSpacing:'0.04em',fontSize:'11px'}:{}) }}>
                    {c.label}
                  </p>
                  <p style={{ fontSize:'14px', color:'rgba(253,240,240,0.60)', fontFamily:'Montserrat,sans-serif',
                    transition:'color .3s' }} className="group-hover:text-[#fdf0f0] truncate">
                    {c.value}
                  </p>
                </div>
                <span style={{ color:'rgba(253,240,240,0.22)', fontSize:'18px', flexShrink:0,
                  transition:'color .3s' }} className="group-hover:text-[rgba(253,240,240,0.55)]">
                  {rtl ? '←' : '→'}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
 
/* ─── Footer ────────────────────────────────────────────────── */
function Footer({ lang }: { lang: Lang }) {
  const rtl = lang === 'ar'
  return (
    <footer className="divider">
      <div className={`wrap py-8 flex flex-col md:flex-row items-center justify-between gap-4 ${rtl?'md:flex-row-reverse':''}`}
        style={{ paddingTop:'32px', paddingBottom:'32px' }}>
        <div className="display" style={{ fontFamily:'Cormorant Garamond,serif', fontSize:'18px', letterSpacing:'0.25em', color:'rgba(253,240,240,0.38)' }}>
          NEX<span style={{ color:'#c0392b' }}>.</span>UNIVERSE
        </div>
        <p style={{ fontSize:'11px', letterSpacing:'0.18em', color:'rgba(253,240,240,0.22)', fontFamily:'Montserrat,sans-serif' }}>
          {t(lang,'© 2025 Haitham Lr','© 2025 هيثم لر')}
        </p>
        <p style={{ fontSize:'11px', letterSpacing: rtl?'0.02em':'0.15em', color:'rgba(253,240,240,0.22)',
          fontFamily: rtl?'Tajawal,sans-serif':'Montserrat,sans-serif' }}>
          {t(lang,'Every Frame Tells a Story','كل إطار يروي قصة')}
        </p>
      </div>
    </footer>
  )
}
 
/* ─── Root ──────────────────────────────────────────────────── */
export default function Page() {
  const [phase, setPhase] = useState<Phase>('loading')
  const [lang,  setLangS] = useState<Lang>('en')
 
  /* auto-advance loader → language screen */
  useEffect(() => {
    const id = setTimeout(() => setPhase('language'), 2800)
    return () => clearTimeout(id)
  }, [])
 
  const chooseLang = (l: Lang) => {
    setLangS(l)
    setPhase('site')
    const html = document.documentElement
    if (l === 'ar') {
      html.setAttribute('lang','ar'); html.setAttribute('dir','rtl')
      document.body.classList.add('rtl')
    } else {
      html.setAttribute('lang','en'); html.setAttribute('dir','ltr')
      document.body.classList.remove('rtl')
    }
  }
 
  return (
    <>
      <Particles />
 
      <AnimatePresence mode="wait">
        {phase === 'loading'  && <Loader     key="loader" />}
        {phase === 'language' && <LangScreen key="lang" onSelect={chooseLang} />}
      </AnimatePresence>
 
      <AnimatePresence>
        {phase === 'site' && (
          <motion.div key="site" initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration:0.8 }}>
            <Navbar lang={lang} setLang={chooseLang} />
            <main>
              <Hero      lang={lang} />
              <div className="divider" />
              <About     lang={lang} />
              <div className="divider" />
              <Portfolio lang={lang} />
              <div className="divider" />
              <Contact   lang={lang} />
            </main>
            <Footer lang={lang} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}