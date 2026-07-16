import { useState, useEffect, useRef } from 'react'
import vid1 from '@/imports/VID1.mp4'
import vid2 from '@/imports/VID2.mp4'
import vid3 from '@/imports/VID3.mp4'

const NAV_ITEMS = ['WORKS', 'ABOUT', 'CONTACT']
const NAV_TARGET: Record<string, string> = {
  WORKS: 'works',
  ABOUT: 'about',
  CONTACT: 'letswork',
}

const WORKS = [
  {
    id: 1,
    title: 'Sunday Service Highlights',
    category: 'Church Media',
    year: '2024',
    type: 'video' as const,
    src: vid1,
  },
  {
    id: 2,
    title: 'Worship Night Recap',
    category: 'Event Coverage',
    year: '2024',
    type: 'video' as const,
    src: vid2,
  },
  {
    id: 3,
    title: 'Youth Program Reel',
    category: 'Short-Form Video',
    year: '2024',
    type: 'video' as const,
    src: vid3,
  },
  {
    id: 4,
    title: 'Community Testimonials',
    category: 'Storytelling',
    year: '2023',
    type: 'image' as const,
    src: 'https://images.unsplash.com/photo-1522158637959-30385a09e0da?w=600&h=800&fit=crop&auto=format',
  },
  {
    id: 5,
    title: 'Concert Aftermovie',
    category: 'Event Coverage',
    year: '2023',
    type: 'image' as const,
    src: 'https://images.unsplash.com/photo-1579975194233-8a4c97b11f1b?w=600&h=800&fit=crop&auto=format',
  },
  {
    id: 6,
    title: 'Behind the Lens',
    category: 'Documentary',
    year: '2023',
    type: 'image' as const,
    src: 'https://images.unsplash.com/photo-1641146715549-58d8d543ae90?w=600&h=800&fit=crop&auto=format',
  },
]

const SKILLS = [
  { label: 'Short-Form Video Editing', level: 90 },
  { label: 'CapCut', level: 92 },
  { label: 'Visual Storytelling', level: 85 },
  { label: 'Audio Synchronization', level: 78 },
  { label: 'Color Enhancement', level: 74 },
  { label: 'VN Video Editor', level: 65 },
]

// ── Icons ─────────────────────────────────────────────────────────
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z"/>
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}

