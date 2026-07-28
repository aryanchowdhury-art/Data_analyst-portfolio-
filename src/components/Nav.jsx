import { useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-mark">AC</a>
        <nav className="nav-links desktop">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <button
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav className="nav-links mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
      )}

      <style>{`
        .nav {
          position: sticky;
          top: 16px;
          z-index: 50;
          margin: 16px auto 0;
          max-width: calc(var(--max-width) - 32px);
          background: rgba(15, 20, 25, 0.65);
          backdrop-filter: blur(24px) saturate(1.5);
          border: 1px solid rgba(42, 50, 63, 0.5);
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(79, 209, 197, 0.04);
          transition: all 0.3s ease;
        }
        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 60px;
        }
        .nav-mark {
          font-family: var(--font-mono);
          font-weight: 600;
          color: var(--teal);
          font-size: 1.05rem;
          padding: 8px 14px;
          border-radius: 10px;
          transition: all 0.2s ease;
          letter-spacing: -0.02em;
        }
        .nav-mark:hover {
          background: rgba(79, 209, 197, 0.08);
          text-shadow: 0 0 12px rgba(79, 209, 197, 0.3);
        }
        .nav-links {
          display: flex;
          gap: 32px;
          font-size: 0.9rem;
        }
        .nav-links a {
          position: relative;
          color: var(--text-muted);
          transition: all 0.25s ease;
          padding: 4px 0;
        }
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--teal);
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 0 8px rgba(79, 209, 197, 0.3);
        }
        .nav-links a:hover { 
          color: var(--text); 
          text-shadow: 0 0 12px rgba(79, 209, 197, 0.2);
        }
        .nav-links a:hover::after {
          width: 100%;
        }
        .nav-toggle {
          display: none;
          background: none;
          border: 1px solid transparent;
          color: var(--text);
          font-size: 1.2rem;
          cursor: pointer;
          padding: 8px 12px;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        .nav-toggle:hover {
          border-color: var(--border);
          background: var(--panel);
        }
        .nav-toggle:focus-visible {
          border-color: var(--teal);
        }
        .nav-links.mobile {
          flex-direction: column;
          padding: 16px 24px 24px;
          border-top: 1px solid rgba(42, 50, 63, 0.5);
          gap: 4px;
          animation: fadeInUp 0.3s ease-out;
        }
        .nav-links.mobile a {
          padding: 12px 16px;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        .nav-links.mobile a:hover {
          background: var(--panel);
          color: var(--teal);
          padding-left: 20px;
        }
        @media (max-width: 640px) {
          .nav {
            margin: 8px 12px 0;
            max-width: none;
            border-radius: 12px;
            top: 8px;
          }
          .nav-inner { height: 56px; }
          .nav-links.desktop { display: none; }
          .nav-toggle { display: block; }
        }
      `}</style>
    </header>
  )
}