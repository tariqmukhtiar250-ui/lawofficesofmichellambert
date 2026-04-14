import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: LawFirmHome,
})

// ── SVG Icons ──────────────────────────────────────────────────────────────
function IconBalance() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 4v24M8 28h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M16 4l-8 10h16L16 4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M4 14l4 8H4l-2-4 2-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M28 14l-4 8h8l-2-4 2-4h-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3L4 8v8c0 7 5.4 13.5 12 15 6.6-1.5 12-8 12-15V8L16 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M11 16l3.5 3.5L21 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconCar() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 18h20M8 22h2m12 0h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M5 18l3-7h16l3 7H5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <rect x="3" y="18" width="26" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="9" cy="23" r="2" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="23" cy="23" r="2" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  )
}

function IconFist() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="10" y="6" width="5" height="9" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="15" y="7" width="5" height="8" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="20" y="9" width="4" height="7" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10 13H8a2 2 0 00-2 2v1a2 2 0 002 2h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M7 18c0 4 2.5 7 7 8h4c4.5-1 7-4 7-8v-3H7v3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}

function IconPhone() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 2 .7 3a2 2 0 01-.4 2L8 9.9a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c1 .3 2 .6 3 .7a2 2 0 011.7 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

// ── Component: Nav ─────────────────────────────────────────────────────────
function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.5rem 2.5rem',
        background: 'linear-gradient(to bottom, rgba(15,14,12,0.95) 0%, rgba(15,14,12,0) 100%)',
      }}
    >
      {/* Logo */}
      <a href="/" style={{ textDecoration: 'none' }}>
        <div className="font-display" style={{ color: 'var(--cream)', lineHeight: 1 }}>
          <div style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.2rem' }}>
            Law Offices of
          </div>
          <div style={{ fontSize: '1.3rem', fontWeight: 600, letterSpacing: '0.04em' }}>
            Michael Lambert
          </div>
        </div>
      </a>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="hidden md:flex">
        <a href="#practice" className="nav-link">Practice Areas</a>
        <a href="#attorney" className="nav-link">Attorney</a>
        <a href="#contact" className="nav-link">Contact</a>
        <a href="#contact" className="btn-gold" style={{ fontSize: '0.75rem', padding: '0.65rem 1.5rem' }}>
          Free Consultation
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--cream)', padding: '0.25rem' }}
        className="md:hidden"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          )}
        </svg>
      </button>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--ink-mid)',
          borderBottom: '1px solid var(--rule)',
          padding: '1.5rem 2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}>
          <a href="#practice" className="nav-link" onClick={() => setOpen(false)}>Practice Areas</a>
          <a href="#attorney" className="nav-link" onClick={() => setOpen(false)}>Attorney</a>
          <a href="#contact" className="nav-link" onClick={() => setOpen(false)}>Contact</a>
          <a href="#contact" className="btn-gold" style={{ textAlign: 'center', fontSize: '0.75rem' }} onClick={() => setOpen(false)}>
            Free Consultation
          </a>
        </div>
      )}
    </nav>
  )
}

