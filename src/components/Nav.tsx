import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../data';

const hashLinks = [
  { label: 'work', href: '/#work' },
  { label: 'about', href: '/#about' },
  { label: 'contact', href: '/#contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <>
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          background: 'var(--bg)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: 'var(--nav-h)',
          padding: '0 8vw',
        }}
      >
        <Link to="/" style={{ fontSize: 'var(--fs-body)', opacity: 1 }}>
          russal arya
        </Link>

        <div className="nav-links" style={{ gap: '2rem', alignItems: 'center', fontSize: 'var(--fs-meta)', opacity: 0.8 }}>
          {hashLinks.map(({ label, href }) => (
            <Link key={label} to={href}>{label}</Link>
          ))}
          <a href={CONTACT.resume} target="_blank" rel="noreferrer">resume ↗</a>
        </div>

        <button
          className="hamburger"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-controls="mobile-menu"
          aria-expanded={open}
          style={{
            flexDirection: 'column',
            gap: '5px',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            // 44px tap area; the negative margin keeps the lines aligned to the page edge
            minWidth: '44px',
            minHeight: '44px',
            marginRight: '-12px',
          }}
        >
          <span style={{ display: 'block', width: '20px', height: '1px', background: 'var(--fg)', opacity: open ? 0 : 0.85, transition: 'opacity 0.2s' }} />
          <span style={{ display: 'block', width: '20px', height: '1px', background: 'var(--fg)', opacity: 0.85 }} />
          <span style={{ display: 'block', width: '20px', height: '1px', background: 'var(--fg)', opacity: open ? 0 : 0.85, transition: 'opacity 0.2s' }} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        ref={menuRef}
        id="mobile-menu"
        className="mobile-menu"
        // a closed menu is only transparent, so take it out of the tab order and the accessibility tree
        inert={!open}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9,
          background: 'var(--bg)',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 8vw',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.2s',
        }}
      >
        {hashLinks.map(({ label, href }) => (
          <Link key={label} to={href} onClick={() => setOpen(false)} style={{ fontSize: '1.5rem', opacity: 0.85, paddingBlock: '0.75rem' }}>{label}</Link>
        ))}
        <a href={CONTACT.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} style={{ fontSize: '1.5rem', opacity: 0.85, paddingBlock: '0.75rem' }}>
          resume ↗
        </a>
      </div>
    </>
  );
}
