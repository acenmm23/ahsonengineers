import { useEffect, useRef, useState } from 'react'
import { links, media, portrait, projects, recognition } from './content.jsx'
import { Header, Contact, Photo, Arrow, AppStoreBadge } from './components.jsx'
import Exploded from './Exploded.jsx'

// The name is set twice: the real <h1>, and an aria-hidden light copy masked to the
// portrait's silhouette so "Momin" turns light exactly where it crosses it.
function NameLines() {
  return (
    <>
      <span className="l1">Ahson</span>{' '}
      <span className="l2">Momin</span>
    </>
  )
}

function Hero() {
  // The light copy of "Momin" only makes sense once the portrait is on screen;
  // before that it would be light text on a light page.
  const [ready, setReady] = useState(false)
  const imgRef = useRef(null)
  useEffect(() => {
    if (imgRef.current?.complete) setReady(true)
  }, [])

  return (
    <section className="hero shell" id="top">
      {/* Hardens the cutout's soft edge and draws a crisp orange outline around it. */}
      <svg className="sr-only" aria-hidden="true" focusable="false">
        <filter id="portrait-outline" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feComponentTransfer in="SourceGraphic" result="hard">
            <feFuncA type="linear" slope="4" intercept="-1.5" />
          </feComponentTransfer>
          <feMorphology in="hard" operator="dilate" radius="2" result="grown" />
          <feFlood floodColor="#e0461c" />
          <feComposite in2="grown" operator="in" result="outline" />
          <feMerge>
            <feMergeNode in="outline" />
            <feMergeNode in="hard" />
          </feMerge>
        </filter>
      </svg>

      {/* The ink rule steps: it runs under the intro, rises at the column gap, and carries on under
          the portrait. The work heading sits beneath the raised part. */}
      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-frame">
            <div
              className={`hero-stage ${ready ? 'is-ready' : ''}`}
              style={{ '--portrait-src': `url(${portrait.src})`, '--portrait-cleanup': `url(${portrait.cleanup})` }}
            >
              <h1 className="hero-name"><NameLines /></h1>
              <div className="hero-portrait">
                <img
                  ref={imgRef}
                  onLoad={() => setReady(true)}
                  src={portrait.src}
                  width={portrait.width}
                  height={portrait.height}
                  alt="Ahson Momin, mid-explanation, in a dark hoodie"
                  fetchpriority="high"
                  decoding="async"
                />
              </div>
              <div className="hero-name hero-name-light" aria-hidden="true"><NameLines /></div>
            </div>
          </div>
        </div>

        <div className="hero-intro" id="about">
          <p className="hero-hello">hey!</p>
          <p>
            When I see a problem I think I can solve, I have a hard time leaving it alone.
          </p>
          <p>
            <a href={links.betterkey} target="_blank" rel="noreferrer">BetterKey</a> started when I caught
            myself clicking my car key at my front door.{' '}
            <a href={links.littlefolio} target="_blank" rel="noreferrer">Littlefolio</a> came from watching my
            mom manage her daycare paperwork.
          </p>
          <p>
            I like turning those ideas into real things, even when it means teaching myself an entirely
            new skill along the way.
          </p>
          <div className="hero-facts">
            <p>Electrical Engineering, UC Santa Cruz · June 2027</p>
            <p>
              Open to full-time engineering roles
              <span aria-hidden="true"> · </span>
              <a href={links.resume} target="_blank" rel="noreferrer">Résumé <Arrow /></a>
            </p>
          </div>
        </div>

        <div className="work-lead" id="work">
          <h2 id="work-title" className="work-title">
            things i've made
            <svg className="work-arrow" viewBox="0 0 16 36" aria-hidden="true">
              <path d="M8 0v34M1.5 27.5 8 34l6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </h2>
        </div>
      </div>
    </section>
  )
}

// With a mouse, hovering an entry moves through its images and it returns to the first one
// afterwards. Touch screens never move on their own: swipe, or use the arrows. Once someone
// uses the arrows, the carousel stays where they put it.
const FIRST_MS = 700
const SLIDE_MS = 2600
const EXPLODE_MS = 4200
const CLIP_MS = 7000

// A short silent clip. It only downloads and plays while its slide is showing.
function ClipSlide({ clip, image, open, load }) {
  const ref = useRef(null)
  useEffect(() => {
    const v = ref.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (open && load && !still) {
      v.currentTime = 0
      v.play().catch(() => {})
    } else v.pause()
  }, [open, load])
  return (
    <video ref={ref} muted loop playsInline disablePictureInPicture preload="none" poster={image.src} width={image.width} height={image.height}>
      <source src={clip} type="video/mp4" />
    </video>
  )
}

