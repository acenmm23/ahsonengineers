import { useEffect, useRef, useState } from 'react'
import { links } from './content.jsx'

const NAV = [
  { href: '/#work', label: 'Work' },
  { href: '/#journey', label: 'Journey' },
  { href: '/#contact', label: 'Contact' },
]

// Traced from the AM monogram PNG (media-originals/monogram.png). Small sizes need a
// heavier stroke to stay legible.
export function Monogram({ className, weight = 14 }) {
  return (
    <svg className={className} viewBox="485 228 725 422" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth={weight} strokeLinejoin="miter" strokeMiterlimit="10">
        <path d="M490 670 800 250l197 201 198-201v410" />
        <path d="M803 252v410" />
        <path d="M645 467h158" />
      </g>
    </svg>
  )
}

export function Photo({ image, alt, sizes, eager, className }) {
  return (
    <img
      className={className}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

// Full-screen view for diagrams. It opens enlarged on phones, where you drag to look
// around, and a tap switches between that and the whole picture.
function Viewer({ image, alt, onClose }) {
  const ref = useRef(null)
  const paneRef = useRef(null)
  const [big, setBig] = useState(() => window.innerWidth < 900)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [])
  const toggle = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const at = [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height]
    setBig((was) => !was)
    requestAnimationFrame(() => {
      const pane = paneRef.current
      pane.scrollTo(at[0] * pane.scrollWidth - pane.clientWidth / 2, at[1] * pane.scrollHeight - pane.clientHeight / 2)
    })
  }
  return (
    <dialog className="viewer" ref={ref} onClose={onClose} aria-label={alt}>
      <div className="viewer-bar">
        <span>{big ? 'Drag to look around. Tap to see it all.' : 'Tap the picture to zoom in.'}</span>
        <button type="button" onClick={() => ref.current.close()}>Close</button>
      </div>
      <div className="viewer-pane" ref={paneRef}>
        <img src={image.src} width={image.width} height={image.height} alt={alt} onClick={toggle} className={big ? 'is-big' : undefined} />
      </div>
    </dialog>
  )
}

// Apple's own badge artwork, unmodified (media/app-store-badge.svg).
export function AppStoreBadge({ href }) {
  return (
    <a className="app-store" href={href} target="_blank" rel="noreferrer">
      <img src="/media/app-store-badge.svg" width="132" height="44" alt="Download on the App Store" />
    </a>
  )
}

// `zoomable` opens the image in the viewer above, for detail too small to read on a phone.
// It is still a link to the full-size file, so opening it in a new tab works.
export function Figure({ image, alt, sizes, label, caption, className = '', eager, zoomable }) {
  const [open, setOpen] = useState(false)
  const photo = <Photo image={image} alt={alt} sizes={sizes} eager={eager} />
  const show = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !window.HTMLDialogElement) return
    e.preventDefault()
    setOpen(true)
  }
  return (
    <figure className={`figure ${className}`}>
      {zoomable ? <a href={image.src} onClick={show} className="figure-zoom">{photo}</a> : photo}
      <figcaption>
        {label && <span className="mono">{label}</span>}
        {caption}
        {zoomable && <> <a href={image.src} onClick={show} className="figure-zoom-link">View larger</a></>}
      </figcaption>
      {open && <Viewer image={image} alt={alt} onClose={() => setOpen(false)} />}
    </figure>
  )
}

export function Video({ clip }) {
  return (
    <figure className={`figure figure-video ${clip.width > clip.height ? 'is-wide' : ''}`}>
      <video
        controls
        playsInline
        preload="none"
        poster={clip.poster}
        width={clip.width}
        height={clip.height}
        aria-label={clip.caption}
      >
        <source src={clip.src} type="video/mp4" />
      </video>
      <figcaption>
        <span className="mono">{clip.label}</span>
        {clip.caption}
      </figcaption>
    </figure>
  )
}

export function Arrow({ dir = 'out' }) {
  const glyph = { out: '↗', right: '→', left: '←', down: '↓' }[dir]
  return <span className={`arrow arrow-${dir}`} aria-hidden="true">{glyph}</span>
}

export function Facts({ items }) {
  return (
    <dl className="facts">
      {items.map(([k, v]) => (
        <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  )
}

// Sections on the left, the monogram centred, profiles on the right.
export function Header() {
  return (
    <header className="header">
      <div className="shell header-inner">
        <nav className="header-nav" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={n.label === 'Contact' ? 'wide-only' : undefined}>{n.label}</a>
          ))}
        </nav>
        <a href="/" className="brand" aria-label="Ahson Momin, home">
          <Monogram className="brand-mark" weight={30} />
        </a>
        {/* On phones LinkedIn and Instagram give way to Contact, keeping the logo centred. */}
        <nav className="header-social" aria-label="Profiles">
          {links.resume && <a href={links.resume} target="_blank" rel="noreferrer" >Résumé</a>}
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="wide-only">LinkedIn <Arrow /></a>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="wide-only">Instagram <Arrow /></a>
          <a href="/#contact" className="narrow-only">Contact</a>
        </nav>
      </div>
    </header>
  )
}

// Copies text to the clipboard. Falls back to a hidden textarea for browsers or
// contexts where the async Clipboard API is unavailable. Resolves true on success.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { ok = false }
    area.remove()
    return ok
  }
}

// Clicking the address copies it; the hint underneath confirms. If copying fails,
// it opens the visitor's mail app instead.
function CopyEmail({ email }) {
  const [state, setState] = useState('idle')
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function onClick() {
    const ok = await copyText(email)
    if (!ok) {
      window.location.href = `mailto:${email}`
      return
    }
    setState('copied')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 2200)
  }

  return (
    <div className="contact-email-wrap">
      <button type="button" className="contact-email" onClick={onClick}>
        {email}
      </button>
      <p className="contact-email-hint mono">
        <span aria-live="polite">{state === 'copied' ? 'Copied to clipboard' : 'Click to copy'}</span>
        <span aria-hidden="true">·</span>
        <a href={`mailto:${email}`}>Open in mail app</a>
      </p>
    </div>
  )
}

export function Contact() {
  const elsewhere = [
    { label: 'GitHub', href: links.github },
    links.linkedin && { label: 'LinkedIn', href: links.linkedin },
    { label: 'Instagram', href: links.instagram },
    links.resume && { label: 'Résumé (PDF)', href: links.resume },
  ].filter(Boolean)

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <h2 id="contact-title" className="section-title">Contact</h2>
        <CopyEmail email={links.email} />
        <ul className="contact-links">
          {elsewhere.map((l) => (
            <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label} <Arrow /></a></li>
          ))}
        </ul>
        <footer className="footer">
          <span>&copy; {new Date().getFullYear()} Ahson Momin</span>
          <span>Santa Cruz, California</span>
        </footer>
      </div>
    </section>
  )
}
