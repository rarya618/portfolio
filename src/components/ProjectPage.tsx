import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { PROJECTS, TECH_URLS } from '../data';
import type { StepImage } from '../types';
import Nav from './Nav';
import Footer from './Footer';
import NotFound from './NotFound';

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

const sentences = (text: string) => text.split(/(?<=[.!?])\s+/);
const firstSentence = (text: string) => sentences(text)[0];

// an entry opens with its first sentence at lead size; a long remainder splits
// into two paragraphs at the sentence nearest its middle
function splitEntry(body: string) {
  const [lead, ...rest] = sentences(body);
  const remainder = rest.join(' ');
  if (remainder.length < 420) return { lead, paragraphs: remainder ? [remainder] : [] };
  let length = 0;
  const cut = rest.findIndex(s => (length += s.length + 1) >= remainder.length / 2) + 1;
  return { lead, paragraphs: [rest.slice(0, cut).join(' '), rest.slice(cut).join(' ')] };
}

const marker = (n: number) => `[${String(n).padStart(2, '0')}]`;

// several screens become a sideways row on phones so each stays large enough to read
function Screens({ images, eager = false }: { images: StepImage[]; eager?: boolean }) {
  const row = images.length > 1;
  return (
    <div
      className={row ? 'cs-shots cs-shots-row' : 'cs-shots'}
      tabIndex={row ? 0 : undefined}
      role={row ? 'group' : undefined}
      aria-label={row ? 'screens' : undefined}
    >
      {images.map((image, i) => (
        <figure key={image.src}>
          <img
            src={image.src}
            alt={image.alt}
            className={[image.desktop && 'cs-desktop', image.component && 'cs-component'].filter(Boolean).join(' ') || undefined}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager && i === 0 ? 'high' : undefined}
          />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

type Entry = { id: string; label: string };

function EntryIndex({ entries, active, className }: { entries: Entry[]; active: string; className: string }) {
  return (
    <nav className={className} aria-label="case study entries">
      <ol>
        {entries.map((entry, i) => (
          <li key={entry.id}>
            <a href={`#${entry.id}`} aria-current={active === entry.id ? 'true' : undefined}>
              <span aria-hidden="true">{String(i).padStart(2, '0')} </span>{entry.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find(p => p.slug === slug);
  // which entry the rail marks, keyed to the page so a new case study starts at the top
  const [reading, setReading] = useState({ slug, id: 'overview' });
  const active = reading.slug === slug ? reading.id : 'overview';

  // the rail marks the last entry whose top has passed the upper third of the
  // screen, worked out from scroll position so fast scrolling can't skip a short entry
  useEffect(() => {
    const entries = [...document.querySelectorAll<HTMLElement>('.cs-entry')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? entries[entries.length - 1]
        : entries.filter(e => e.getBoundingClientRect().top <= line).pop() ?? entries[0];
      // keep the same object while the entry hasn't changed, so scrolling doesn't re-render
      if (current) setReading(prev => (prev.slug === slug && prev.id === current.id ? prev : { slug, id: current.id }));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [slug]);

  // the page renders after the browser looks for a #entry, so jump to it ourselves,
  // again once the screens above it have loaded and pushed it down
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    const jump = () => target.scrollIntoView({ behavior: 'instant' });
    jump();
    const above = [...document.querySelectorAll<HTMLImageElement>('.cs-main img')]
      .filter(img => !img.complete && img.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING);
    above.forEach(img => { img.loading = 'eager'; img.addEventListener('load', jump, { once: true }); });
    return () => above.forEach(img => img.removeEventListener('load', jump));
  }, [slug]);

  if (!project) return <NotFound />;

  const { process } = project;
  const steps = process?.steps ?? [];
  const shipped = process?.shipped ?? [];
  const decisions = process?.decisions ?? [];

  const position = caseStudies.findIndex(p => p.slug === project.slug);
  const next = caseStudies[(position + 1) % caseStudies.length];
  const hasNext = next && next.slug !== project.slug;

  const overviewLabel = shipped.length > 0 ? 'what shipped' : 'overview';
  const index = [
    { id: 'overview', label: overviewLabel },
    ...steps.map(step => ({ id: `step-${step.number}`, label: step.title })),
    ...(decisions.length > 0 ? [{ id: 'decisions', label: 'decisions' }] : []),
  ];

  const pageTitle = `${project.name} · Russal Arya`;
  const pageDesc = process?.summary.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') ?? project.description;
  const pageUrl = `https://russal.dev/project/${project.slug}`;

  return (
    <main id="main" tabIndex={-1}>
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
      <div className="cs">
        <Link to="/#work" className="cs-back">← all work</Link>

        <div className="cs-grid">
          {/* the rail and the inline index are the same list; css shows one at a time */}
          <EntryIndex entries={index} active={active} className="cs-rail" />

          <article className="cs-main">
            <header className="cs-head">
              <div>
                <h1>{project.name}</h1>
                <p className="cs-pitch">{firstSentence(project.description)}</p>
              </div>
              <dl className="cs-facts">
                <dt>role</dt>
                <dd>{project.mode.toLowerCase()}</dd>
                <dt>stack</dt>
                <dd className="cs-links">
                  {project.tags.map(tag => {
                    const url = TECH_URLS[tag];
                    return url
                      ? <a key={tag} href={url} target="_blank" rel="noreferrer" className="prose-link">{tag.toLowerCase()}</a>
                      : <span key={tag}>{tag.toLowerCase()}</span>;
                  })}
                </dd>
                {(project.url || project.designUrl) && (
                  <>
                    <dt>links</dt>
                    <dd className="cs-links">
                      {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="prose-link">view project</a>}
                      {project.designUrl && <a href={project.designUrl} target="_blank" rel="noreferrer" className="prose-link">view designs</a>}
                    </dd>
                  </>
                )}
              </dl>
            </header>

            <section id="overview" className="cs-entry" aria-labelledby="overview-title">
              <div className="cs-entry-head">
                <span aria-hidden="true">{marker(0)}</span>
                <h2 id="overview-title">{overviewLabel}</h2>
              </div>
              {shipped.length > 0 && <Screens images={shipped} eager />}
              <p className="cs-lead cs-summary">
                {process ? renderWithLinks(process.summary) : project.description}
              </p>
            </section>

            {/* on phones the index follows what shipped, so the work still leads */}
            <EntryIndex entries={index} active={active} className="cs-index-inline" />

            {steps.map(step => {
              const { lead, paragraphs } = splitEntry(step.body);
              const id = `step-${step.number}`;
              return (
                <section key={id} id={id} className="cs-entry" aria-labelledby={`${id}-title`}>
                  <div className="cs-entry-head">
                    <span aria-hidden="true">{marker(step.number)}</span>
                    <h2 id={`${id}-title`}>{step.title}</h2>
                  </div>
                  <div className="cs-text">
                    <p className="cs-lead">{renderWithLinks(lead)}</p>
                    {paragraphs.map((p, i) => <p key={i}>{renderWithLinks(p)}</p>)}
                  </div>
                  {step.image && <Screens images={[step.image]} />}
                </section>
              );
            })}

            {decisions.length > 0 && (
              <section id="decisions" className="cs-entry" aria-labelledby="decisions-title">
                <div className="cs-entry-head">
                  <span aria-hidden="true">{marker(steps.length + 1)}</span>
                  <h2 id="decisions-title">decisions</h2>
                </div>
                <ol className="cs-decisions">
                  {decisions.map((d, i) => {
                    const [choice, ...why] = sentences(d);
                    return (
                      <li key={i}>
                        <p className="cs-choice">{renderWithLinks(choice)}</p>
                        {why.length > 0 && <p>{renderWithLinks(why.join(' '))}</p>}
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            {/* every case study ends by pointing at the next one, then the contact footer */}
            {hasNext && (
              <section className="cs-next" aria-labelledby="next-title">
                <h2 id="next-title" className="visually-hidden">next case study</h2>
                <Link to={`/project/${next.slug}`} className="cs-next-link">
                  {next.name.toLowerCase()} →
                </Link>
                <p>{firstSentence(next.description)}</p>
              </section>
            )}
          </article>
        </div>
      </div>
      <Footer />
    </main>
  );
}
