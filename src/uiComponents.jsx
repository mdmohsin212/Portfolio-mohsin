import { useEffect, useRef, useState } from 'react'
import { identity, navigation } from './data'

const paths = {
  external: 'M5 19 19 5M6 5h13v13',
  down: 'M5 5l14 14M6 19h13V6',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  document: 'M14 2H5v20h14V7l-5-5Zm0 0v6h5M8.5 12h7m-7 4h5',
  frame: 'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M8 8h8v8H8Z',
  layers: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  nodes: 'M7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm0 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm15-6a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM7 7l9 4m-9 6 9-4',
  chart: 'M3 3v18h18M8 16v-5m5 5V4m5 12V8',
  cube: 'm12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  code: 'm7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18',
  menu: 'M3 6h18M3 12h18M3 18h18',
  cross: 'M6 6l12 12M18 6 6 18',
  check: 'M4 12l5 5L20 6',
  question: 'M7 8a5 5 0 1 1 8 4q-3 2-3 4m0 3v.5',
  plus: 'M4 12h16M12 4v16',
}

export function Icon({ name, size = 18 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}

export function ExternalLink({ href, context, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={'external ' + className}>
      {children}
      {context && <span className="sr-only"> for {context}</span>}
      <Icon name="external" size={16} />
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  const trigger = useRef(null)

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  function onKeyDown(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      trigger.current.focus()
    }
  }

  const active = {
    '#wastescope': '#projects', '#pagetoframe': '#projects', '#experience': '#about',
  }[hash] || hash
  const links = navigation.map(label => {
    const href = '#' + label.toLowerCase()
    return (
      <a key={href} href={href} aria-current={active === href ? 'location' : undefined}
        onClick={() => setOpen(false)}>{label}</a>
    )
  })

  return (
    <header onKeyDown={onKeyDown} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap header-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="30" height="30" /> {identity.name}
        </a>
        <nav aria-label="Main" className="desktop-nav">
          {links}
        </nav>
        <ExternalLink href={identity.resume} className="resume">View resume</ExternalLink>
        <button ref={trigger} type="button" className="menu-trigger" aria-expanded={open}
          aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => {
            trigger.current.focus()
            setOpen(!open)
          }}>
          <Icon name={open ? 'cross' : 'menu'} size={23} />
        </button>
        <nav id="navigation" aria-label="Mobile" className={open ? 'is-open' : ''}>
          {links}
          <ExternalLink href={identity.resume}>View resume</ExternalLink>
        </nav>
      </div>
    </header>
  )
}
