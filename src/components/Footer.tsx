import { Link } from 'react-router-dom';
import { CONTACT } from '../data';

export default function Footer() {
  return (
    <footer id="contact" style={{ padding: '8vmin 8vw 6vmin' }}>
      <h2 style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2.5rem' }}>
        <span aria-hidden="true">## </span>contact
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
        <a href={`mailto:${CONTACT.email}`} style={{ fontSize: 'var(--fs-body)', opacity: 0.95 }}>
          {CONTACT.email}
        </a>
        <a href={CONTACT.github} target="_blank" rel="noreferrer" style={{ fontSize: 'var(--fs-body)', opacity: 0.95 }}>
          github
        </a>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" style={{ fontSize: 'var(--fs-body)', opacity: 0.95 }}>
          linkedin
        </a>
        <a href={CONTACT.resume} target="_blank" rel="noreferrer" style={{ fontSize: 'var(--fs-body)', opacity: 0.95 }}>
          resume ↗
        </a>
      </div>

      <p style={{ marginTop: '3rem', fontSize: 'var(--fs-meta)', opacity: 0.7 }}>
        i also take on some contract work.{' '}
        <Link to="/consulting" className="prose-link">more on that →</Link>
      </p>

      <p style={{ marginTop: '6vmin', fontSize: 'var(--fs-meta)', opacity: 0.65 }}>© 2026 russal arya</p>
    </footer>
  );
}