// ── Skill Bar ─────────────────────────────────────────────────────
function SkillBar({ label, level, delay }: { label: string; level: number; delay: number }) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
      { threshold: 0.3 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--muted)' }}>{label}</span>
        <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{level}%</span>
      </div>
      <div style={{ height: '1px', background: 'var(--border)', position: 'relative' }}>
        <div style={{
          height: '1px',
          background: 'var(--fg)',
          width: animated ? `${level}%` : '0%',
          transition: `width 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        }} />
      </div>
    </div>
  )
}

// ── Scroll reveal hook ────────────────────────────────────────────
function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

// ── Work Card ─────────────────────────────────────────────────────
function WorkCard({ work, hovered, onEnter, onLeave }: {
  work: typeof WORKS[0]
  hovered: boolean
  onEnter: () => void
  onLeave: () => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (!videoRef.current) return
    if (hovered) {
      videoRef.current.play().catch(() => {})
    } else {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [hovered])

  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#111',
        cursor: 'pointer',
        flexShrink: 0,
        width: '100%',
        aspectRatio: '4/5',
      }}
    >
      {work.type === 'video' ? (
        <video
          ref={videoRef}
          src={work.src}
          muted
          loop
          playsInline
          preload="metadata"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: hovered ? 'grayscale(0%) brightness(0.6)' : 'grayscale(50%) brightness(0.4)',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'filter 0.5s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          }}
        />
      ) : (
        <img
          src={work.src}
          alt={work.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: hovered ? 'grayscale(0%) brightness(0.6)' : 'grayscale(60%) brightness(0.4)',
            transform: hovered ? 'scale(1.04)' : 'scale(1)',
            transition: 'filter 0.5s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1)',
          }}
        />
      )}

      {/* Play icon for videos */}
      {work.type === 'video' && !hovered && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '44px', height: '44px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 12 14" fill="white">
            <path d="M1 1l10 6-10 6V1z"/>
          </svg>
        </div>
      )}

      {/* Bottom label */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '1.5rem',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.88))',
      }}>
        <p style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--muted)', marginBottom: '0.4rem' }}>
          {work.category} — {work.year}
        </p>
        <p style={{ fontWeight: 500, fontSize: '0.95rem' }}>{work.title}</p>
      </div>

      {/* Hover arrow */}
      <div style={{
        position: 'absolute', top: '1.2rem', right: '1.2rem',
        width: '36px', height: '36px',
        border: '1px solid rgba(255,255,255,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translate(0,0)' : 'translate(8px,-8px)',
        transition: 'opacity 0.3s, transform 0.3s',
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 12L12 2M12 2H5M12 2V9" stroke="white" strokeWidth="1.2"/>
        </svg>
      </div>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState('HOME')
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredWork, setHoveredWork] = useState<number | null>(null)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const heroReveal = useScrollReveal()
  const worksReveal = useScrollReveal()
  const aboutReveal = useScrollReveal()
  const skillsReveal = useScrollReveal()
  const letsworkReveal = useScrollReveal()
  const contactReveal = useScrollReveal()

  useEffect(() => {
    const sections = ['home', 'works', 'about', 'skills', 'letswork', 'contact']
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveSection(e.target.id.toUpperCase())
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    setTimeout(() => { setSending(false); setSent(true); setForm({ name: '', phone: '', email: '', message: '' }) }, 1800)
  }

  const scrollTo = (id: string) => {
    const targetId = NAV_TARGET[id] || id.toLowerCase()
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const prevCard = () => setCarouselIndex(i => (i - 1 + WORKS.length) % WORKS.length)
  const nextCard = () => setCarouselIndex(i => (i + 1) % WORKS.length)

  // Carousel shows 3 cards: prev, current, next (wrapping)
  const carouselItems = [
    WORKS[(carouselIndex - 1 + WORKS.length) % WORKS.length],
    WORKS[carouselIndex],
    WORKS[(carouselIndex + 1) % WORKS.length],
  ]

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--fg)', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── FIXED NAV ────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1.4rem 2.5rem',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(12px)',
        background: 'rgba(8,8,8,0.88)',
      }}>
        <button onClick={() => scrollTo('home')} style={{
          fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: '1.1rem',
          letterSpacing: '0.02em', color: 'var(--fg)', background: 'none', border: 'none', cursor: 'pointer',
        }}>MN</button>

        <div className="hidden md:flex" style={{ gap: '2.5rem', alignItems: 'center' }}>
          {NAV_ITEMS.map(item => (
            <button key={item} onClick={() => scrollTo(item)} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
              color: activeSection === item ? 'var(--fg)' : 'var(--muted)',
              background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s',
              padding: '0.2rem 0', borderBottom: activeSection === item ? '1px solid var(--fg)' : '1px solid transparent',
            }}>{item}</button>
          ))}
        </div>

        <button className="flex md:hidden" onClick={() => setMenuOpen(v => !v)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--fg)', flexDirection: 'column', gap: '5px', padding: '4px' }}
          aria-label="Menu">
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--fg)', transition: 'transform 0.2s', transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }} />
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--fg)', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s' }} />
          <span style={{ display: 'block', width: '22px', height: '1px', background: 'var(--fg)', transition: 'transform 0.2s', transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div style={{
        position: 'fixed', top: '65px', left: 0, right: 0, zIndex: 99,
        background: 'rgba(8,8,8,0.97)', borderBottom: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        transform: menuOpen ? 'translateY(0)' : 'translateY(-110%)',
        transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1)', backdropFilter: 'blur(12px)',
      }}>
        {NAV_ITEMS.map(item => (
          <button key={item} onClick={() => scrollTo(item)} style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
            color: 'var(--muted)', background: 'none', border: 'none',
            borderBottom: '1px solid var(--border)', cursor: 'pointer', padding: '1.2rem 2.5rem', textAlign: 'left',
          }}>{item}</button>
        ))}
      </div>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section id="home" className="snap-section" ref={heroReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem 4rem', position: 'relative', overflow: 'hidden',
      }}>
        {/* Grid texture */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        {/* Left social strip */}
        <div className="hidden md:flex" style={{
          position: 'absolute', left: '1.4rem', top: '50%', transform: 'translateY(-50%)',
          flexDirection: 'column', gap: '1.2rem', alignItems: 'center',
        }}>
          {[
            { label: 'IG', href: '#' },
            { label: 'WA', href: 'https://wa.me/250796150137' },
            { label: 'EM', href: 'mailto:mwnyepah@gmail.com' },
          ].map(s => (
            <a key={s.label} href={s.href} style={{
              fontSize: '0.58rem', letterSpacing: '0.15em', color: 'var(--muted)',
              textDecoration: 'none', writingMode: 'vertical-rl', transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--fg)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >{s.label}</a>
          ))}
          <div style={{ width: '1px', height: '48px', background: 'var(--border)' }} />
        </div>

        {/* Right scroll indicator */}
        <div className="hidden md:flex" style={{
          position: 'absolute', right: '1.4rem', bottom: '3rem',
          flexDirection: 'column', alignItems: 'center', gap: '0.8rem',
        }}>
          <div style={{ width: '1px', height: '48px', background: 'var(--border)' }} />
          <span style={{ fontSize: '0.52rem', letterSpacing: '0.2em', color: 'var(--muted)', writingMode: 'vertical-rl' }}>SCROLL</span>
        </div>

        <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
          <p style={{
            fontSize: '0.68rem', letterSpacing: '0.28em', color: 'var(--muted)', marginBottom: '1rem',
            opacity: heroReveal.visible ? 1 : 0,
            transform: heroReveal.visible ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}>I AM</p>

          {/* Reduced size: was clamp(3.5rem, 14vw, 11rem) → now clamp(2.6rem, 9vw, 7rem) */}
          <h1 style={{
            fontFamily: "'Unbounded', sans-serif", fontWeight: 900,
            fontSize: 'clamp(2.6rem, 9vw, 7rem)',
            lineHeight: 0.92, letterSpacing: '-0.02em', textTransform: 'uppercase', marginBottom: '0.3rem',
            opacity: heroReveal.visible ? 1 : 0,
            transform: heroReveal.visible ? 'none' : 'translateY(40px)',
            transition: 'opacity 1s ease 0.1s, transform 1s ease 0.1s',
          }}>MADISON</h1>

          <h1 style={{
            fontFamily: "'Unbounded', sans-serif", fontWeight: 400,
            fontSize: 'clamp(1.5rem, 5vw, 3.8rem)',
            lineHeight: 1.1, letterSpacing: '-0.01em', textTransform: 'uppercase',
            color: 'var(--muted)', marginBottom: '2rem',
            opacity: heroReveal.visible ? 1 : 0,
            transform: heroReveal.visible ? 'none' : 'translateY(40px)',
            transition: 'opacity 1s ease 0.2s, transform 1s ease 0.2s',
          }}>W. Nyepah</h1>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '1.2rem',
            opacity: heroReveal.visible ? 1 : 0,
            transform: heroReveal.visible ? 'none' : 'translateY(20px)',
            transition: 'opacity 1s ease 0.3s, transform 1s ease 0.3s',
          }}>
            <div style={{ width: '36px', height: '1px', background: 'var(--muted)' }} />
            <span style={{ fontSize: '0.68rem', letterSpacing: '0.24em', color: 'var(--muted)' }}>
              VIDEO EDITOR
            </span>
          </div>

          <div style={{
            display: 'flex', gap: '1rem', marginTop: '3.5rem', flexWrap: 'wrap',
            opacity: heroReveal.visible ? 1 : 0,
            transition: 'opacity 1s ease 0.48s',
          }}>
            <button onClick={() => scrollTo('works')} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
              color: '#080808', background: 'var(--fg)', border: 'none',
              padding: '0.8rem 2rem', cursor: 'pointer', textTransform: 'uppercase', transition: 'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#ddd'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--fg)'}
            >View My Work</button>

            <button onClick={() => scrollTo('letswork')} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
              color: 'var(--muted)', background: 'none', border: '1px solid var(--border)',
              padding: '0.8rem 2rem', cursor: 'pointer', textTransform: 'uppercase', transition: 'border-color 0.2s, color 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--fg)'; e.currentTarget.style.color = 'var(--fg)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)' }}
            >Get In Touch</button>
          </div>
        </div>
      </section>

      {/* ── WORKS ────────────────────────────────────────── */}
      <section id="works" className="snap-section" ref={worksReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          {/* Section header */}
          <div style={{
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            marginBottom: '4rem', flexWrap: 'wrap', gap: '1.5rem',
            opacity: worksReveal.visible ? 1 : 0,
            transform: worksReveal.visible ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.9s ease, transform 0.9s ease',
          }}>
            <div>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--muted)', marginBottom: '0.7rem' }}>
                02 — SELECTED WORKS
              </p>
              <h2 style={{
                fontFamily: "'Unbounded', sans-serif", fontWeight: 700,
                fontSize: 'clamp(1.8rem, 5vw, 4rem)', lineHeight: 1, letterSpacing: '-0.02em',
              }}>MY PORTFOLIO</h2>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--muted)', maxWidth: '300px', lineHeight: 1.7 }}>
              Video projects created with CapCut and VN Video Editor — church media, event coverage, and social storytelling.
            </p>
          </div>

          {/* ── DESKTOP grid ── */}
          <div className="hidden md:grid" style={{
            gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2rem',
          }}>
            {WORKS.map((work, i) => (
              <div key={work.id} style={{
                opacity: worksReveal.visible ? 1 : 0,
                transform: worksReveal.visible ? 'none' : 'translateY(50px)',
                transition: `opacity 0.9s ease ${i * 70}ms, transform 0.9s ease ${i * 70}ms`,
              }}>
                <WorkCard
                  work={work}
                  hovered={hoveredWork === work.id}
                  onEnter={() => setHoveredWork(work.id)}
                  onLeave={() => setHoveredWork(null)}
                />
              </div>
            ))}
          </div>

          {/* ── MOBILE carousel — 3 cards side-by-side ── */}
          <div className="md:hidden">
            <div style={{ position: 'relative' }}>
              {/* 3-card strip */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.5fr 1fr',
                gap: '0.5rem',
                alignItems: 'center',
              }}>
                {carouselItems.map((work, pos) => (
                  <div
                    key={`${work.id}-${pos}`}
                    onClick={() => {
                      if (pos === 0) prevCard()
                      if (pos === 2) nextCard()
                    }}
                    style={{
                      opacity: pos === 1 ? 1 : 0.42,
                      transform: pos === 1 ? 'scale(1)' : 'scale(0.92)',
                      transition: 'opacity 0.35s ease, transform 0.35s ease',
                      cursor: pos !== 1 ? 'pointer' : 'default',
                      aspectRatio: pos === 1 ? '3/4' : '3/5',
                    }}
                  >
                    <WorkCard
                      work={work}
                      hovered={pos === 1 && hoveredWork === work.id}
                      onEnter={() => pos === 1 && setHoveredWork(work.id)}
                      onLeave={() => setHoveredWork(null)}
                    />
                  </div>
                ))}
              </div>

              {/* Carousel controls */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '1.5rem', marginTop: '1.8rem',
              }}>
                <button onClick={prevCard} style={{
                  background: 'none', border: '1px solid var(--border)',
                  width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--fg)',
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                </button>

                {/* Dots */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  {WORKS.map((_, i) => (
                    <button key={i} onClick={() => setCarouselIndex(i)} style={{
                      background: 'none', border: 'none', cursor: 'pointer', padding: '2px',
                    }}>
                      <div style={{
                        width: i === carouselIndex ? '18px' : '5px',
                        height: '2px',
                        background: i === carouselIndex ? 'var(--fg)' : 'var(--border)',
                        transition: 'width 0.3s ease, background 0.3s ease',
                      }} />
                    </button>
                  ))}
                </div>

                <button onClick={nextCard} style={{
                  background: 'none', border: '1px solid var(--border)',
                  width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', color: 'var(--fg)',
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M5 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────── */}
      <section id="about" className="snap-section" ref={aboutReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%' }}>
          <div>
            {/* Bio */}
            <div style={{
              opacity: aboutReveal.visible ? 1 : 0,
              transform: aboutReveal.visible ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
            }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--muted)', marginBottom: '0.7rem' }}>
                03 — ABOUT ME
              </p>
              <h2 style={{
                fontFamily: "'Unbounded', sans-serif", fontWeight: 700,
                fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '2rem',
              }}>CREATIVE &amp;<br />DETAIL-<br />ORIENTED</h2>

              <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.2rem' }}>
                I am a creative and detail-oriented Video Editor with practical experience producing engaging short-form content using <strong style={{ color: 'var(--fg)' }}>CapCut</strong> and foundational skills in <strong style={{ color: 'var(--fg)' }}>VN Video Editor</strong>.
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.85, marginBottom: '1.2rem' }}>
                As a volunteer videographer and editor for my church&apos;s media team, I have developed a strong eye for visual storytelling — transforming raw footage into compelling videos that communicate clear messages and connect with audiences.
              </p>
              <p style={{ fontSize: '0.92rem', color: 'var(--muted)', lineHeight: 1.85 }}>
                My experience includes organizing footage, editing video sequences, adding music and sound effects, creating clean captions, applying transitions, and enhancing content for social media and digital platforms.
              </p>

              {/* Stats — always side by side, horizontal */}
              <div style={{
                display: 'flex', flexWrap: 'nowrap', gap: 'clamp(0.9rem, 4vw, 2.5rem)',
                marginTop: '3rem', justifyContent: 'space-between',
              }}>
                {[
                  { n: '15+', label: 'Projects Edited' },
                  { n: '30+', label: 'Shots Captured' },
                  { n: '2+', label: 'Years Experience' },
                ].map(s => (
                  <div key={s.label} style={{ flex: '1 1 0', minWidth: 0 }}>
                    <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: 'clamp(1.3rem, 5vw, 1.9rem)', lineHeight: 1 }}>
                      {s.n}
                    </div>
                    <div style={{ fontSize: 'clamp(0.55rem, 2vw, 0.68rem)', letterSpacing: '0.1em', color: 'var(--muted)', marginTop: '0.4rem' }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────── */}
      <section id="skills" className="snap-section" ref={skillsReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%' }}>
          <div style={{
            opacity: skillsReveal.visible ? 1 : 0,
            transform: skillsReveal.visible ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.9s ease, transform 0.9s ease',
          }}>
            <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--muted)', marginBottom: '0.7rem' }}>
              04 — SKILLS
            </p>
            <h2 style={{
              fontFamily: "'Unbounded', sans-serif", fontWeight: 700,
              fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '2.5rem',
            }}>WHAT I BRING</h2>

            {SKILLS.map((s, i) => (
              <SkillBar key={s.label} label={s.label} level={s.level} delay={i * 110} />
            ))}

            {/* Core competencies */}
            <div style={{ marginTop: '2.5rem' }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--muted)', marginBottom: '1rem' }}>
                COMPETENCIES
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {[
                  'Motion Transitions', 'Captioning', 'Text Animation',
                  'Social Media', 'Footage Organization', 'Audio Sync',
                ].map(t => (
                  <span key={t} style={{
                    fontSize: '0.68rem', letterSpacing: '0.08em',
                    color: 'var(--muted)', border: '1px solid var(--border)', padding: '0.3rem 0.8rem',
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LET'S WORK / CONTACT INFO ───────────────────────── */}
      <section id="letswork" className="snap-section" ref={letsworkReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%' }}>
          <div>
            {/* Contact info */}
            <div style={{
              opacity: letsworkReveal.visible ? 1 : 0,
              transform: letsworkReveal.visible ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.9s ease, transform 0.9s ease',
            }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--muted)', marginBottom: '0.7rem' }}>
                05 — LET&apos;S WORK
              </p>
              <h2 style={{
                fontFamily: "'Unbounded', sans-serif", fontWeight: 700,
                fontSize: 'clamp(1.6rem, 4vw, 3.2rem)', lineHeight: 1.08, letterSpacing: '-0.02em', marginBottom: '1.4rem',
              }}>LET&apos;S WORK<br />TOGETHER</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '3rem', maxWidth: '320px' }}>
                Available for video editing projects, church media work, event coverage, and creative collaborations.
              </p>

              {/* Contact items with icons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
                {[
                  {
                    icon: <PhoneIcon />,
                    label: 'PHONE',
                    value: '+250 796 150 137',
                    href: 'tel:+250796150137',
                  },
                  {
                    icon: <WhatsAppIcon />,
                    label: 'WHATSAPP',
                    value: '+231 77 620 6764',
                    href: 'https://wa.me/231776206764',
                  },
                  {
                    icon: <EmailIcon />,
                    label: 'EMAIL',
                    value: 'mwnyepah@gmail.com',
                    href: 'mailto:mwnyepah@gmail.com',
                  },
                ].map(c => (
                  <a
                    key={c.label}
                    href={c.href}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1rem',
                      textDecoration: 'none', color: 'var(--fg)',
                      padding: '1rem 1.2rem',
                      border: '1px solid var(--border)',
                      transition: 'border-color 0.2s, background 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    <span style={{ color: 'var(--muted)', flexShrink: 0 }}>{c.icon}</span>
                    <div>
                      <div style={{ fontSize: '0.56rem', letterSpacing: '0.22em', color: 'var(--muted)', marginBottom: '0.2rem' }}>
                        {c.label}
                      </div>
                      <div style={{ fontSize: '0.9rem' }}>{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM + FOOTER ───────────────────────────── */}
      <section id="contactform" className="snap-section" ref={contactReveal.ref as React.RefObject<HTMLElement>} style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '7rem 2.5rem 2rem', borderTop: '1px solid var(--border)', boxSizing: 'border-box',
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%', flex: 1 }}>
            {/* Form */}
            <div style={{
              opacity: contactReveal.visible ? 1 : 0,
              transform: contactReveal.visible ? 'none' : 'translateY(30px)',
              transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
            }}>
              <p style={{ fontSize: '0.65rem', letterSpacing: '0.24em', color: 'var(--muted)', marginBottom: '1.8rem' }}>
                CONTACT FORM
              </p>

              {sent ? (
                <div style={{ border: '1px solid var(--border)', padding: '3rem 2rem', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.8rem' }}>
                    MESSAGE SENT
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>Thank you! I&apos;ll get back to you shortly.</p>
                  <button onClick={() => setSent(false)} style={{
                    marginTop: '2rem', fontSize: '0.68rem', letterSpacing: '0.15em',
                    color: 'var(--muted)', background: 'none', border: '1px solid var(--border)',
                    padding: '0.7rem 1.5rem', cursor: 'pointer',
                  }}>SEND ANOTHER</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
                  {[
                    { name: 'name', placeholder: 'Your name', type: 'text', required: true },
                    { name: 'phone', placeholder: 'Your phone', type: 'tel', required: false },
                    { name: 'email', placeholder: 'Your email', type: 'email', required: true },
                  ].map(f => (
                    <input
                      key={f.name}
                      type={f.type}
                      name={f.name}
                      placeholder={f.placeholder}
                      required={f.required}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleFormChange}
                      style={{
                        background: 'none', border: 'none', borderBottom: '1px solid var(--border)',
                        padding: '1rem 0', color: 'var(--fg)', fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.9rem', outline: 'none', marginBottom: '0.3rem', transition: 'border-color 0.2s',
                      }}
                      onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.35)'}
                      onBlur={e => e.target.style.borderColor = 'var(--border)'}
                    />
                  ))}
                  <textarea
                    name="message" placeholder="Message" required rows={5}
                    value={form.message} onChange={handleFormChange}
                    style={{
                      background: 'none', border: 'none', borderBottom: '1px solid var(--border)',
                      padding: '1rem 0', color: 'var(--fg)', fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.9rem', outline: 'none', resize: 'none', marginBottom: '2rem', marginTop: '0.3rem',
                      transition: 'border-color 0.2s',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.35)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                  />
                  <button type="submit" disabled={sending} style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.68rem', letterSpacing: '0.18em',
                    color: sending ? 'var(--muted)' : '#080808',
                    background: sending ? 'transparent' : 'var(--fg)',
                    border: sending ? '1px solid var(--border)' : 'none',
                    padding: '0.9rem 2rem', cursor: sending ? 'not-allowed' : 'pointer',
                    textTransform: 'uppercase', transition: 'all 0.3s', alignSelf: 'flex-start',
                  }}>
                    {sending ? 'SENDING...' : 'SEND MESSAGE'}
                  </button>
                </form>
              )}
            </div>
        </div>

        {/* ── FOOTER ───────────────────────────────────────── */}
        <footer style={{
          borderTop: '1px solid var(--border)', padding: '1.8rem 0 0', marginTop: '3.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem',
        }}>
        <span style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, fontSize: '0.9rem' }}>MN</span>
        <span style={{ fontSize: '0.68rem', color: 'var(--muted)', letterSpacing: '0.07em' }}>
          © 2024 Madison W. Nyepah — Video Editor
        </span>
        <div style={{ display: 'flex', gap: '1.4rem' }}>
          {[
            { label: 'INSTAGRAM', href: '#' },
            { label: 'WHATSAPP', href: 'https://wa.me/231776206764' },
            { label: 'EMAIL', href: 'mailto:mwnyepah@gmail.com' },
          ].map(s => (
            <a key={s.label} href={s.href} style={{
              fontSize: '0.6rem', letterSpacing: '0.12em', color: 'var(--muted)',
              textDecoration: 'none', transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
              >{s.label}</a>
            ))}
          </div>
        </footer>
      </section>
    </div>
  )
}
