import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CONSULTING, CONTACT, PROJECTS } from '../data';
import Nav from './Nav';

// the case study that shows each service in practice
const proof = (slug?: string) => PROJECTS.find(p => p.slug === slug)?.name.toLowerCase();

export default function ConsultingPage() {
  return (
    <main id="main" tabIndex={-1}>
      <Helmet>
        <title>Consulting · Russal Arya</title>
        <meta name="description" content="Contract engineering work with startups and studios: full-stack web, iOS, Firebase, and technical advisory." />
        <link rel="canonical" href="https://russal.dev/consulting" />
        <meta property="og:title" content="Consulting · Russal Arya" />
        <meta property="og:description" content="Contract engineering work with startups and studios: full-stack web, iOS, Firebase, and technical advisory." />
        <meta property="og:url" content="https://russal.dev/consulting" />
      </Helmet>

      <Nav />

      <section style={{ padding: '8vmin 8vw', maxWidth: '900px' }}>
        <Link
          to="/#contact"
          style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, textDecoration: 'none', display: 'inline-block', marginBottom: '4rem' }}
        >
          ← back
        </Link>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          fontWeight: 300,
          letterSpacing: '-0.03em',
          lineHeight: 0.95,
          marginBottom: '1.5rem',
        }}>
          consulting
        </h1>

        <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{
            display: 'inline-block',
            width: '5px',
            height: '5px',
            borderRadius: '50%',
            background: 'var(--fg)',
            opacity: 0.65,
            flexShrink: 0,
          }} />
          <span style={{ fontSize: 'var(--fs-meta)', opacity: 0.65, letterSpacing: '0.01em' }}>
            {CONSULTING.availability}
          </span>
        </div>

        <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 1.85, opacity: 0.9, maxWidth: '60ch', marginBottom: '1.5rem' }}>
          {CONSULTING.pitch}
        </p>

        <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.65, maxWidth: '60ch', marginBottom: '6rem' }}>
          {CONSULTING.forWho}
        </p>

        {/* Services */}
        <h2 style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2.5rem' }}>
          <span aria-hidden="true">## </span>services
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2.5rem 4rem',
          marginBottom: '6rem',
          maxWidth: '680px',
        }}>
          {CONSULTING.services.map((service) => (
            <div key={service.label}>
              <h3 style={{ fontSize: 'var(--fs-body)', fontWeight: 400, marginBottom: '0.375rem' }}>
                {service.label}
              </h3>
              <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.65, letterSpacing: '0.01em' }}>
                {service.detail}
              </p>
              {proof(service.proof) && (
                <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginTop: '0.625rem' }}>
                  see <Link to={`/project/${service.proof}`} className="prose-link">{proof(service.proof)}</Link>
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Process */}
        <h2 style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2.5rem' }}>
          <span aria-hidden="true">## </span>how it works
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', marginBottom: '6rem' }}>
          {CONSULTING.process.map((item) => (
            <div key={item.step} style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
              <span aria-hidden="true" style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, paddingTop: '0.125rem', flexShrink: 0 }}>
                [{item.step}]
              </span>
              <div>
                <h3 style={{ fontSize: 'var(--fs-body)', fontWeight: 400, marginBottom: '0.4rem' }}>{item.title}</h3>
                <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.65, maxWidth: '52ch' }}>{item.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Past work */}
        <h2 style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2.5rem' }}>
          <span aria-hidden="true">## </span>past work
        </h2>

        <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.9, maxWidth: '60ch', marginBottom: '8rem' }}>
          each service above links to a project where i did that work. the rest are on the <Link to="/#work" className="prose-link">home page</Link>.
        </p>

        {/* CTA */}
        <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.65, marginBottom: '1.25rem', letterSpacing: '0.01em' }}>
          want to work together?
        </p>

        <a
          href={`mailto:${CONTACT.email}`}
          style={{
            fontSize: 'clamp(1.25rem, 3vw, 2.25rem)',
            fontWeight: 300,
            letterSpacing: '-0.025em',
            opacity: 0.9,
            display: 'inline-block',
            textDecoration: 'none',
            color: 'var(--fg)',
            marginBottom: '0.75rem',
          }}
          className="prose-link"
        >
          {CONTACT.email}
        </a>

        <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.65 }}>or just say hello</p>
      </section>
    </main>
  );
}
