import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { TALKS } from '../data';
import Nav from './Nav';
import Footer from './Footer';

export default function SpeakingPage() {
  return (
    <main id="main" tabIndex={-1}>
      <Helmet>
        <title>Speaking · Russal Arya</title>
        <meta name="description" content="Talks by Russal Arya, including how Firebase detects disconnects, from DevFest Melbourne 2026." />
        <link rel="canonical" href="https://russal.dev/speaking" />
        <meta property="og:title" content="Speaking · Russal Arya" />
        <meta property="og:description" content="Talks by Russal Arya, including how Firebase detects disconnects, from DevFest Melbourne 2026." />
        <meta property="og:url" content="https://russal.dev/speaking" />
      </Helmet>

      <Nav />

      <section style={{ padding: '8vmin 8vw', maxWidth: '900px' }}>
        <Link
          to="/#community"
          style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, textDecoration: 'none', display: 'inline-block', marginBottom: '4rem' }}
        >
          ← back
        </Link>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          fontWeight: 300,
          letterSpacing: '-0.03em',
          lineHeight: 0.95,
          opacity: 1,
          marginBottom: '2rem',
        }}>
          speaking
        </h1>

        <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 1.85, opacity: 0.9, maxWidth: '60ch', marginBottom: '5rem' }}>
          talks i've given, with the slides, code and demos where i have them.
        </p>

        <h2 style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '3rem' }}>
          <span aria-hidden="true">## </span>talks
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {TALKS.map((talk, i) => (
            <div key={talk.id} style={{ display: 'flex', gap: '2rem' }}>
              <span aria-hidden="true" style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, paddingTop: '0.125rem', flexShrink: 0 }}>
                [{String(i + 1).padStart(2, '0')}]
              </span>

              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: 'var(--fs-lead)', fontWeight: 400, marginBottom: '0.5rem' }}>{talk.title}</h3>

                <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.65, marginBottom: '1.25rem' }}>
                  {talk.date ? `${talk.event} · ${talk.date}` : talk.event}
                </p>

                <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.9, maxWidth: '60ch', marginBottom: talk.links.length ? '1.25rem' : 0 }}>
                  {talk.description}
                </p>

                {talk.links.length > 0 && (
                  <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: 'var(--fs-meta)', opacity: 0.85 }}>
                    {talk.links.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="prose-link">
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
