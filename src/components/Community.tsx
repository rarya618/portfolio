import { Link } from 'react-router-dom';

export default function Community() {
  return (
    <section id="community" style={{ padding: '8vmin 8vw' }}>
      <h2 style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2.5rem' }}>
        <span aria-hidden="true">## </span>community & speaking
      </h2>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <span aria-hidden="true" style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, paddingTop: '0.125rem', flexShrink: 0 }}>[01]</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ fontSize: 'var(--fs-lead)', fontWeight: 400, marginBottom: '0.5rem' }}>
            <a href="https://gdg.community.dev/gdg-sydney/" target="_blank" rel="noreferrer" className="prose-link">
              gdg sydney
            </a>
          </h3>
          <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.9, maxWidth: '60ch', marginBottom: '0.875rem' }}>
            organiser for a community of 2,000+ developers. i host workshops and manage speaker relations with google. for my own events i make all the design assets myself: banners, thumbnails, presentations and display videos.
          </p>
          <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.7 }}>
            <Link to="/community" className="prose-link">
              see events →
            </Link>
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem' }}>
        <span aria-hidden="true" style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, paddingTop: '0.125rem', flexShrink: 0 }}>[02]</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ fontSize: 'var(--fs-lead)', fontWeight: 400, marginBottom: '0.5rem' }}>
            <Link to="/speaking" className="prose-link">
              speaking
            </Link>
          </h3>
          <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.9, maxWidth: '60ch', marginBottom: '0.875rem' }}>
            most recently at devfest melbourne 2026, on how firebase knows when you've closed your laptop.
          </p>
          <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.7 }}>
            <Link to="/speaking" className="prose-link">
              see talks →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
