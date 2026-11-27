import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { PROJECTS, TECH_URLS } from '../data';
import Nav from './Nav';
import Footer from './Footer';

// case studies read in the same order as the home page, looping back to the first
const caseStudies = PROJECTS.filter(p => p.process);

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

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find(p => p.slug === slug);

  if (!project) {
    return (
      <main>
        <Nav />
        <section style={{ padding: '8vmin 8vw' }}>
          <Link to="/#work" style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, textDecoration: 'none', display: 'inline-block', marginBottom: '3rem' }}>
            ← back
          </Link>
          <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '1rem' }}>## 404</p>
          <p style={{ fontSize: 'var(--fs-lead)', opacity: 0.9 }}>project not found.</p>
        </section>
      </main>
    );
  }

  const { process } = project;

  const position = caseStudies.findIndex(p => p.slug === project.slug);
  const next = caseStudies[(position + 1) % caseStudies.length];

  const stepImages = process?.steps.flatMap(step => (step.image ? [step.image] : [])) ?? [];

  const pageTitle = `${project.name} — Russal Arya`;
  const pageDesc = project.process?.summary.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') ?? project.description;
  const pageUrl = `https://russal.dev/project/${project.slug}`;

  return (
    <main>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
      </Helmet>
      <Nav />
      <section style={{ padding: '8vmin 8vw', maxWidth: '1440px' }}>

        <Link
          to="/#work"
          style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, textDecoration: 'none', display: 'inline-block', marginBottom: '4rem' }}
        >
          ← back
        </Link>

        {/* header */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          fontWeight: 300,
          letterSpacing: '-0.03em',
          lineHeight: 0.95,
          opacity: 1,
          marginBottom: '2rem',
        }}>
          {project.name}
        </h1>

        <div style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.5rem', flexWrap: 'wrap' }}>
            <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.65 }}>
              {project.mode.toLowerCase()}
            </p>
            <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.75 }}>
              {project.tags.map((tag, i) => {
                const url = TECH_URLS[tag];
                return (
                  <span key={tag}>
                    {i > 0 && ' · '}
                    {url ? (
                      <a href={url} target="_blank" rel="noreferrer" className="prose-link">
                        {tag.toLowerCase()}
                      </a>
                    ) : (
                      tag.toLowerCase()
                    )}
                  </span>
                );
              })}
            </p>
          </div>
          {(project.url || project.designUrl) && (
            <p style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', fontSize: 'var(--fs-meta)', opacity: 0.7 }}>
              {project.url && (
                <a href={project.url} target="_blank" rel="noreferrer" className="prose-link">
                  view project ↗
                </a>
              )}
              {project.designUrl && (
                <a href={project.designUrl} target="_blank" rel="noreferrer" className="prose-link">
                  view designs ↗
                </a>
              )}
            </p>
          )}
        </div>

        {/* summary */}
        {process ? (
          <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 1.85, opacity: 0.9, maxWidth: '60ch', marginBottom: '5rem' }}>
            {renderWithLinks(process.summary)}
          </p>
        ) : (
          <p style={{ fontSize: 'var(--fs-lead)', lineHeight: 1.85, opacity: 0.9, maxWidth: '60ch', marginBottom: '5rem' }}>
            {project.description}
          </p>
        )}

        {process && (
          <>
            {/* process steps */}
            <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2.5rem' }}>
              ## process
            </p>

            <div className="process-layout" style={{ marginBottom: '5rem' }}>
              <div className="process-steps">
                {process.steps.map(step => (
                  <div key={step.number} style={{ display: 'flex', gap: '2rem' }}>
                    <span style={{ fontSize: 'var(--fs-meta)', opacity: 0.7, paddingTop: '0.125rem', flexShrink: 0 }}>
                      [{String(step.number).padStart(2, '0')}]
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 'var(--fs-lead)', fontWeight: 400, marginBottom: '0.625rem' }}>
                        {step.title}
                      </p>
                      <p style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.9, maxWidth: '60ch' }}>
                        {renderWithLinks(step.body)}
                      </p>
                      {/* on narrow screens the image sits under its own step instead */}
                      {step.image && (
                        <img
                          className="step-image-inline"
                          src={step.image.src}
                          alt={step.image.alt}
                          loading="lazy"
                          style={{ borderRadius: '4px' }}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* images share the height of the steps equally, each pinning within its share, so they add no space */}
              {stepImages.length > 0 && (
                <div className="step-image-col">
                  {stepImages.map(image => (
                    <div key={image.src} className="step-image-slot">
                      <img
                        className="step-image"
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        style={{ borderRadius: '4px' }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* decisions */}
            {process.decisions && process.decisions.length > 0 && (
              <>
                <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '2rem' }}>
                  ## decisions
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {process.decisions.map((d, i) => (
                    <p key={i} style={{ fontSize: 'var(--fs-body)', lineHeight: 1.75, opacity: 0.85, maxWidth: '60ch' }}>
                      {renderWithLinks(d)}
                    </p>
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {/* every case study ends by pointing at the next one, then the contact footer */}
        {next && next.slug !== project.slug && (
          <div style={{ marginTop: '6rem' }}>
            <p style={{ fontSize: 'var(--fs-meta)', opacity: 0.8, marginBottom: '1.5rem' }}>
              ## next
            </p>
            <Link to={`/project/${next.slug}`} className="prose-link" style={{ fontSize: 'var(--fs-lead)', fontWeight: 400, letterSpacing: '-0.01em' }}>
              {next.name.toLowerCase()} →
            </Link>
          </div>
        )}

      </section>
      <Footer />
    </main>
  );
}