// ── Component: Hero ────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        background: 'var(--ink)',
      }}
    >
      {/* Background: abstract scales of justice geometry */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {/* Large decorative circle */}
        <div style={{
          position: 'absolute',
          right: '-8%',
          top: '10%',
          width: '55vw',
          height: '55vw',
          maxWidth: 800,
          maxHeight: 800,
          borderRadius: '50%',
          border: '1px solid rgba(184,144,42,0.12)',
        }}/>
        <div style={{
          position: 'absolute',
          right: '2%',
          top: '18%',
          width: '40vw',
          height: '40vw',
          maxWidth: 600,
          maxHeight: 600,
          borderRadius: '50%',
          border: '1px solid rgba(184,144,42,0.08)',
        }}/>
        {/* Gold vertical accent */}
        <div style={{
          position: 'absolute',
          left: '58%',
          top: 0,
          bottom: 0,
          width: '1px',
          background: 'linear-gradient(to bottom, transparent 0%, rgba(184,144,42,0.3) 35%, rgba(184,144,42,0.15) 65%, transparent 100%)',
        }}/>
        {/* Ambient glow */}
        <div style={{
          position: 'absolute',
          right: '15%',
          top: '25%',
          width: '35vw',
          height: '35vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(184,144,42,0.06) 0%, transparent 70%)',
        }}/>
        {/* Texture horizontal line grid */}
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${15 + i * 14}%`,
            height: '1px',
            background: 'rgba(184,144,42,0.04)',
          }}/>
        ))}
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', padding: '8rem 2.5rem 5rem', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ maxWidth: 680 }}>
          {/* Eyebrow */}
          <div
            className="animate-fade-up delay-1"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1.75rem',
            }}
          >
            <div style={{ width: '2rem', height: '1px', background: 'var(--gold)' }}/>
            <span style={{
              fontSize: '0.7rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              fontFamily: 'DM Sans, sans-serif',
            }}>
              Criminal Defense · Since 1997
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display animate-fade-up delay-2"
            style={{
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              fontWeight: 300,
              lineHeight: 1.05,
              margin: '0 0 1rem',
              color: 'var(--cream)',
              letterSpacing: '-0.01em',
            }}
          >
            When the Stakes
            <br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold-pale)' }}>
              Are Highest
            </em>
            <span style={{ color: 'var(--cream)' }}>,</span>
            <br />
            You Deserve the
            <br />
            Best Defense.
          </h1>

          {/* Subhead */}
          <p
            className="animate-fade-up delay-3"
            style={{
              fontSize: '1rem',
              lineHeight: 1.75,
              color: 'var(--text-muted)',
              margin: '1.5rem 0 2.5rem',
              maxWidth: 480,
            }}
          >
            The Law Offices of Michael Lambert provides aggressive, experienced
            criminal defense representation. Drug charges, traffic offenses,
            violent crimes — your freedom is not negotiable.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up delay-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#contact" className="btn-gold">Schedule a Free Consultation</a>
            <a href="#practice" className="btn-outline">Our Practice Areas</a>
          </div>

          {/* Trust badges */}
          <div
            className="animate-fade-up delay-5"
            style={{
              display: 'flex',
              gap: '2.5rem',
              marginTop: '4rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--rule)',
              flexWrap: 'wrap',
            }}
          >
            {[
              { number: '27+', label: 'Years of Practice' },
              { number: '1,400+', label: 'Cases Handled' },
              { number: '24/7', label: 'Emergency Line' },
            ].map(({ number, label }) => (
              <div key={label}>
                <div className="font-display" style={{ fontSize: '1.9rem', fontWeight: 500, color: 'var(--gold-light)', lineHeight: 1 }}>
                  {number}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.08em', marginTop: '0.35rem', textTransform: 'uppercase' }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        bottom: '2rem',
        right: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        opacity: 0.4,
      }}>
        <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', writingMode: 'vertical-lr', color: 'var(--cream)' }}>
          Scroll
        </div>
        <div style={{ width: '1px', height: '3rem', background: 'linear-gradient(to bottom, var(--gold), transparent)' }}/>
      </div>
    </section>
  )
}

// ── Component: Practice Areas ──────────────────────────────────────────────
const practiceAreas = [
  {
    icon: <IconShield />,
    title: 'Drug Offenses',
    charge: 'Possession · Distribution · Trafficking',
    description:
      'From simple possession to federal trafficking charges, the penalties for drug offenses can be severe and life-altering. Attorney Lambert challenges evidence, suppresses unlawful searches, and negotiates to minimize — or eliminate — the charges you face.',
    points: [
      'Illegal search & seizure challenges',
      'Controlled substance classification disputes',
      'First-offense diversion programs',
      'Federal drug conspiracy defense',
    ],
  },
  {
    icon: <IconCar />,
    title: 'Traffic Offenses',
    charge: 'DUI · Reckless Driving · License Suspension',
    description:
      'A traffic conviction isn\'t just a fine — it can cost you your license, your livelihood, and your record. From DUI defense to reckless driving charges, the firm fights to protect your driving privileges and keep your record clean.',
    points: [
      'DUI/DWI field sobriety & breathalyzer challenges',
      'Reckless and aggressive driving defense',
      'License reinstatement proceedings',
      'CDL holder and commercial driver defense',
    ],
  },
  {
    icon: <IconFist />,
    title: 'Violent Crimes',
    charge: 'Assault · Robbery · Homicide Defense',
    description:
      'Violent crime accusations demand an attorney who will investigate every fact, challenge every witness, and fight relentlessly at every stage. Attorney Lambert has the courtroom experience to defend the most serious charges with precision and resolve.',
    points: [
      'Assault, battery & aggravated assault',
      'Armed robbery & home invasion',
      'Manslaughter & homicide defense',
      'Self-defense and stand-your-ground claims',
    ],
  },
]

function PracticeAreas() {
  return (
    <section id="practice" style={{ padding: '7rem 2.5rem', background: 'var(--ink)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'end', marginBottom: '4rem', gap: '2rem' }}>
          <div>
            <span className="gold-rule" />
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
                fontWeight: 300,
                lineHeight: 1.1,
                margin: 0,
                color: 'var(--cream)',
              }}
            >
              Practice <em style={{ fontStyle: 'italic' }}>Areas</em>
            </h2>
          </div>
          <div style={{ display: 'none' }} className="hidden md:block">
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: 320, textAlign: 'right', lineHeight: 1.7 }}>
              Every case is handled with full attention, from arraignment through verdict.
            </p>
          </div>
        </div>

        {/* Cards — asymmetric grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '1.5px',
          background: 'var(--rule)',
        }}>
          {practiceAreas.map((area, i) => (
            <div key={area.title} className="practice-card" style={{ background: i === 1 ? 'var(--ink-soft)' : 'var(--ink-mid)' }}>
              {/* Icon */}
              <div style={{ color: 'var(--gold)', marginBottom: '1.5rem' }}>
                {area.icon}
              </div>
              {/* Charge label */}
              <div style={{
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '0.65rem',
              }}>
                {area.charge}
              </div>
              {/* Title */}
              <h3 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 500, margin: '0 0 1rem', color: 'var(--cream)' }}>
                {area.title}
              </h3>
              {/* Description */}
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.8, margin: '0 0 1.5rem' }}>
                {area.description}
              </p>
              {/* Bullet points */}
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {area.points.map(pt => (
                  <li key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.82rem', color: 'var(--cream-dim)' }}>
                    <span style={{ color: 'var(--gold)', marginTop: '0.25rem', flexShrink: 0 }}>—</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA band */}
        <div style={{
          marginTop: '3rem',
          padding: '2rem 2.5rem',
          border: '1px solid var(--rule)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          background: 'rgba(184,144,42,0.04)',
        }}>
          <div>
            <div className="font-display" style={{ fontSize: '1.3rem', fontWeight: 500, color: 'var(--cream)' }}>
              Charged with a crime? Time is critical.
            </div>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              The earlier defense begins, the stronger your case. Call now for an immediate, confidential consultation.
            </p>
          </div>
          <a href="#contact" className="btn-gold">Get Immediate Help</a>
        </div>
      </div>
    </section>
  )
}

// ── Component: Attorney Profile ────────────────────────────────────────────
function AttorneyProfile() {
  return (
    <section id="attorney" style={{ padding: '7rem 2.5rem', background: 'var(--ink-mid)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
          gap: '5rem',
          alignItems: 'start',
        }}>
          {/* Left: portrait placeholder + credentials */}
          <div>
            {/* Portrait frame */}
            <div style={{ position: 'relative', marginBottom: '2rem' }}>
              <div style={{
                width: '100%',
                maxWidth: 420,
                aspectRatio: '3/4',
                background: 'var(--ink-soft)',
                border: '1px solid var(--rule)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Abstract portrait SVG */}
                <svg width="220" height="260" viewBox="0 0 220 260" fill="none" aria-hidden="true" style={{ opacity: 0.15 }}>
                  <circle cx="110" cy="90" r="55" stroke="#b8902a" strokeWidth="1"/>
                  <path d="M30 260c0-44.2 35.8-80 80-80s80 35.8 80 80" stroke="#b8902a" strokeWidth="1"/>
                  <circle cx="110" cy="90" r="35" stroke="#b8902a" strokeWidth="0.5"/>
                </svg>
                {/* Gold corner accent */}
                <div aria-hidden="true" style={{
                  position: 'absolute',
                  bottom: '-1px',
                  left: '-1px',
                  right: '-1px',
                  height: '3px',
                  background: 'linear-gradient(90deg, var(--gold), transparent)',
                }}/>
              </div>
              {/* Floating credential badge */}
              <div style={{
                position: 'absolute',
                bottom: '-1.5rem',
                right: '0',
                background: 'var(--gold)',
                color: 'var(--ink)',
                padding: '0.85rem 1.25rem',
                maxWidth: '180px',
              }}>
                <div style={{ fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Board Certified</div>
                <div className="font-serif" style={{ fontSize: '0.82rem', fontWeight: 700, lineHeight: 1.3 }}>Criminal Trial Law</div>
              </div>
            </div>

            {/* Bar admissions */}
            <div style={{ marginTop: '3.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--rule)' }}>
              <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
                Bar Admissions
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {[
                  'State Bar — General Jurisdiction',
                  'U.S. District Court — Federal Practice',
                  'U.S. Court of Appeals',
                  'State Supreme Court',
                ].map(bar => (
                  <div key={bar} style={{ fontSize: '0.85rem', color: 'var(--cream-dim)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ width: '1rem', height: '1px', background: 'var(--gold)', flexShrink: 0, display: 'block' }}/>
                    {bar}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: bio */}
          <div>
            <span className="gold-rule" />
            <div style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.5rem' }}>
              Lead Attorney
            </div>
            <h2 className="font-display" style={{
              fontSize: 'clamp(2.4rem, 4vw, 3.75rem)',
              fontWeight: 300,
              margin: '0 0 0.25rem',
              lineHeight: 1.05,
              color: 'var(--cream)',
            }}>
              Michael
            </h2>
            <h2 className="font-display" style={{
              fontSize: 'clamp(2.4rem, 4vw, 3.75rem)',
              fontWeight: 300,
              margin: '0 0 2rem',
              lineHeight: 1.05,
              color: 'var(--gold-pale)',
              fontStyle: 'italic',
            }}>
              Lambert
            </h2>

            <p style={{ fontSize: '1rem', color: 'var(--cream-dim)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
              Michael Lambert has spent more than 27 years defending individuals against the full weight of the criminal justice system. A former public defender and adjunct professor of criminal procedure, he brings both courtroom instinct and meticulous legal preparation to every case he accepts.
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--cream-dim)', lineHeight: 1.85, marginBottom: '1.5rem' }}>
              Attorney Lambert understands that an accusation is not a conviction. His approach begins with a thorough investigation — challenging police procedures, scrutinizing forensic evidence, and holding the prosecution to its burden of proof at every turn.
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--cream-dim)', lineHeight: 1.85, marginBottom: '2.5rem' }}>
              Whether negotiating a favorable plea, filing motions to suppress unlawfully obtained evidence, or taking a case to trial, Attorney Lambert's singular focus is on preserving your freedom and protecting your future.
            </p>

            {/* Accolades */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: 'var(--rule)', marginBottom: '2.5rem' }}>
              {[
                { label: 'Education', value: 'J.D., State University School of Law' },
                { label: 'Former Role', value: 'Assistant Public Defender, 1997–2004' },
                { label: 'Recognition', value: 'Top 100 Criminal Defense Attorneys' },
                { label: 'Teaching', value: 'Adjunct Professor, Criminal Procedure' },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: 'var(--ink-mid)', padding: '1.25rem 1rem' }}>
                  <div style={{ fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.4rem' }}>{label}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--cream-dim)', lineHeight: 1.4 }}>{value}</div>
                </div>
              ))}
            </div>

            <blockquote className="font-display" style={{
              margin: 0,
              padding: '1.5rem',
              borderLeft: '3px solid var(--gold)',
              background: 'rgba(184,144,42,0.05)',
              fontSize: '1.3rem',
              fontWeight: 400,
              fontStyle: 'italic',
              color: 'var(--cream)',
              lineHeight: 1.5,
            }}>
              "The prosecution has an entire apparatus behind them. My clients deserve someone willing to fight just as hard on their behalf — every single time."
              <footer style={{ marginTop: '0.75rem', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)', fontStyle: 'normal' }}>
                — Michael Lambert, Esq.
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Component: Why Choose Us ───────────────────────────────────────────────
function WhyUs() {
  const pillars = [
    {
      number: '01',
      title: 'Aggressive Representation',
      body: 'Attorney Lambert does not accept weak outcomes. Every case receives a thorough defense strategy built to win — at trial if necessary.',
    },
    {
      number: '02',
      title: 'Absolute Confidentiality',
      body: 'Everything you share stays protected by attorney-client privilege. You can speak freely and honestly without fear of disclosure.',
    },
    {
      number: '03',
      title: 'Transparent Communication',
      body: 'You will always know where your case stands. No unanswered calls. No vague answers. Direct updates from your attorney, not assistants.',
    },
    {
      number: '04',
      title: 'Local Court Experience',
      body: 'Decades of practice in local courts means familiarity with judges, prosecutors, and procedures that translates to real strategic advantage.',
    },
  ]

  return (
    <section style={{ padding: '7rem 2.5rem', background: 'var(--ink)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '4rem', maxWidth: 560 }}>
          <span className="gold-rule" />
          <h2 className="font-display" style={{
            fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
            fontWeight: 300,
            margin: 0,
            color: 'var(--cream)',
            lineHeight: 1.15,
          }}>
            Why Clients Choose
            <br /><em style={{ fontStyle: 'italic', color: 'var(--gold-pale)' }}>Lambert Defense</em>
          </h2>
        </div>

        {/* Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0' }}>
          {pillars.map((p, i) => (
            <div key={p.number} style={{
              padding: '2.5rem 2rem',
              borderTop: '1px solid var(--rule)',
              borderRight: i < pillars.length - 1 ? '1px solid var(--rule)' : 'none',
              position: 'relative',
            }}>
              <div className="font-display" style={{ fontSize: '4rem', fontWeight: 300, color: 'rgba(184,144,42,0.12)', lineHeight: 1, position: 'absolute', top: '1.5rem', right: '1.5rem' }}>
                {p.number}
              </div>
              <h3 className="font-serif" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--cream)', margin: '0 0 1rem', paddingRight: '4rem', lineHeight: 1.4 }}>
                {p.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.8, margin: 0 }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>

        {/* Phone CTA strip */}
        <div style={{
          marginTop: '4rem',
          background: 'var(--gold)',
          padding: '2rem 2.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <div className="font-display" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)', fontWeight: 500, color: 'var(--ink)' }}>
            Available 24 hours a day, 7 days a week.
          </div>
          <a
            href="tel:+15550190197"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              color: 'var(--ink)',
              textDecoration: 'none',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 500,
              fontSize: '1.1rem',
              letterSpacing: '0.05em',
            }}
          >
            <IconPhone />
            (555) 019-0197
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Component: Contact / Consultation Form ─────────────────────────────────
function ConsultationForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    matter: '',
    details: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate submission — in production connect to API/Netlify Forms
    setTimeout(() => setStatus('sent'), 1200)
  }

  return (
    <section id="contact" style={{ padding: '7rem 2.5rem', background: 'var(--ink-mid)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: '5rem',
          alignItems: 'start',
        }}>
          {/* Left: copy */}
          <div>
            <span className="gold-rule" />
            <h2 className="font-display" style={{
              fontSize: 'clamp(2.4rem, 4vw, 3.5rem)',
              fontWeight: 300,
              margin: '0 0 1.5rem',
              color: 'var(--cream)',
              lineHeight: 1.1,
            }}>
              Request a
              <br />
              <em style={{ fontStyle: 'italic', color: 'var(--gold-pale)' }}>Free</em> Consultation
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
              The initial consultation is confidential and carries no obligation. Share what you're facing and Attorney Lambert will provide an honest assessment of your situation and your options.
            </p>

            {/* Contact details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { label: 'Phone', value: '(555) 019-0197', note: 'Available 24/7 for emergencies' },
                { label: 'Office', value: '412 Courthouse Square, Suite 700', note: 'By appointment' },
                { label: 'Email', value: 'michael@lambertdefense.com', note: 'Responses within 2 hours' },
              ].map(({ label, value, note }) => (
                <div key={label} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '1.5rem', height: '1px', background: 'var(--gold)', marginTop: '0.75rem', flexShrink: 0 }}/>
                  <div>
                    <div style={{ fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.25rem' }}>{label}</div>
                    <div style={{ fontSize: '0.95rem', color: 'var(--cream)', marginBottom: '0.15rem' }}>{value}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{note}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <p style={{ marginTop: '3rem', fontSize: '0.72rem', color: 'rgba(154,144,128,0.6)', lineHeight: 1.7, borderTop: '1px solid var(--rule)', paddingTop: '1.5rem' }}>
              <strong style={{ color: 'var(--text-muted)' }}>Attorney-Client Privilege Notice:</strong> This website does not create an attorney-client relationship. Information submitted is treated as confidential but does not constitute legal advice until a formal engagement agreement is signed.
            </p>
          </div>

          {/* Right: form */}
          <div style={{ background: 'var(--ink-soft)', border: '1px solid var(--rule)', padding: '2.5rem' }}>
            {status === 'sent' ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{ color: 'var(--gold)', marginBottom: '1.5rem' }}>
                  <IconBalance />
                </div>
                <h3 className="font-display" style={{ fontSize: '2rem', fontWeight: 300, color: 'var(--cream)', margin: '0 0 0.75rem' }}>
                  Message Received
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
                  Attorney Lambert or a member of his team will contact you within 2 hours. For urgent matters, please call directly at (555) 019-0197.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '2rem' }}>
                  Confidential Consultation Request
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1.5rem' }}>
                  <div style={{ marginBottom: '1.75rem', gridColumn: '1 / -1' }}>
                    <label style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="form-field"
                    />
                  </div>

                  <div style={{ marginBottom: '1.75rem' }}>
                    <label style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                      Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className="form-field"
                    />
                  </div>

                  <div style={{ marginBottom: '1.75rem' }}>
                    <label style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      className="form-field"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1.75rem' }}>
                  <label style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                    Type of Matter *
                  </label>
                  <select
                    required
                    name="matter"
                    value={form.matter}
                    onChange={handleChange}
                    className="form-field"
                  >
                    <option value="" disabled>Select charge type...</option>
                    <option value="drug">Drug Offense</option>
                    <option value="traffic">Traffic / DUI</option>
                    <option value="violent">Violent Crime</option>
                    <option value="other">Other Criminal Matter</option>
                  </select>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                    Brief Description
                  </label>
                  <textarea
                    name="details"
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Describe your situation briefly. All information is strictly confidential."
                    rows={4}
                    className="form-field"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-gold"
                  style={{ width: '100%', border: 'none', fontSize: '0.8rem', cursor: status === 'sending' ? 'wait' : 'pointer' }}
                >
                  {status === 'sending' ? 'Sending...' : 'Request Consultation — No Obligation'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Component: Footer ──────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: 'var(--ink)', borderTop: '1px solid var(--rule)', padding: '3rem 2.5rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <div className="font-display" style={{ color: 'var(--cream)', lineHeight: 1 }}>
          <div style={{ fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.25rem' }}>
            Law Offices of
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 600 }}>Michael Lambert</div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.35rem', letterSpacing: '0.05em' }}>
            Criminal Defense Attorney
          </div>
        </div>

        {/* Nav */}
        <nav style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <a href="#practice" className="nav-link">Practice Areas</a>
          <a href="#attorney" className="nav-link">Attorney Profile</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        {/* Legal */}
        <p style={{ fontSize: '0.7rem', color: 'rgba(154,144,128,0.5)', margin: 0, maxWidth: 360, lineHeight: 1.6 }}>
          &copy; {new Date().getFullYear()} Law Offices of Michael Lambert. All rights reserved.
          Attorney advertising. Prior results do not guarantee similar outcomes.
        </p>
      </div>
    </footer>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────
function LawFirmHome() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PracticeAreas />
        <AttorneyProfile />
        <WhyUs />
        <ConsultationForm />
      </main>
      <Footer />
    </>
  )
}
