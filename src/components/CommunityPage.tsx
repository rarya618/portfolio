import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { GDG_EVENTS } from '../data';
import Nav from './Nav';
import Footer from './Footer';

function renderWithLinks(text: string) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const result: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;
  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) result.push(text.slice(lastIndex, match.index));
    const isInternal = match[2].startsWith('/');
    result.push(
      isInternal
        ? <Link key={match.index} to={match[2]} className="prose-link">{match[1]}</Link>
        : <a key={match.index} href={match[2]} target="_blank" rel="noreferrer" className="prose-link">{match[1]}</a>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) result.push(text.slice(lastIndex));
  return result;
}

export default function CommunityPage() {
  return (
    <main id="main" tabIndex={-1}>
      <Helmet>
        <title>GDG Sydney · Russal Arya</title>
        <meta name="description" content="Russal Arya organises GDG Sydney, a community of 2,000+ developers. The events they have hosted and run, from workshops to talks." />
        <link rel="canonical" href="https://russal.dev/community" />
        <meta property="og:title" content="GDG Sydney · Russal Arya" />
        <meta property="og:description" content="Russal Arya organises GDG Sydney, a community of 2,000+ developers. The events they have hosted and run, from workshops to talks." />
        <meta property="og:url" content="https://russal.dev/community" />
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
          gdg sydney
        </h1>

        <p style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: 'var(--fs-meta)', marginBottom: '4rem' }}>
          <span style={{ opacity: 0.65 }}>organiser · designer · host</span>
          <a href="https://gdg.community.dev/gdg-sydney/" target="_blank" rel="noreferrer" className="prose-link" style={{ opacity: 0.7 }}>
            chapter page ↗
          </a>
        </p>

        <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 1.85, opacity: 0.9, maxWidth: '60ch', marginBottom: '5rem' }}>
          organiser for gdg sydney, a community of 2,000+ developers. i host workshops and handle the relationship between gdg sydney and google. for my own events i design everything from scratch: banners, thumbnails, presentations and display videos. i also built the{' '}
          <Link to="/project/gdg-sydney-website" className="prose-link">chapter's website</Link> and the{' '}
          <Link to="/project/devfest-sydney" className="prose-link">devfest sydney</Link> site we ran our conference on.
        </p>

        <h2 style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '3rem' }}>
          <span aria-hidden="true">## </span>events
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {GDG_EVENTS.map((event, i) => {
            const hasImages = event.assets.banner || event.assets.thumbnail;
            const hasEmbeds = event.assets.presentation || event.assets.video;

            return (
              <div key={event.id} style={{ display: 'flex', gap: '2rem' }}>
                <span aria-hidden="true" style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, paddingTop: '0.125rem', flexShrink: 0 }}>
                  [{String(i + 1).padStart(2, '0')}]
                </span>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: 'var(--fs-lead)', fontWeight: 400 }}>{event.title}</h3>
                    {event.status === 'rescheduled' && (
                      <span style={{ fontSize: 'var(--fs-meta)', opacity: 0.65 }}>rescheduled</span>
                    )}
                    {event.role && (
                      <span style={{ fontSize: 'var(--fs-meta)', opacity: 0.65 }}>+ {event.role}</span>
                    )}
                  </div>

                  <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.9, maxWidth: '60ch', marginBottom: hasImages || hasEmbeds ? '2rem' : 0 }}>
                    {renderWithLinks(event.description)}
                  </p>

                  {/* banners + thumbnails */}
                  {hasImages && (
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: hasEmbeds ? '2rem' : 0 }}>
                      {event.assets.banner && (
                        <div style={{ flex: '2 1 300px' }}>
                          <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, marginBottom: '0.625rem' }}>banner</p>
                          <img
                            src={event.assets.banner}
                            alt={`${event.title} banner`}
                            loading="lazy"
                            style={{ width: '100%', borderRadius: '4px', display: 'block' }}
                          />
                        </div>
                      )}
                      {event.assets.thumbnail && (
                        <div style={{ flex: '1 1 160px' }}>
                          <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, marginBottom: '0.625rem' }}>thumbnail</p>
                          <img
                            src={event.assets.thumbnail}
                            alt={`${event.title} thumbnail`}
                            loading="lazy"
                            style={{ width: '100%', borderRadius: '4px', display: 'block' }}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* presentation embed */}
                  {event.assets.presentation && (
                    <div style={{ marginBottom: event.assets.video ? '2rem' : 0 }}>
                      <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, marginBottom: '0.625rem' }}>presentation</p>
                      <div style={{ position: 'relative', width: '100%', maxWidth: '640px', paddingTop: '56.25%' }}>
                        <iframe
                          src={event.assets.presentation}
                          loading="lazy"
                          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: '4px', border: 'none' }}
                          allowFullScreen
                          title={`${event.title} presentation`}
                        />
                      </div>
                    </div>
                  )}

                  {/* display video embed */}
                  {event.assets.video && (
                    <div>
                      <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, marginBottom: '0.625rem' }}>display video</p>
                      <div style={{ position: 'relative', width: '100%', maxWidth: '640px', paddingTop: '56.25%' }}>
                        <iframe
                          src={event.assets.video}
                          loading="lazy"
                          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', borderRadius: '4px', border: 'none' }}
                          allowFullScreen
                          title={`${event.title} display video`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <Footer />
    </main>
  );
}