function Slides({ project, active }) {
  const { slides, href } = project
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [manual, setManual] = useState(false)
  const [touched, setTouched] = useState(false)
  // Only the first picture loads with the page. The rest wait for the mouse, or on a touch
  // screen for the entry to be in view, so they are there before the first swipe.
  const [seen, setSeen] = useState(false)
  const count = slides.length
  useEffect(() => { if (active || touched) setSeen(true) }, [active, touched])
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return undefined
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.5 })
    io.observe(trackRef.current)
    return () => io.disconnect()
  }, [])
  const auto = active && !manual && count > 1

  const go = (i) => {
    const track = trackRef.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: track.children[i].offsetLeft - track.children[0].offsetLeft, behavior: still ? 'auto' : 'smooth' })
  }

  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const wait = index === 0 ? FIRST_MS : slides[index].frames ? EXPLODE_MS : slides[index].clip ? CLIP_MS : SLIDE_MS
    const timer = setTimeout(() => go((index + 1) % count), wait)
    return () => clearTimeout(timer)
  }, [auto, index, count, slides])

  const hovered = useRef(false)
  useEffect(() => {
    if (active) hovered.current = true
    else if (hovered.current && !manual) go(0)
  }, [active, manual])

  const onScroll = (e) => setIndex(Math.min(count - 1, Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth)))
  const step = (by) => { setManual(true); setTouched(true); go((index + by + count) % count) }

  return (
    <>
      <a className="entry-media" href={href} tabIndex={-1} aria-hidden="true" onTouchStart={() => setTouched(true)}>
        <div className="slides" ref={trackRef} onScroll={onScroll}>
          {/* The frame around each picture never changes, so a swipe keeps its place. */}
          {slides.map((s, i) => (
            <div key={s.image.src} className="slide">
              {i > 0 && !seen ? null : s.frames
                ? <Exploded view={s.frames} open={i === index} load={active || touched} />
                : s.clip
                ? <ClipSlide clip={s.clip} image={s.image} open={i === index} load={active || touched} />
                : <Photo image={s.image} alt="" sizes="(max-width: 700px) 62vw, 640px" className={s.contain ? 'is-contain' : undefined} />}
            </div>
          ))}
        </div>
      </a>
      <div className="slide-bar">
        <p className="slide-caption">{slides[index].caption}</p>
        {count > 1 && (
          <div className="slide-nav">
            <button type="button" onClick={() => step(-1)} aria-label={`Previous image, ${project.title}`}><Arrow dir="left" /></button>
            <span aria-hidden="true">{index + 1}/{count}</span>
            <button type="button" onClick={() => step(1)} aria-label={`Next image, ${project.title}`}><Arrow dir="right" /></button>
          </div>
        )}
      </div>
    </>
  )
}

function Entry({ project, index }) {
  const p = project
  const [active, setActive] = useState(false)
  return (
    <li
      className="entry"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(true) }}
      onPointerLeave={() => setActive(false)}
    >
      <Slides project={p} active={active} />
      <p className="entry-meta">
        <span className="mono entry-no">{String(index + 1).padStart(2, '0')}</span>
        <span className="entry-category">{p.category}</span>
      </p>
      <h3 className="entry-title"><a href={p.href}>{p.title}</a></h3>
      <div className="entry-body">
        <p className="entry-summary">{p.summary}</p>
        <p className="entry-status"><span>Status</span>{p.status}</p>
        <div className="entry-links">
          <a className="explore" href={p.href} aria-label={`Explore project: ${p.title}`}>
            Explore project <Arrow dir="right" />
          </a>
          {p.site && (
            <a className="explore" href={p.site.href} target="_blank" rel="noreferrer">
              {p.site.label} <Arrow />
            </a>
          )}
          {p.appStore && <AppStoreBadge href={p.appStore} />}
        </div>
      </div>
    </li>
  )
}

function Work() {
  return (
    <section className="work shell" aria-labelledby="work-title">
      <ol className="entries">
        {projects.map((p, i) => <Entry key={p.slug} project={p} index={i} />)}
      </ol>
    </section>
  )
}

function Recognition() {
  return (
    <section className="recognition shell" aria-labelledby="recognition-title">
      <h2 id="recognition-title" className="section-title">Recognition</h2>
      <ul>
        {recognition.map(([what, who, detail]) => (
          <li key={what + who}>
            <strong>{what}</strong>
            <span>{who}</span>
            <span className="recognition-detail">{detail}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Journey() {
  return (
    <section className="journey" id="journey" aria-labelledby="journey-title">
      <div className="shell journey-grid">
        <div className="journey-portrait">
          <Photo
            image={media.labOverhead}
            sizes="(max-width: 900px) 100vw, 50vw"
            alt="Ahson sitting at a workbench in the Flux lab, talking to the camera, surrounded by soldering equipment, an oscilloscope, resin printers and two laptops"
          />
        </div>
        <div className="journey-copy">
          <h2 id="journey-title">My Creator Journey</h2>
          <p className="journey-lede">
            I started filming what I was building because the process seemed like the most
            interesting part.
          </p>
          <p>
            A finished product rarely shows the failed prints, the redesigns or the problem nobody
            saw coming. That is most of the work, so that is what I share as @ahsonmade, as it
            happens. Explaining a build to other people means I have to understand it, and that has
            become part of how I learn.
          </p>
          <p>
            I also have an ongoing collaboration with <a href={links.flux} target="_blank" rel="noreferrer">Flux</a>,
            a PCB design platform that sponsors my design software and prototype manufacturing.
            This photo was taken in their lab.
          </p>
          <a className="cta" href={links.instagram} target="_blank" rel="noreferrer">
            Follow the build on Instagram <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Recognition />
        <Journey />
        <Contact />
      </main>
    </>
  )
}
